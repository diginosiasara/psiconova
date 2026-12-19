-- =====================================================================
-- 03_paquete.sql · PKG_PSN: lógica adaptativa (dominio, simulacro, plan)
-- Mismos criterios que el prototipo web: prior 0,4 · últimos 3 intentos ·
-- peso UF = (páginas/50) * (1,15 - dominio) * (1 - 0,7 * leído) + 0,05
-- =====================================================================
CREATE OR REPLACE PACKAGE pkg_psn AS
  FUNCTION  alumno_id (p_usuario IN VARCHAR2, p_nombre IN VARCHAR2 DEFAULT NULL) RETURN NUMBER;
  FUNCTION  dominio   (p_alumno IN NUMBER, p_uf IN NUMBER) RETURN NUMBER;
  FUNCTION  peso_uf   (p_alumno IN NUMBER, p_uf IN NUMBER) RETURN NUMBER;
  PROCEDURE registrar_respuesta (p_alumno IN NUMBER, p_ejercicio IN NUMBER, p_resultado IN NUMBER,
                                 p_simulacro IN NUMBER DEFAULT NULL, p_respuesta IN VARCHAR2 DEFAULT NULL);
  PROCEDURE marcar_leida (p_alumno IN NUMBER, p_seccion IN NUMBER, p_leida IN NUMBER DEFAULT 1);
  FUNCTION  nota_final (p_teoria IN NUMBER, p_desarrollo IN NUMBER) RETURN NUMBER;
  PROCEDURE crear_simulacro (p_alumno IN NUMBER, p_n IN NUMBER, p_minutos IN NUMBER, p_formato IN VARCHAR2 DEFAULT 'mix', p_simulacro OUT NUMBER);
  PROCEDURE cerrar_simulacro (p_simulacro IN NUMBER);
  PROCEDURE generar_plan (p_alumno IN NUMBER, p_fecha_examen IN DATE, p_horas IN NUMBER);
  PROCEDURE cargar_sesion (p_numero IN NUMBER, p_titulo IN VARCHAR2, p_html IN CLOB);
