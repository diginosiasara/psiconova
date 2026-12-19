// Compila cada mapa (React + Tailwind) a JS+CSS independientes. React se comparte (window.React / window.ReactDOMClient).
const fs=require('fs'),path=require('path'),esbuild=require('esbuild'),postcss=require('postcss'),tailwind=require('tailwindcss'),autoprefixer=require('autoprefixer');
const SRC=process.argv[2]||'../maps',OUT=process.argv[3]||'../maps_build.json';
const React=require('react');
const names=Object.keys(React).filter(k=>/^[A-Za-z_$][\w$]*$/.test(k)&&k!=='default');
fs.mkdirSync('tmp',{recursive:true});
fs.writeFileSync('tmp/react-shim.js',`const R=window.React;export default R;export const ${names.map(n=>`${n}=R.${n}`).join(',')};`);
fs.writeFileSync('tmp/jsx-shim.js',`const R=window.React;export const jsx=(t,p,k)=>{const{children,...r}=p;return k!==undefined?R.createElement(t,{...r,key:k},children):R.createElement(t,r,children)};export const jsxs=jsx;export const Fragment=R.Fragment;`);
const shim={name:'shim',setup(b){b.onResolve({filter:/^react$/},()=>({path:path.resolve('tmp/react-shim.js')}));b.onResolve({filter:/^react\/jsx-(dev-)?runtime$/},()=>({path:path.resolve('tmp/jsx-shim.js')}))}};
(async()=>{
  // runtime compartido
  fs.writeFileSync('tmp/shared-entry.js',`import * as R from "react";import {createRoot} from "react-dom/client";window.React=R.default||R;window.ReactDOMClient={createRoot};`);
  const sh=await esbuild.build({entryPoints:['tmp/shared-entry.js'],bundle:true,minify:true,format:'iife',write:false,define:{'process.env.NODE_ENV':'"production"'},target:'es2019'});
  const out={shared:sh.outputFiles[0].text,maps:{}};
  for(const d of fs.readdirSync(SRC).filter(x=>fs.statSync(path.join(SRC,x)).isDirectory()).sort()){
    const dir=path.resolve(SRC,d);fs.writeFileSync(path.join(dir,'entry.tsx'),`import App from "./App";window.ReactDOMClient.createRoot(document.getElementById("root")).render(<App/>);`);
    const r=await esbuild.build({entryPoints:[path.join(dir,'entry.tsx')],bundle:true,minify:true,format:'iife',write:false,loader:{'.tsx':'tsx','.css':'empty'},jsx:'automatic',plugins:[shim],define:{'process.env.NODE_ENV':'"production"'},target:'es2019',nodePaths:[path.resolve('node_modules')],absWorkingDir:process.cwd()});
    const css0=fs.readFileSync(path.join(dir,'index.css'),'utf8');
    const res=await postcss([tailwind({content:[path.join(dir,'App.tsx')]}),autoprefixer]).process(css0,{from:path.join(dir,'index.css')});
    let css=res.css;const imps=[...css.matchAll(/@import\s+url\([^)]*\)\s*;?/g)].map(m=>m[0]);css=imps.join('\n')+css.replace(/@import\s+url\([^)]*\)\s*;?/g,'');
    css=css.replace(/\s+/g,' ');
    const src=fs.readFileSync(path.join(dir,'App.tsx'),'utf8');
    const h1=(src.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)||[])[1]||d;
    const strs=[...src.matchAll(/"([^"\\\n]{14,}?)"|`([^`\n]{14,}?)`/g)].map(m=>m[1]||m[2]).filter(s=>!/^[\w\s:.#\-\[\]\/()%,'!>*_\\&=]*$/.test(s)||/\s[a-záéíóú]+\s/.test(s)).filter(s=>!/^(flex|grid|text-|bg-|border|rounded|font-|px-|py-|min-|max-|w-|h-|hidden|block|shadow|gap-|items-|lg:|sm:|md:)/.test(s));
    out.maps[d]={id:d,title:h1.replace(/<[^>]+>/g,' ').replace(/\{[^}]*\}/g,' ').replace(/\s+/g,' ').trim(),js:r.outputFiles[0].text,css,strs:[...new Set(strs)]};
    fs.rmSync(path.join(dir,'entry.tsx'));
    console.log(d.padEnd(46),'js',(r.outputFiles[0].text.length/1024).toFixed(0)+'KB','css',(css.length/1024).toFixed(0)+'KB','textos',out.maps[d].strs.length);
  }
  fs.writeFileSync(OUT,JSON.stringify(out));console.log('shared',(out.shared.length/1024).toFixed(0)+'KB','total',(JSON.stringify(out).length/1024).toFixed(0)+'KB');
})().catch(e=>{console.error(e);process.exit(1)});
