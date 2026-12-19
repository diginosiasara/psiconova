# PSICONOVA · Wiki formativa de Atención psicosocial (UAX226)

App web con wiki por unidades (UF1–UF5) con definiciones al pulsar los términos y consejos para memorizar cada ficha, **Concepto de ideas** (18 mapas con scroll infinito), **diccionario** de 128 términos, práctica con pistas, **simulacros con IA evaluadora**, banco con soluciones, panel de progreso, **planificador adaptativo**, **herramientas de estudio** (tarjetas con repaso espaciado, Pomodoro, apuntes) y el tutor con IA **PsicoNova**. Incluye accesibilidad (dislexia, baja visión, daltonismo, epilepsia, voz).

## Cómo abrirla (en la raíz de esta carpeta)

| Plataforma | Archivo | Qué hace |
|---|---|---|
| **Windows** (modo app nativa) | `iniciar-windows.bat` | Arranca el servidor y abre una ventana de aplicación con Edge/Chrome. Sin Python usa `servidor.ps1`. |
| **Linux** | `iniciar-linux.sh` | `bash iniciar-linux.sh` (necesita Python 3). |
| **macOS (Apple)** | `iniciar-mac.command` | Doble clic (si no abre: `chmod +x iniciar-mac.command`). |
| **Android sin APK** | `iniciar-android-termux.sh` | Servidor local con Termux; luego «Añadir a pantalla de inicio» en Chrome. |
| **Android APK** | `android/` | Proyecto Capacitor: ver `android/LEEME-APK.md`. El APK se genera en tu equipo. |
| **Cualquiera** | `index.html` | También funciona abriéndolo directamente en el navegador. |

El servidor (`servidor.py`) muestra la dirección local y la de la red (`http://192.168.x.x:8080`). **Para usarla en el móvil**, conéctalo al mismo Wi-Fi y abre esa segunda dirección.
La instalación completa como PWA y el modo sin conexión exigen HTTPS o `localhost`; desde la red local el móvil solo puede crear un acceso directo.

## Menú
Inicio · **Estudio** (Wiki, Sesiones, Mapas de ideas) · Glosario · Práctica · Simulacros · **Herramientas** (tarjetas, Pomodoro, apuntes, dudas, tareas, Feynman, hoja de repaso, calculadora de nota, planificador, tecnología y accesibilidad).
En el simulacro: Inicio · Simulacro · Banco con soluciones · Panel de progreso · **Configuración** (exportar/importar JSON o CSV y borrar datos).

## PsicoNova (chat con IA)
Botón flotante en cualquier pantalla. Explica conceptos del temario, resume la ficha que estás leyendo, dice «qué cae en examen» y lanza mini tests de 3 preguntas. Con IA conectada (en la web de Claude va sola; en local, pega tu clave de Anthropic en el propio chat o en el simulacro) redacta las respuestas con el contexto de tus apuntes. Sin clave responde buscando en tus apuntes, glosario, ejercicios y mapas.

## Contenido de la carpeta
- `index.html`, `manifest.webmanifest`, `sw.js`, `icons/` — la app (PWA).
- `servidor.py`, `servidor.ps1`, `iniciar-*` — lanzadores.
- `android/` — proyecto para generar el APK.
- `oracle/` — esquema, datos y paquete PL/SQL para Oracle APEX y `04_guia_apex.md`.
- `datos/` — contenido en JSON.
- `fuente/` — plantilla, scripts, mapas originales (`mapas_origen/`) y `LEEME.md` para regenerar todo.

## Pendiente
- Sesiones nuevas (Word) y ejecutar los scripts Oracle en tu entorno (no se han probado contra una base de datos).
- El APK no está compilado: se genera con `android/construir-apk.*`.