END pkg_psn;
/
CREATE OR REPLACE PACKAGE BODY pkg_psn AS

  FUNCTION alumno_id (p_usuario IN VARCHAR2, p_nombre IN VARCHAR2 DEFAULT NULL) RETURN NUMBER IS
    v_id NUMBER;
  BEGIN
    SELECT alumno_id INTO v_id FROM alumno WHERE UPPER(usuario_apex) = UPPER(p_usuario);
    RETURN v_id;
  EXCEPTION WHEN NO_DATA_FOUND THEN
    INSERT INTO alumno (usuario_apex, nombre) VALUES (p_usuario, p_nombre) RETURNING alumno_id INTO v_id;
    RETURN v_id;
  END;

  FUNCTION dominio (p_alumno IN NUMBER, p_uf IN NUMBER) RETURN NUMBER IS
    v NUMBER;
  BEGIN
    SELECT dominio INTO v FROM v_dominio_uf WHERE alumno_id = p_alumno AND uf_id = p_uf;
    RETURN v;
  EXCEPTION WHEN NO_DATA_FOUND THEN RETURN 0.4;
  END;

  FUNCTION peso_uf (p_alumno IN NUMBER, p_uf IN NUMBER) RETURN NUMBER IS
    v_pag NUMBER; v_tot NUMBER; v_leidas NUMBER;
  BEGIN
    SELECT paginas INTO v_pag FROM uf WHERE uf_id = p_uf;
    SELECT COUNT(*) INTO v_tot FROM seccion WHERE uf_id = p_uf;
    SELECT COUNT(*) INTO v_leidas FROM lectura l JOIN seccion s ON s.seccion_id = l.seccion_id
     WHERE l.alumno_id = p_alumno AND s.uf_id = p_uf;
    RETURN (v_pag / 50) * (1.15 - dominio(p_alumno, p_uf)) * (1 - 0.7 * v_leidas / GREATEST(v_tot,1)) + 0.05;
  END;

  PROCEDURE registrar_respuesta (p_alumno IN NUMBER, p_ejercicio IN NUMBER, p_resultado IN NUMBER,
                                 p_simulacro IN NUMBER DEFAULT NULL, p_respuesta IN VARCHAR2 DEFAULT NULL) IS
  BEGIN
    INSERT INTO intento (alumno_id, ejercicio_id, simulacro_id, resultado, respuesta)
    VALUES (p_alumno, p_ejercicio, p_simulacro, p_resultado, p_respuesta);
  END;

  PROCEDURE marcar_leida (p_alumno IN NUMBER, p_seccion IN NUMBER, p_leida IN NUMBER DEFAULT 1) IS
  BEGIN
    IF p_leida = 1 THEN
      MERGE INTO lectura l USING (SELECT p_alumno a, p_seccion s FROM dual) x
        ON (l.alumno_id = x.a AND l.seccion_id = x.s)
      WHEN NOT MATCHED THEN INSERT (alumno_id, seccion_id) VALUES (x.a, x.s);
    ELSE
      DELETE FROM lectura WHERE alumno_id = p_alumno AND seccion_id = p_seccion;
    END IF;
  END;

  -- Nota final del simulacro completo: 60 % teoría + 40 % desarrollo (si solo hay un tipo, cuenta al 100 %)
  FUNCTION nota_final (p_teoria IN NUMBER, p_desarrollo IN NUMBER) RETURN NUMBER IS
  BEGIN
    IF p_teoria IS NULL THEN RETURN p_desarrollo; END IF;
    IF p_desarrollo IS NULL THEN RETURN p_teoria; END IF;
    RETURN ROUND(0.6 * p_teoria + 0.4 * p_desarrollo, 1);
  END;

  -- Formatos: 'mix' (máx. 4 de desarrollo, el resto test), 'test' (sin desarrollo) y 'dev' (solo desarrollo).
  -- Selección ponderada sin reemplazo (Efraimidis-Spirakis): prioriza no vistos, fallados y UF débiles.
  PROCEDURE crear_simulacro (p_alumno IN NUMBER, p_n IN NUMBER, p_minutos IN NUMBER, p_formato IN VARCHAR2 DEFAULT 'mix', p_simulacro OUT NUMBER) IS
    v_n   NUMBER := LEAST(GREATEST(p_n, 5), 30);
    v_dev NUMBER := CASE p_formato WHEN 'mix' THEN LEAST(4, GREATEST(1, FLOOR(v_n / 4))) WHEN 'dev' THEN v_n ELSE 0 END;
  BEGIN
    INSERT INTO simulacro (alumno_id, minutos, n_preguntas) VALUES (p_alumno, p_minutos, v_n)
    RETURNING simulacro_id INTO p_simulacro;

    INSERT INTO sim_detalle (simulacro_id, ejercicio_id, orden)
    SELECT p_simulacro, ejercicio_id, ROWNUM
    FROM (
      SELECT ejercicio_id, es_dev, rn
      FROM (
        SELECT ejercicio_id, es_dev,
               ROW_NUMBER() OVER (PARTITION BY es_dev ORDER BY clave) rn
        FROM (
          SELECT e.ejercicio_id,
                 CASE WHEN e.tipo = 'desarrollo' THEN 1 ELSE 0 END es_dev,
                 -LN(DBMS_RANDOM.VALUE) /
                 GREATEST(0.1, 0.6 + (1.2 - NVL(d.dominio, 0.4))
                               + CASE WHEN u.ejercicio_id IS NULL THEN 0.8
                                      WHEN u.resultado < 1       THEN 1.6 ELSE 0 END) clave
          FROM ejercicio e
          LEFT JOIN (SELECT ejercicio_id, resultado,
                            ROW_NUMBER() OVER (PARTITION BY ejercicio_id ORDER BY fecha DESC, intento_id DESC) rn
                     FROM intento WHERE alumno_id = p_alumno) u
                 ON u.ejercicio_id = e.ejercicio_id AND u.rn = 1
          LEFT JOIN v_dominio_uf d ON d.alumno_id = p_alumno AND d.uf_id = e.uf_id
          WHERE e.variante_de IS NULL                       -- las variantes del colectivo no se mezclan con la original
            AND (p_formato <> 'dev'  OR e.tipo = 'desarrollo')
            AND (p_formato <> 'test' OR e.tipo <> 'desarrollo')
        )
      )
      WHERE (es_dev = 1 AND rn <= v_dev) OR (es_dev = 0 AND rn <= v_n - v_dev)
      ORDER BY es_dev, rn                                    -- test primero y desarrollo al final, como el examen
    );
  END;

  PROCEDURE cerrar_simulacro (p_simulacro IN NUMBER);
  PROCEDURE generar_plan (p_alumno IN NUMBER, p_fecha_examen IN DATE, p_horas IN NUMBER);
  PROCEDURE cargar_sesion (p_numero IN NUMBER, p_titulo IN VARCHAR2, p_html IN CLOB);
