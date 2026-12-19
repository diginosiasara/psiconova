const fs=require('fs'),path=require('path');
const out={};
for(const d of fs.readdirSync('.').filter(x=>fs.statSync(x).isDirectory()).sort()){
  const src=fs.readFileSync(path.join(d,'App.tsx'),'utf8');
  // consts de datos de primer nivel
  const consts={};const re=/^const\s+([A-Z_a-z0-9]+)\s*(?::[^=]+)?=\s*([\[{])/gm;let m;
  while((m=re.exec(src))){const open=m[2],close=open==='['?']':'}';let i=m.index+m[0].length-1,depth=0,j=i,inStr=null;
    for(;j<src.length;j++){const c=src[j];if(inStr){if(c==='\\'){j++;continue}if(c===inStr)inStr=null;continue}if(c==='"'||c==="'"||c==='`'){inStr=c;continue}if(c===open)depth++;else if(c===close){depth--;if(depth===0)break}}
    const body=src.slice(i,j+1);try{consts[m[1]]=new Function('return '+body)()}catch(e){consts[m[1]]='ERR:'+e.message.slice(0,40)}}
  const h=[...src.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map(x=>x[1].replace(/<[^>]+>/g,' ').replace(/\{[^}]*\}/g,' ').replace(/\s+/g,' ').trim());
  const txt=[...src.matchAll(/>([^<>{}\n][^<>{}]{3,}?)</g)].map(x=>x[1].trim()).filter(x=>x.length>3).slice(0,12);
  out[d]={consts,h1:h,txt};
}
fs.writeFileSync('../maps_raw.json',JSON.stringify(out,null,1));
for(const [k,v] of Object.entries(out)){console.log('##',k,'| h1:',v.h1.join(' / ').slice(0,80));for(const [n,c] of Object.entries(v.consts)){const t=typeof c==='string'?c:Array.isArray(c)?'array['+c.length+'] '+JSON.stringify(c[0]).slice(0,110):'obj '+Object.keys(c).join(',').slice(0,80);console.log('   ',n,'→',t)}}
