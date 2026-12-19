# Guía de despliegue en Oracle APEX

## 1. Base de datos
Ejecuta en SQL Workshop > SQL Scripts (o SQLcl), en este orden:
1. `01_esquema.sql` (tablas, índices, vista `V_DOMINIO_UF`)
2. `02_datos.sql` (5 UF, 30 fichas, 59 ejercicios y sus opciones)
3. `03_paquete.sql` (paquete `PKG_PSN`)

Notas: el particionado de `INTENTO` requiere la opción Partitioning y el índice Oracle Text requiere el rol `CTXAPP`.
Si tu edición no los incluye, quita esas cláusulas. Estos scripts no se han ejecutado contra una instancia: revisa los errores del primer despliegue.

## 2. Aplicación
Crea una app con Universal Theme, autenticación APEX y estas páginas (equivalen a las vistas de `index.html`):

| Pág. | Nombre | Regiones y procesos |
|---|---|---|
| 1 | Inicio | Cards (UF) con `V_DOMINIO_UF`; estadísticas con `COUNT` |
| 10 | Wiki | Lista de `SECCION` (Smart Filter con `CONTAINS`) + región «Dynamic Content» que devuelve `CONTENIDO_HTML`; botón «leída» llama a `PKG_PSN.MARCAR_LEIDA` |
| 20 | Sesiones | Cards de `SESION`; la 0 es el escenario global |
| 30 | Práctica | Región por ejercicio (`EJERCICIO` + `OPCION`); al comprobar llama a `PKG_PSN.REGISTRAR_RESPUESTA` |
| 40 | Simulacro | `PKG_PSN.CREAR_SIMULACRO` al empezar; `CERRAR_SIMULACRO` al entregar |
| 50 | Planificador | Fecha y horas; `PKG_PSN.GENERAR_PLAN`; lista de `PLAN_SEMANA` |

Antes de cada página: `:APP_ALUMNO := pkg_psn.alumno_id(:APP_USER)` (proceso en Página 0, «Before Header»).

## 3. Estilos y accesibilidad
- Sube `oracle/psiconova.css` a Shared Components > Static Application Files y referénciala en Page 0 > CSS > File URLs: `#APP_FILES#psiconova.css`.
- El panel de accesibilidad (atajo Alt + A) está en el `<script>` de `index.html` (sección «ACCESIBILIDAD»). Puedes moverlo a un `psiconova.js` estático.

## 4. Cargar sesiones nuevas (Word)
Convierte el Word a HTML y ejecuta:
`BEGIN pkg_psn.cargar_sesion(1, 'Título de la sesión', :P_HTML); COMMIT; END;`

## 5. Rendimiento
- Usa variables de enlace (`:P1_X`), nunca concatenación.
- Activa caché de región en Inicio y Wiki (por usuario).
- Paginación «Row ranges X to Y» en listados; no uses «Remove pagination» con `INTENTO`.
- Para datos antiguos: `ALTER TABLE intento MOVE PARTITION ... COMPRESS` (si tienes Advanced Compression).

## 6. Simulacro (página 40) — equivalencias con la web
La web replica el flujo de CodiSalud con el temario de Atención psicosocial. En APEX conviene dividirlo en regiones con pestañas:
| Pestaña | Contenido | Datos |
|---|---|---|
| Simulacro · configuración | 5 pasos: contenido (UF y temas), formato, tipo, nº de preguntas y nivel, modo. Items `P40_UF`, `P40_TIPO`, `P40_N`, `P40_NIVEL`, `P40_MODO` | `EJERCICIO`, `V_DOMINIO_UF` |
| Simulacro · examen | `PKG_PSN.CREAR_SIMULACRO` elige las preguntas con pesos; `REGISTRAR_RESPUESTA` guarda cada intento; `CERRAR_SIMULACRO` calcula aciertos | `SIMULACRO`, `SIM_DETALLE`, `INTENTO` |
| Banco con soluciones | Interactive Report sobre `EJERCICIO` con pistas, respuesta, explicación y dónde consultarlo | `EJERCICIO`, `OPCION` |
| Panel de progreso | Notas por simulacro, dominio por UF y «más falladas» (`INTENTO` agrupado por `EJERCICIO_ID`) | `V_DOMINIO_UF` |

