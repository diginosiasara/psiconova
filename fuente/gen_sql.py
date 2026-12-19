import json,re
d=json.load(open('data.json'));O='/mnt/user-data/outputs/oracle/'
COL={'UF1':'#1E54B7','UF2':'#12B5C9','UF3':'#7B4FD8','UF4':'#E0762F','UF5':'#1E8E5A'};PAG={'UF1':60,'UF2':53,'UF3':51,'UF4':53,'UF5':39}
def q(s):
    for dl in '~#^|!':
        if dl not in s: return f"q'{dl}{s}{dl}'"
    raise Exception('delim')
def clob(s,n=900):
    if not s: return 'EMPTY_CLOB()'
    ch=[s[i:i+n] for i in range(0,len(s),n)]
    return 'TO_CLOB('+q(ch[0])+')'+''.join('\n  || '+q(c) for c in ch[1:])
def vc(s): 
    assert len(s.encode())<3900,len(s.encode()); return q(s)
ddl=r"""-- =====================================================================
-- PSICONOVA · Wiki formativa de Atención psicosocial (UAX226)
-- 01_esquema.sql · Oracle 19c+ (probado en sintaxis; ejecutar en SQL Workshop o SQLcl)
-- Orden: 01_esquema.sql -> 02_datos.sql -> 03_paquete.sql
-- Opcional: particionado (requiere opción Partitioning) y Oracle Text (CTXSYS).
-- =====================================================================
SET DEFINE OFF

CREATE TABLE uf (
  uf_id      NUMBER(2)     CONSTRAINT pk_uf PRIMARY KEY,
  codigo     VARCHAR2(4)   NOT NULL CONSTRAINT uq_uf_codigo UNIQUE,
  titulo     VARCHAR2(120) NOT NULL,
  color_hex  VARCHAR2(7)   NOT NULL,
  paginas    NUMBER(4)     NOT NULL
) ;

CREATE TABLE seccion (
  seccion_id     NUMBER GENERATED ALWAYS AS IDENTITY CONSTRAINT pk_seccion PRIMARY KEY,
  uf_id          NUMBER(2)     NOT NULL CONSTRAINT fk_seccion_uf REFERENCES uf,
  orden          NUMBER(3)     NOT NULL,
  titulo         VARCHAR2(200) NOT NULL,
  contenido_html CLOB          NOT NULL,
  CONSTRAINT uq_seccion_orden UNIQUE (uf_id, orden)
) LOB (contenido_html) STORE AS SECUREFILE (ENABLE STORAGE IN ROW CACHE COMPRESS MEDIUM);

CREATE TABLE ejercicio (
  ejercicio_id NUMBER(3)      CONSTRAINT pk_ejercicio PRIMARY KEY,
  uf_id        NUMBER(2)      NOT NULL CONSTRAINT fk_ejercicio_uf REFERENCES uf,
  tipo         VARCHAR2(10)   NOT NULL CONSTRAINT ck_ej_tipo CHECK (tipo IN ('test','desarrollo')),
  nivel        VARCHAR2(8)    NOT NULL CONSTRAINT ck_ej_nivel CHECK (nivel IN ('sencilla','media','alta','suprema')),
  estrellas    NUMBER(1)      NOT NULL CONSTRAINT ck_ej_est CHECK (estrellas BETWEEN 1 AND 4),
  enunciado    VARCHAR2(2000) NOT NULL,
  pista1       VARCHAR2(1000),
  pista2       VARCHAR2(1000),
  pista3       VARCHAR2(1000),
  respuesta    CLOB,
  explicacion  CLOB,
  notas        CLOB,
  donde        VARCHAR2(500),
  variante_de  NUMBER(3)
) LOB (respuesta, explicacion, notas) STORE AS SECUREFILE (ENABLE STORAGE IN ROW CACHE COMPRESS MEDIUM);
CREATE INDEX ix_ejercicio_filtro ON ejercicio (uf_id, tipo, nivel);

-- Variantes y formatos extra: relación de conceptos, versión «forzada a test» de las de desarrollo y selector de colectivo.
CREATE TABLE ejercicio_extra (
  extra_id     NUMBER GENERATED ALWAYS AS IDENTITY CONSTRAINT pk_ej_extra PRIMARY KEY,
  ejercicio_id NUMBER(3) CONSTRAINT fk_extra_ej REFERENCES ejercicio ON DELETE CASCADE,
  tipo         VARCHAR2(10) NOT NULL CONSTRAINT ck_extra_tipo CHECK (tipo IN ('relacion','forzada','elige')),
  uf_id        NUMBER(2) CONSTRAINT fk_extra_uf REFERENCES uf,
  titulo       VARCHAR2(200),
  contenido    CLOB NOT NULL CONSTRAINT ck_extra_json CHECK (contenido IS JSON)
) LOB (contenido) STORE AS SECUREFILE (ENABLE STORAGE IN ROW CACHE);
CREATE INDEX ix_extra_ej ON ejercicio_extra (ejercicio_id, tipo);

-- Glosario de términos, mapas de ideas y repaso espaciado de tarjetas
CREATE TABLE glosario (
  termino_id  NUMBER GENERATED ALWAYS AS IDENTITY CONSTRAINT pk_glosario PRIMARY KEY,
  uf_id       NUMBER(2) NOT NULL CONSTRAINT fk_glos_uf REFERENCES uf,
  seccion_orden NUMBER(3),
  termino     VARCHAR2(80)  NOT NULL,
  definicion  VARCHAR2(400) NOT NULL,
  fuente      VARCHAR2(12)
);
CREATE INDEX ix_glosario_uf ON glosario (uf_id, termino);
CREATE INDEX ix_glosario_txt ON glosario (definicion) INDEXTYPE IS CTXSYS.CONTEXT PARAMETERS ('SYNC (ON COMMIT)');
CREATE TABLE mapa_ideas (
  mapa_id    VARCHAR2(60) CONSTRAINT pk_mapa PRIMARY KEY,
  uf_id      NUMBER(2) NOT NULL CONSTRAINT fk_mapa_uf REFERENCES uf,
  seccion_orden NUMBER(3),
  titulo     VARCHAR2(200) NOT NULL,
  ruta_archivo VARCHAR2(200)          -- p. ej. mapas/Mapa_Personalidad.html (generado con fuente/mapbuild)
);
CREATE TABLE tarjeta_alumno (          -- repaso espaciado (cajas de Leitner)
  alumno_id  NUMBER NOT NULL CONSTRAINT fk_ta_alu REFERENCES alumno ON DELETE CASCADE,
  tarjeta_id VARCHAR2(40) NOT NULL,
  caja       NUMBER(1) DEFAULT 0 NOT NULL,
  vence      TIMESTAMP,
  repasos    NUMBER(5) DEFAULT 0 NOT NULL,
  CONSTRAINT pk_tarjeta_alumno PRIMARY KEY (alumno_id, tarjeta_id)
) ORGANIZATION INDEX;
CREATE INDEX ix_ta_vence ON tarjeta_alumno (alumno_id, vence);
CREATE TABLE apunte_alumno (
  apunte_id  NUMBER GENERATED ALWAYS AS IDENTITY CONSTRAINT pk_apunte PRIMARY KEY,
  alumno_id  NUMBER NOT NULL CONSTRAINT fk_ap_alu REFERENCES alumno ON DELETE CASCADE,
  uf_id      NUMBER(2) CONSTRAINT fk_ap_uf REFERENCES uf,
  seccion_orden NUMBER(3),
  titulo     VARCHAR2(200),
  cuerpo     CLOB,
  fecha      TIMESTAMP DEFAULT SYSTIMESTAMP NOT NULL
);
CREATE INDEX ix_apunte_alumno ON apunte_alumno (alumno_id, fecha DESC);
CREATE TABLE duda_alumno (
  duda_id    NUMBER GENERATED ALWAYS AS IDENTITY CONSTRAINT pk_duda PRIMARY KEY,
  alumno_id  NUMBER NOT NULL CONSTRAINT fk_du_alu REFERENCES alumno ON DELETE CASCADE,
  uf_id      NUMBER(2) CONSTRAINT fk_du_uf REFERENCES uf,
  texto      VARCHAR2(500) NOT NULL,
  resuelta   NUMBER(1) DEFAULT 0 NOT NULL CONSTRAINT ck_du_res CHECK (resuelta IN (0,1)),
  fecha      TIMESTAMP DEFAULT SYSTIMESTAMP NOT NULL
);
CREATE INDEX ix_duda_alumno ON duda_alumno (alumno_id, resuelta);
CREATE TABLE tarea_alumno (
  tarea_id   NUMBER GENERATED ALWAYS AS IDENTITY CONSTRAINT pk_tarea PRIMARY KEY,
  alumno_id  NUMBER NOT NULL CONSTRAINT fk_ta2_alu REFERENCES alumno ON DELETE CASCADE,
  texto      VARCHAR2(300) NOT NULL,
  hecha      NUMBER(1) DEFAULT 0 NOT NULL CONSTRAINT ck_ta_hecha CHECK (hecha IN (0,1)),
  fecha      TIMESTAMP DEFAULT SYSTIMESTAMP NOT NULL
);
CREATE INDEX ix_tarea_alumno ON tarea_alumno (alumno_id, hecha);
CREATE TABLE sesion_estudio (          -- minutos de Pomodoro y tarjetas repasadas por día
  alumno_id  NUMBER NOT NULL CONSTRAINT fk_se2_alu REFERENCES alumno ON DELETE CASCADE,
  dia        DATE NOT NULL,
  minutos    NUMBER(4) DEFAULT 0 NOT NULL,
  tarjetas   NUMBER(4) DEFAULT 0 NOT NULL,
  CONSTRAINT pk_sesion_estudio PRIMARY KEY (alumno_id, dia)
) ORGANIZATION INDEX;
CREATE TABLE mapa_visto (
  alumno_id  NUMBER NOT NULL CONSTRAINT fk_mv_alu REFERENCES alumno ON DELETE CASCADE,
  mapa_id    VARCHAR2(60) NOT NULL CONSTRAINT fk_mv_mapa REFERENCES mapa_ideas,
  fecha      TIMESTAMP DEFAULT SYSTIMESTAMP NOT NULL,
  CONSTRAINT pk_mapa_visto PRIMARY KEY (alumno_id, mapa_id)
) ORGANIZATION INDEX;

CREATE TABLE opcion (
  ejercicio_id NUMBER(3)     NOT NULL CONSTRAINT fk_opcion_ej REFERENCES ejercicio ON DELETE CASCADE,
  letra        CHAR(1)       NOT NULL CONSTRAINT ck_op_letra CHECK (letra IN ('a','b','c','d')),
  texto        VARCHAR2(1000) NOT NULL,
  es_correcta  NUMBER(1)     DEFAULT 0 NOT NULL CONSTRAINT ck_op_ok CHECK (es_correcta IN (0,1)),
  CONSTRAINT pk_opcion PRIMARY KEY (ejercicio_id, letra)
) ORGANIZATION INDEX;

CREATE TABLE sesion (
  sesion_id   NUMBER GENERATED ALWAYS AS IDENTITY CONSTRAINT pk_sesion PRIMARY KEY,
  numero      NUMBER(3)     NOT NULL CONSTRAINT uq_sesion_num UNIQUE,   -- 0 = escenario global
  titulo      VARCHAR2(200) NOT NULL,
  contenido_html CLOB,
  estado      VARCHAR2(10)  DEFAULT 'pendiente' NOT NULL CONSTRAINT ck_ses_estado CHECK (estado IN ('pendiente','publicada')),
  fecha_alta  TIMESTAMP     DEFAULT SYSTIMESTAMP NOT NULL
) LOB (contenido_html) STORE AS SECUREFILE (ENABLE STORAGE IN ROW CACHE COMPRESS MEDIUM);

CREATE TABLE sesion_ejercicio (
  sesion_id    NUMBER     NOT NULL CONSTRAINT fk_se_ses REFERENCES sesion ON DELETE CASCADE,
  ejercicio_id NUMBER(3)  NOT NULL CONSTRAINT fk_se_ej  REFERENCES ejercicio,
  CONSTRAINT pk_sesion_ej PRIMARY KEY (sesion_id, ejercicio_id)
) ORGANIZATION INDEX;
CREATE INDEX ix_se_ej ON sesion_ejercicio (ejercicio_id);

CREATE TABLE alumno (
  alumno_id    NUMBER GENERATED ALWAYS AS IDENTITY CONSTRAINT pk_alumno PRIMARY KEY,
  usuario_apex VARCHAR2(255) NOT NULL,
  nombre       VARCHAR2(200),
  fecha_alta   TIMESTAMP DEFAULT SYSTIMESTAMP NOT NULL
);
CREATE UNIQUE INDEX uq_alumno_usuario ON alumno (UPPER(usuario_apex));

CREATE TABLE lectura (
  alumno_id  NUMBER NOT NULL CONSTRAINT fk_lec_alu REFERENCES alumno ON DELETE CASCADE,
  seccion_id NUMBER NOT NULL CONSTRAINT fk_lec_sec REFERENCES seccion ON DELETE CASCADE,
  fecha      TIMESTAMP DEFAULT SYSTIMESTAMP NOT NULL,
  CONSTRAINT pk_lectura PRIMARY KEY (alumno_id, seccion_id)
) ORGANIZATION INDEX;
CREATE INDEX ix_lec_sec ON lectura (seccion_id);

CREATE TABLE simulacro (
  simulacro_id NUMBER GENERATED ALWAYS AS IDENTITY CONSTRAINT pk_simulacro PRIMARY KEY,
  alumno_id    NUMBER NOT NULL CONSTRAINT fk_sim_alu REFERENCES alumno ON DELETE CASCADE,
  fecha_inicio TIMESTAMP DEFAULT SYSTIMESTAMP NOT NULL,
  minutos      NUMBER(3) NOT NULL,
  n_preguntas  NUMBER(3) NOT NULL,
  aciertos     NUMBER(3),
  finalizado   NUMBER(1) DEFAULT 0 NOT NULL CONSTRAINT ck_sim_fin CHECK (finalizado IN (0,1))
);
CREATE INDEX ix_sim_alumno ON simulacro (alumno_id, fecha_inicio DESC);

CREATE TABLE sim_detalle (
  simulacro_id NUMBER    NOT NULL CONSTRAINT fk_sd_sim REFERENCES simulacro ON DELETE CASCADE,
  ejercicio_id NUMBER(3) NOT NULL CONSTRAINT fk_sd_ej  REFERENCES ejercicio,
  orden        NUMBER(3) NOT NULL,
  CONSTRAINT pk_sim_detalle PRIMARY KEY (simulacro_id, ejercicio_id)
) ORGANIZATION INDEX;
CREATE INDEX ix_sd_ej ON sim_detalle (ejercicio_id);

-- INTENTO: tabla de mayor crecimiento. Particionada por intervalo mensual (Partitioning option).
-- Si tu edición no la incluye, elimina la cláusula PARTITION y deja LOCAL como índice normal.
CREATE TABLE intento (
  intento_id   NUMBER GENERATED ALWAYS AS IDENTITY,
  alumno_id    NUMBER    NOT NULL,
  ejercicio_id NUMBER(3) NOT NULL,
  simulacro_id NUMBER,
  fecha        TIMESTAMP DEFAULT SYSTIMESTAMP NOT NULL,
  resultado    NUMBER(2,1) NOT NULL CONSTRAINT ck_int_res CHECK (resultado IN (0,0.5,1)),
  respuesta    VARCHAR2(4)
)
PARTITION BY RANGE (fecha) INTERVAL (NUMTOYMINTERVAL(1,'MONTH'))
( PARTITION p_inicial VALUES LESS THAN (TIMESTAMP '2027-01-01 00:00:00') );
ALTER TABLE intento ADD CONSTRAINT pk_intento PRIMARY KEY (intento_id);
ALTER TABLE intento ADD CONSTRAINT fk_int_alu FOREIGN KEY (alumno_id)    REFERENCES alumno;
ALTER TABLE intento ADD CONSTRAINT fk_int_ej  FOREIGN KEY (ejercicio_id) REFERENCES ejercicio;
ALTER TABLE intento ADD CONSTRAINT fk_int_sim FOREIGN KEY (simulacro_id) REFERENCES simulacro;
CREATE INDEX ix_int_alu_ej  ON intento (alumno_id, ejercicio_id, fecha DESC) LOCAL;
CREATE INDEX ix_int_ej      ON intento (ejercicio_id) LOCAL;
CREATE INDEX ix_int_sim     ON intento (simulacro_id) LOCAL;

CREATE TABLE plan_estudio (
  plan_id       NUMBER GENERATED ALWAYS AS IDENTITY CONSTRAINT pk_plan PRIMARY KEY,
  alumno_id     NUMBER NOT NULL CONSTRAINT fk_plan_alu REFERENCES alumno ON DELETE CASCADE,
  fecha_inicio  DATE   NOT NULL,
  fecha_examen  DATE   NOT NULL,
  horas_semana  NUMBER(3) NOT NULL CONSTRAINT ck_plan_h CHECK (horas_semana BETWEEN 1 AND 40),
  activo        NUMBER(1) DEFAULT 1 NOT NULL CONSTRAINT ck_plan_act CHECK (activo IN (0,1)),
  CONSTRAINT ck_plan_f CHECK (fecha_examen > fecha_inicio)
);
-- un único plan activo por alumno (índice único funcional)
CREATE UNIQUE INDEX ux_plan_activo ON plan_estudio (CASE WHEN activo = 1 THEN alumno_id END);

CREATE TABLE plan_semana (
  plan_id     NUMBER    NOT NULL CONSTRAINT fk_ps_plan REFERENCES plan_estudio ON DELETE CASCADE,
  semana      NUMBER(3) NOT NULL,
  fase        VARCHAR2(10) NOT NULL CONSTRAINT ck_ps_fase CHECK (fase IN ('estudio','practica','simulacro','repaso')),
  fecha_ini   DATE NOT NULL,
  fecha_fin   DATE NOT NULL,
  foco        VARCHAR2(30),
  tareas_json CLOB CONSTRAINT ck_ps_json CHECK (tareas_json IS JSON),
  completada  NUMBER(1) DEFAULT 0 NOT NULL CONSTRAINT ck_ps_comp CHECK (completada IN (0,1)),
  CONSTRAINT pk_plan_semana PRIMARY KEY (plan_id, semana)
) ORGANIZATION INDEX;

-- Buscador de la wiki (Oracle Text). Requiere el rol CTXAPP. Se sincroniza al hacer COMMIT.
CREATE INDEX ix_seccion_txt ON seccion (contenido_html)
  INDEXTYPE IS CTXSYS.CONTEXT PARAMETERS ('FILTER CTXSYS.NULL_FILTER SECTION GROUP CTXSYS.HTML_SECTION_GROUP SYNC (ON COMMIT)');
-- Consulta: SELECT seccion_id, titulo, SCORE(1) FROM seccion WHERE CONTAINS(contenido_html, :P_BUSCAR, 1) > 0 ORDER BY SCORE(1) DESC;

-- Dominio por unidad: media de los últimos 3 intentos por ejercicio, suavizada (prior 0,4)
CREATE OR REPLACE VIEW v_dominio_uf AS
WITH ult AS (
  SELECT alumno_id, ejercicio_id, resultado,
         ROW_NUMBER() OVER (PARTITION BY alumno_id, ejercicio_id ORDER BY fecha DESC, intento_id DESC) rn
  FROM intento
), por_ej AS (
  SELECT alumno_id, ejercicio_id, AVG(resultado) m FROM ult WHERE rn <= 3 GROUP BY alumno_id, ejercicio_id
), tot AS (
  SELECT uf_id, COUNT(*) n FROM ejercicio GROUP BY uf_id
)
SELECT p.alumno_id, e.uf_id, COUNT(*) AS k,
       (SUM(p.m) + 0.4) / (COUNT(*) + 0.8) AS dominio,
       COUNT(*) / t.n AS cobertura
FROM por_ej p
JOIN ejercicio e ON e.ejercicio_id = p.ejercicio_id
JOIN tot t       ON t.uf_id = e.uf_id
GROUP BY p.alumno_id, e.uf_id, t.n;
"""
open(O+'01_esquema.sql','w',encoding='utf-8').write(ddl)
# datos
L=["-- 02_datos.sql · carga de UF, fichas de la wiki y 59 ejercicios\nSET DEFINE OFF\nSET SQLBLANKLINES ON\n"]
for i,u in enumerate(d['ufs'],1):
    L.append(f"INSERT INTO uf (uf_id,codigo,titulo,color_hex,paginas) VALUES ({i},'{u['uf']}',{vc(u['short'])},'{COL[u['uf']]}',{PAG[u['uf']]});")
