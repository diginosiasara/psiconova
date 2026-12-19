# Cómo regenerar el proyecto
1. **Mapas** (opcional): `cd mapbuild && npm install react@18 react-dom@18 lucide-react esbuild tailwindcss@3 postcss autoprefixer && node build_maps.js ../mapas_origen ../maps_build.json`
2. **Datos**: `python3 extra.py` (parte de data_base.json) y `python3 glos.py` (glosario; usa maps_raw.json) → data.json.
3. **Web**: `python3 build.py ../index.html` (usa tpl.html + data.json + intro.json + maps_build.json + avatar.json).
4. **Oracle**: `python3 gen_sql.py` regenera los scripts SQL.
sim3.js, plan2.js, extras.js, css3.css y css4.css ya están integrados en tpl.html (se conservan como referencia).