Puntuación (igual que la web): acierto +1, fallo −⅓, blanco 0; selección múltiple suma por acierto y resta por fallo; desarrollo autoevaluado (1, ½, 0). Nota final sobre 10.
La dificultad efectiva de cada pregunta sube con sus fallos y baja con sus aciertos (`nivel base + fallos − ½·aciertos`, limitada de 1 a 4).

## 7. Novedades v3 (simulacro y planificador)
- **Formatos:** `PKG_PSN.CREAR_SIMULACRO(..., p_formato => 'mix'|'test'|'dev')`. En `mix` entran como máximo 4 preguntas de desarrollo y el resto test. «Todo test forzado» y «relación de conceptos» salen de `EJERCICIO_EXTRA` (tipos `forzada` y `relacion`).
- **Nota final:** `PKG_PSN.NOTA_FINAL(teoria, desarrollo)` = 60 % teoría + 40 % desarrollo.
- **IA evaluadora:** llama desde APEX (REST Data Source o `APEX_WEB_SERVICE`) al modelo con el prompt de la web y guarda nota y consejos en `INTENTO` (añade `NOTA_IA NUMBER(3,1)` y `COMENTARIO CLOB`). La clave va en credenciales web de APEX, nunca en el HTML.
- **Colectivos:** la pregunta 34 lleva su selector en `EJERCICIO_EXTRA` (tipo `elige`); las 60–63 son sus variantes (`VARIANTE_DE = 34`).
- **Planificador:** añade a `PLAN_ESTUDIO` las columnas `DIAS_DISPONIBLES VARCHAR2(7)` y `NOTA_OBJETIVO NUMBER(3,1)`.

## 8. Novedades v4 (ideas, glosario, estudio y chat)
- **Glosario:** tabla `GLOSARIO` (128 términos, índice Oracle Text). Página APEX con Smart Filter + Cards; el botón ⭐ puede guardarse en `TARJETA_ALUMNO`.
- **Concepto de ideas:** tabla `MAPA_IDEAS` (18 mapas). Los mapas son aplicaciones React compiladas a HTML independiente: genera los archivos con `fuente/mapbuild` y súbelos como Static Application Files; en APEX se muestran con una región «Static Content» con un `<iframe>`.
- **Tarjetas de repaso:** `TARJETA_ALUMNO` guarda la caja de Leitner y la fecha de vencimiento (1, 2, 4, 8… días). Consulta de «tarjetas de hoy»: `WHERE alumno_id = :APP_ALUMNO AND vence <= SYSTIMESTAMP`.
- **Chat con IA (PsicoNova):** crea una región con una página modal; la recuperación de contexto puede hacerse con Oracle Text (`CONTAINS`) sobre `SECCION.CONTENIDO_HTML`, `GLOSARIO` y `EJERCICIO`, y la llamada al modelo con `APEX_WEB_SERVICE`.

## 9. Novedades v5 (menú, simulacro y herramientas)
- **Menú:** Inicio · Estudio (Wiki, Sesiones, Mapas de ideas) · Glosario · Práctica · Simulacros · Herramientas (tarjetas, Pomodoro, apuntes, dudas, tareas, Feynman, hoja de repaso, calculadora de nota, planificador, tecnología y accesibilidad). En APEX se corresponde con un menú de navegación con dos entradas con submenú.
- **Simulacro:** pestañas Inicio · Simulacro · Banco con soluciones · Panel de progreso · Configuración. La pestaña Configuración exporta e importa JSON/CSV y borra el progreso; en APEX equivale a un proceso que vuelca `INTENTO`, `SIMULACRO` y `PLAN_*` a CSV (`APEX_DATA_EXPORT`) y a otro que los borra por alumno.
- **Nuevas tablas:** `APUNTE_ALUMNO`, `DUDA_ALUMNO`, `TAREA_ALUMNO`, `SESION_ESTUDIO` y `MAPA_VISTO` guardan lo que en la web va al navegador.
- **Términos en la wiki:** la ventana emergente se alimenta de `GLOSARIO` (búsqueda por `TERMINO`); puede resolverse con una región dinámica o un `apex.server.process`.
- **Daltonismo:** tipo (protán, deután, tritán, acromatopsia), gravedad (leve/moderada/severa) y corrección de color por filtro SVG; en APEX se aplica con la misma hoja de estilos y el filtro en la plantilla de página.