L.append('')
for i,u in enumerate(d['ufs'],1):
    for j,s in enumerate(u['secciones'],1):
        L.append(f"INSERT INTO seccion (uf_id,orden,titulo,contenido_html) VALUES ({i},{j},{vc(s['title'])},\n  {clob(s['html'])});")
L.append('')
ufid={u['uf']:i for i,u in enumerate(d['ufs'],1)}
for e in d['ex']:
    p=e['pistas']+['']*3
    L.append(f"INSERT INTO ejercicio (ejercicio_id,uf_id,tipo,nivel,estrellas,enunciado,pista1,pista2,pista3,respuesta,explicacion,notas,donde,variante_de) VALUES ({e['n']},{ufid[e['uf']]},'{e['tipo']}','{e['nivel']}',{e['est']},{vc(e['enun'])},{vc(p[0])},{vc(p[1])},{vc(p[2])},\n  {clob(e['resp'])},\n  {clob(e['expl'])},\n  {clob(e['notas'])},\n  {vc(e['donde'])},{e.get('variante') or 'NULL'});")
    for l,t in e['op']:
        L.append(f"INSERT INTO opcion (ejercicio_id,letra,texto,es_correcta) VALUES ({e['n']},'{l}',{vc(t)},{1 if l in e['corr'] else 0});")