END pkg_psn;
/
CREATE OR REPLACE PACKAGE BODY pkg_psn AS

  FUNCTION alumno_id (p_usuario IN VARCHAR2, p_nombre IN VARCHAR2 DEFAULT NULL) RETURN NUMBER IS
    v_id NUMBER;
  BEGIN
    SELECT alumno_id INTO v_id FROM alumno WHERE UPPER(usuario_apex) = UPPER(p_usuario);
    RETURN v_id;
  EXCEPTION WHEN NO_DATA_FOUND THEN
    INSERT INTO alumno (usuario_apex, nombre) VALUES (p_usuario, p_nombre) RETURNING alumno_id INTO v_id;
    RETURN v_id;
  END;

  FUNCTION dominio (p_alumno IN NUMBER, p_uf IN NUMBER) RETURN NUMBER IS
    v NUMBER;
  BEGIN
    SELECT dominio INTO v FROM v_dominio_uf WHERE alumno_id = p_alumno AND uf_id = p_uf;
    RETURN v;
  EXCEPTION WHEN NO_DATA_FOUND THEN RETURN 0.4;
  END;

  FUNCTION peso_uf (p_alumno IN NUMBER, p_uf IN NUMBER) RETURN NUMBER IS
    v_pag NUMBER; v_tot NUMBER; v_leidas NUMBER;
  BEGIN
    SELECT paginas INTO v_pag FROM uf WHERE uf_id = p_uf;
    SELECT COUNT(*) INTO v_tot FROM seccion WHERE uf_id = p_uf;
    SELECT COUNT(*) INTO v_leidas FROM lectura l JOIN seccion s ON s.seccion_id = l.seccion_id
     WHERE l.alumno_id = p_alumno AND s.uf_id = p_uf;
    RETURN (v_pag / 50) * (1.15 - dominio(p_alumno, p_uf)) * (1 - 0.7 * v_leidas / GREATEST(v_tot,1)) + 0.05;
  END;

  PROCEDURE registrar_respuesta (p_alumno IN NUMBER, p_ejercicio IN NUMBER, p_resultado IN NUMBER,
                                 p_simulacro IN NUMBER DEFAULT NULL, p_respuesta IN VARCHAR2 DEFAULT NULL) IS
  BEGIN
    INSERT INTO intento (alumno_id, ejercicio_id, simulacro_id, resultado, respuesta)
    VALUES (p_alumno, p_ejercicio, p_simulacro, p_resultado, p_respuesta);
  END;

  PROCEDURE marcar_leida (p_alumno IN NUMBER, p_seccion IN NUMBER, p_leida IN NUMBER DEFAULT 1) IS
  BEGIN
    IF p_leida = 1 THEN
      MERGE INTO lectura l USING (SELECT p_alumno a, p_seccion s FROM dual) x
        ON (l.alumno_id = x.a AND l.seccion_id = x.s)
      WHEN NOT MATCHED THEN INSERT (alumno_id, seccion_id) VALUES (x.a, x.s);
    ELSE
      DELETE FROM lectura WHERE alumno_id = p_alumno AND seccion_id = p_seccion;
    END IF;
  END;

  -- Selección ponderada sin reemplazo (Efraimidis-Spirakis): prioriza no vistos, fallados y UF débiles
  PROCEDURE crear_simulacro (p_alumno IN NUMBER, p_n IN NUMBER, p_minutos IN NUMBER, p_simulacro OUT NUMBER) IS
    v_n NUMBER := LEAST(GREATEST(p_n, 5), 30);
  BEGIN
    INSERT INTO simulacro (alumno_id, minutos, n_preguntas) VALUES (p_alumno, p_minutos, v_n)
    RETURNING simulacro_id INTO p_simulacro;

    INSERT INTO sim_detalle (simulacro_id, ejercicio_id, orden)
    SELECT p_simulacro, ejercicio_id, ROWNUM
    FROM (
      SELECT e.ejercicio_id
      FROM ejercicio e
      LEFT JOIN (SELECT ejercicio_id, resultado,
                        ROW_NUMBER() OVER (PARTITION BY ejercicio_id ORDER BY fecha DESC, intento_id DESC) rn
                 FROM intento WHERE alumno_id = p_alumno) u
             ON u.ejercicio_id = e.ejercicio_id AND u.rn = 1
      LEFT JOIN v_dominio_uf d ON d.alumno_id = p_alumno AND d.uf_id = e.uf_id
      WHERE e.tipo = 'test'
      ORDER BY -LN(DBMS_RANDOM.VALUE) /
               GREATEST(0.1, 0.6 + (1.2 - NVL(d.dominio, 0.4))
                             + CASE WHEN u.ejercicio_id IS NULL THEN 0.8
                                    WHEN u.resultado < 1       THEN 1.6 ELSE 0 END)
    )
    WHERE ROWNUM <= v_n;
  END;

  PROCEDURE cerrar_simulacro (p_simulacro IN NUMBER) IS
  BEGIN
    UPDATE simulacro s
       SET aciertos = (SELECT COUNT(*) FROM intento i WHERE i.simulacro_id = s.simulacro_id AND i.resultado = 1),
           finalizado = 1
     WHERE s.simulacro_id = p_simulacro;
  END;

  -- Plan semanal: fases según semanas disponibles; foco por peso (cuotas por mayor resto)
  PROCEDURE generar_plan (p_alumno IN NUMBER, p_fecha_examen IN DATE, p_horas IN NUMBER) IS
    TYPE t_num IS TABLE OF NUMBER INDEX BY PLS_INTEGER;
    TYPE t_txt IS TABLE OF VARCHAR2(10) INDEX BY PLS_INTEGER;
    v_ini    DATE := TRUNC(SYSDATE);
    v_dias   NUMBER := TRUNC(p_fecha_examen) - TRUNC(SYSDATE);
    v_n      NUMBER;
    v_pr     t_num; v_c t_num; v_fr t_num;
    v_peso   t_num; v_cuota t_num; v_fase t_txt;
    v_plan   NUMBER; v_tot NUMBER := 0; v_rest NUMBER; v_best NUMBER; v_idx NUMBER;
    v_w      NUMBER := 0; v_se NUMBER := 0; v_foco VARCHAR2(30); v_uf NUMBER; v_acum NUMBER;
    v_fases  CONSTANT VARCHAR2(40) := 'estudio,practica,simulacro,repaso';
  BEGIN
    IF v_dias < 3 THEN RAISE_APPLICATION_ERROR(-20001, 'El examen debe estar al menos a 3 días'); END IF;
    v_n := CEIL(v_dias / 7);
    IF    v_n >= 8 THEN v_pr(1):=.45; v_pr(2):=.25; v_pr(3):=.20; v_pr(4):=.10;
    ELSIF v_n >= 4 THEN v_pr(1):=.40; v_pr(2):=.25; v_pr(3):=.25; v_pr(4):=.10;
    ELSE                v_pr(1):=.30; v_pr(2):=.25; v_pr(3):=.30; v_pr(4):=.15; END IF;

    -- semanas por fase (mayor resto), mínimo 1 si hay 4 o más semanas
    v_rest := v_n;
    FOR i IN 1..4 LOOP v_c(i) := FLOOR(v_pr(i)*v_n); v_fr(i) := v_pr(i)*v_n - v_c(i); v_rest := v_rest - v_c(i); END LOOP;
    WHILE v_rest > 0 LOOP
      v_best := -1; v_idx := 1;
      FOR i IN 1..4 LOOP IF v_fr(i) > v_best THEN v_best := v_fr(i); v_idx := i; END IF; END LOOP;
      v_c(v_idx) := v_c(v_idx) + 1; v_fr(v_idx) := -1; v_rest := v_rest - 1;
    END LOOP;
    IF v_n >= 4 THEN
      FOR i IN 1..4 LOOP IF v_c(i) = 0 THEN v_c(i) := 1; v_c(1) := v_c(1) - 1; END IF; END LOOP;
    END IF;
    v_w := 0;
    FOR i IN 1..4 LOOP
      FOR k IN 1..v_c(i) LOOP v_w := v_w + 1; v_fase(v_w) := REGEXP_SUBSTR(v_fases, '[^,]+', 1, i); END LOOP;
    END LOOP;

    -- cuotas de estudio por UF según peso
    FOR r IN (SELECT uf_id FROM uf ORDER BY uf_id) LOOP
      v_peso(r.uf_id) := peso_uf(p_alumno, r.uf_id); v_tot := v_tot + v_peso(r.uf_id);
    END LOOP;
    v_rest := v_c(1);
    FOR r IN (SELECT uf_id FROM uf) LOOP
      v_cuota(r.uf_id) := FLOOR(v_peso(r.uf_id)/v_tot*v_c(1)); v_fr(r.uf_id+10) := v_peso(r.uf_id)/v_tot*v_c(1) - v_cuota(r.uf_id);
      v_rest := v_rest - v_cuota(r.uf_id);
    END LOOP;
    WHILE v_rest > 0 LOOP
      v_best := -1; v_idx := 1;
      FOR r IN (SELECT uf_id FROM uf) LOOP IF v_fr(r.uf_id+10) > v_best THEN v_best := v_fr(r.uf_id+10); v_idx := r.uf_id; END IF; END LOOP;
      v_cuota(v_idx) := v_cuota(v_idx) + 1; v_fr(v_idx+10) := -1; v_rest := v_rest - 1;
    END LOOP;

    UPDATE plan_estudio SET activo = 0 WHERE alumno_id = p_alumno AND activo = 1;
    INSERT INTO plan_estudio (alumno_id, fecha_inicio, fecha_examen, horas_semana)
    VALUES (p_alumno, v_ini, TRUNC(p_fecha_examen), p_horas) RETURNING plan_id INTO v_plan;

    v_uf := 1; v_acum := 0;
    FOR w IN 1..v_n LOOP
      IF v_fase(w) = 'estudio' THEN
        WHILE v_uf <= 5 AND v_cuota(v_uf) = 0 LOOP v_uf := v_uf + 1; END LOOP;
        v_foco := 'UF' || LEAST(v_uf, 5); v_cuota(LEAST(v_uf,5)) := v_cuota(LEAST(v_uf,5)) - 1;
      ELSE
        SELECT 'UF' || uf_id INTO v_foco FROM (SELECT uf_id FROM uf ORDER BY peso_uf(p_alumno, uf_id) DESC) WHERE ROWNUM = 1;
      END IF;
      INSERT INTO plan_semana (plan_id, semana, fase, fecha_ini, fecha_fin, foco, tareas_json)
      VALUES (v_plan, w, v_fase(w), v_ini + (w-1)*7, LEAST(TRUNC(p_fecha_examen), v_ini + (w-1)*7 + 6), v_foco,
        CASE v_fase(w)
          WHEN 'estudio'   THEN JSON_ARRAY('Estudiar ' || v_foco, 'Practicar 6-8 ejercicios (test primero)' RETURNING CLOB)
          WHEN 'practica'  THEN JSON_ARRAY('Ejercicios de ' || v_foco || ' de sencilla a suprema', '3 ejercicios de desarrollo por escrito', 'Repetir los fallados' RETURNING CLOB)
          WHEN 'simulacro' THEN JSON_ARRAY('Simulacro cronometrado', 'Revisar cada fallo con su página del manual', 'Reforzar ' || v_foco RETURNING CLOB)
          ELSE                  JSON_ARRAY('Releer cajas "cae en examen"', 'Repasar fallados y notas', 'Cerrar dudas para el profesor' RETURNING CLOB)
        END);
    END LOOP;
  END;

  -- Alta de una sesión nueva a partir del HTML generado del Word
  PROCEDURE cargar_sesion (p_numero IN NUMBER, p_titulo IN VARCHAR2, p_html IN CLOB) IS
  BEGIN
    MERGE INTO sesion s USING (SELECT p_numero n FROM dual) x ON (s.numero = x.n)
    WHEN MATCHED THEN UPDATE SET titulo = p_titulo, contenido_html = p_html, estado = 'publicada'
    WHEN NOT MATCHED THEN INSERT (numero, titulo, contenido_html, estado) VALUES (p_numero, p_titulo, p_html, 'publicada');
  END;
END pkg_psn;
/
SHOW ERRORS
