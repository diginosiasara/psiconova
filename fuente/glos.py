import json,re,html,unicodedata
d=json.load(open('data.json',encoding='utf-8'));raw=json.load(open('maps_raw.json',encoding='utf-8'))
def clean(s):
    s=re.sub(r'<br\s*/?>','; ',str(s));return re.sub(r'\s*;\s*;\s*',' ; ',re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>',' ',s)))).strip().strip('.;').strip()
def nrm(s): return unicodedata.normalize('NFD',s).encode('ascii','ignore').decode().lower().strip()
MAPUF={'Mapa_Personalidad':('UF1',1),'Mapa_Ideas_Salud_V2':('UF1',2),'Mapa_Ideas_Nino_Adolescente':('UF1',3),'Mapa_Concepto_Puro':('UF1',4),'Mapa_Ideas_Trastornos_Comportamiento':('UF1',5),'Mapa_Mental_Relacion_Ayuda':('UF1',6),
'Mapa_Mental_Comunicacion':('UF2',1),'Mapa_Concepto_Sanitario_Paciente':('UF2',4),'Mapa_Concepto_Sociedad_Estatus_Rol':('UF3',1),'Mapa_Concepto_Percepcion_Enfermedad':('UF3',2),'Mapa_Concepto_Rechazo_Social':('UF3',3),'Mapa_Concepto_Orientacion_Asesoramiento':('UF3',4),'Mapa_Concepto_Derechos_Deberes_Paciente':('UF3',5),
'Mapa_Concepto_Reclamacion_Queja_Sugerencia':('UF4',1),'Mapa_Concepto_Conflictos_Tecnicas':('UF4',2),'Mapa_Concepto_Sis':('UF4',4),'Mapa_Concepto_Calidad_Mejora':('UF4',5),'Mapa_Concepto_Estructura_Hospital':('UF5',1)}
G={}
def add(t,df,uf,si,src):
    t=re.sub(r'^\d+\.\s*','',clean(t));df=clean(df)
    if t.isupper() and len(t)>3:t=t.capitalize()
    if not(2<=len(t)<=64 and 18<=len(df)<=300):return
    if re.match(r'^(qué|que|cómo|como|resumen|ejemplo|ej\.?|idea|dónde|cuándo)\b',nrm(t)) and len(t)<12:return
    k=nrm(t)
    if k in G and len(G[k]['d'])>=len(df):return
    G[k]=dict(t=t[0].upper()+t[1:],d=df[0].upper()+df[1:]+('.' if df[-1] not in '.!?»' else ''),uf=uf,si=si,src=src)
def cells(tb): return [[clean(c) for c in re.findall(r'<t[dh]>(.*?)</t[dh]>',r,re.S)] for r in re.findall(r'<tr>(.*?)</tr>',tb,re.S)]
for u in d['ufs']:
    for si,s in enumerate(u['secciones']):
        for tb in re.findall(r'<table>.*?</table>',s['html'],re.S):
            c=cells(tb)
            if len(c)<3 or len(c[0])<2:continue
            a,b=(1,2) if (not c[0][0] and len(c[0])>=3) else (0,1)
            if a==0 and len(c[0])>=3 and max(len(r[1]) for r in c[1:] if len(r)>1)<25: b=2
            for r in c[1:]:
                if len(r)>b: add(r[a],r[b],u['uf'],si,'tabla')
        for t,p in re.findall(r'<div class="card"><h4>(.*?)</h4><p>(.*?)</p></div>',s['html'],re.S): add(t,p,u['uf'],si,'ficha')
        m=re.search(r'<aside class="box def"><b>DEFINICIÓN</b><p>(.*?)</p>',s['html'])
        if m and si>0: add(re.sub(r'^\d+\.\s*','',s['title']).split('(')[0],m.group(1).split('. ')[0],u['uf'],si,'definición')
KEYS_T=['name','title','label','term','concept','nombre','titulo']
KEYS_D=['what','text','detail','desc','description','def','definition','intro','sentence','que','meaning','body','explain']
def walk(o,uf,si,src):
    if isinstance(o,list):
        for x in o: walk(x,uf,si,src)
    elif isinstance(o,dict):
        t=next((o[k] for k in KEYS_T if isinstance(o.get(k),str)),None);df=next((o[k] for k in KEYS_D if isinstance(o.get(k),str)),None)
        if t and df: add(t,df,uf,si,'mapa')
        for v in o.values():
            if isinstance(v,(list,dict)): walk(v,uf,si,src)
for name,v in raw.items():
    uf,si=MAPUF[name]
    for cn,c in v['consts'].items():
        if not isinstance(c,str): walk(c,uf,si,name)
gl=sorted(G.values(),key=lambda x:nrm(x['t']))
d['glos']=gl;d['mapmeta']={k:{'uf':v[0],'si':v[1]} for k,v in MAPUF.items()}
json.dump(d,open('data.json','w',encoding='utf-8'),ensure_ascii=False)
print(len(gl),'términos');import collections;print(collections.Counter(x['src'] for x in gl),collections.Counter(x['uf'] for x in gl))
for x in gl[:6]+gl[-4:]:print(' -',x['t'],'|',x['d'][:90],'|',x['uf'],x['src'])