import json as _j
for e in d['ex']:
    if e.get('elige'): L.append(f"INSERT INTO ejercicio_extra (ejercicio_id,tipo,uf_id,titulo,contenido) VALUES ({e['n']},'elige',{ufid[e['uf']]},'Selector de colectivo',\n  {clob(_j.dumps(e['elige'],ensure_ascii=False))});")
for n,f in d.get('forz',{}).items():
    e=next(x for x in d['ex'] if x['n']==int(n));L.append(f"INSERT INTO ejercicio_extra (ejercicio_id,tipo,uf_id,titulo,contenido) VALUES ({n},'forzada',{ufid[e['uf']]},'Versión test forzada',\n  {clob(_j.dumps(f,ensure_ascii=False))});")
for r in d.get('rel',[]):
    L.append(f"INSERT INTO ejercicio_extra (ejercicio_id,tipo,uf_id,titulo,contenido) VALUES (NULL,'relacion',{ufid[r['uf']]},{vc(r['titulo'])},\n  {clob(_j.dumps(r,ensure_ascii=False))});")
for t in d.get('glos',[]):
    L.append(f"INSERT INTO glosario (uf_id,seccion_orden,termino,definicion,fuente) VALUES ({ufid[t['uf']]},{t['si']},{vc(t['t'])},{vc(t['d'])},{vc(t['src'])});")
for k,v in d.get('mapmeta',{}).items():
    L.append(f"INSERT INTO mapa_ideas (mapa_id,uf_id,seccion_orden,titulo,ruta_archivo) VALUES ({vc(k)},{ufid[v['uf']]},{v['si']},{vc(k.replace('Mapa_','').replace('_',' '))},{vc('mapas/'+k+'.html')});")
L.append("INSERT INTO sesion (numero,titulo,estado) VALUES (0,'Escenario global de la asignatura','publicada');\nCOMMIT;")
open(O+'02_datos.sql','w',encoding='utf-8').write('\n'.join(L)+'\n')
print(sum(len(x) for x in L)//1024,'KB datos')
