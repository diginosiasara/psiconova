# Amplía data_base.json -> data.json: 4 preguntas de colectivos, selector «elige», relación de conceptos y versiones «forzado test»
import json,re,html,unicodedata,random
d=json.load(open('data_base.json',encoding='utf-8'))
ex={e['n']:e for e in d['ex']}
def nrm(s): return unicodedata.normalize('NFD',s).encode('ascii','ignore').decode().lower()
# ---------- colectivos ----------
q34=ex[34];lines=q34['resp'].split('\n')
idx={k:i for i,l in enumerate(lines) for k in ['Oncológica','Crónica','Geriátrica','Terminal'] if l.startswith(k)}
order=sorted(idx.items(),key=lambda x:x[1]);seg={}
for j,(k,i) in enumerate(order): seg[k]='\n'.join(lines[i:(order[j+1][1] if j+1<len(order) else len(lines))])
seg['Oncológica']=seg['Oncológica'].replace('Oncológica (modelo completo). ','Oncológica. ')
COL={'Crónica':('enfermedad crónica',"Informar con claridad y honestidad del diagnóstico, apoyar el reajuste de rutinas, roles y expectativas y activar la red de apoyo (familia, cuidador principal y asociaciones de pacientes)."),
'Oncológica':('enfermedad oncológica',"Aumentar el conocimiento de la enfermedad, desestigmatizar, estimular el afrontamiento y el manejo del estrés, con vida saludable, grupos de apoyo, control del dolor y atención a la imagen corporal."),
'Geriátrica':('persona mayor (geriátrica)',"Preservar la funcionalidad y la dignidad: ser paciente, comunicar con claridad, dar protagonismo al paciente, prevenir complicaciones, apoyar al cuidador y combatir la soledad."),
'Terminal':('enfermedad terminal',"Aplicar cuidados paliativos (OMS): la muerte como proceso natural, aliviar el dolor, atender necesidades psicológicas y espirituales, individualizar y acompañar a la familia en el duelo.")}
P={'Crónica':("Estructura la respuesta en tres momentos: diagnóstico, reajuste y red de apoyo.","Informar claro y honesto; flexibilizar rutinas, roles y expectativas; cuidar al cuidador y apoyarse en asociaciones."),
'Oncológica':("Piensa en el impacto (miedo, imagen corporal, fatiga) y en las pautas: conocimiento, desestigmatización y afrontamiento.","Añade vida saludable, grupos de apoyo, control del dolor y hablar de imagen corporal (prótesis, pelucas)."),
'Geriátrica':("El objetivo es preservar la funcionalidad y la dignidad, no solo curar.","Paciencia, comunicación clara, protagonismo del paciente aunque venga acompañado, apoyo al cuidador y lucha contra la soledad."),
'Terminal':("Es una enfermedad avanzada, progresiva y sin respuesta al tratamiento: cuidados paliativos.","Seis principios de la OMS: muerte natural, no acelerar ni frenar, aliviar el dolor, necesidades psicológicas y espirituales, actividad máxima y apoyo a la familia en el duelo.")}
V={'Crónica':'Una persona acaba de recibir un diagnóstico de enfermedad crónica. Explica qué pautas de intervención psicosocial pondrías en marcha para atenderla.',
'Oncológica':'Explica qué pautas de intervención pondrías en marcha para atender a un paciente oncológico y describe el impacto psicológico de la enfermedad.',
'Geriátrica':'¿Qué pautas seguirías en la atención a una persona mayor (colectivo geriátrico)? Indica el objetivo y las pautas de intervención.',
'Terminal':'Atención al paciente terminal: define el colectivo y explica las pautas de intervención y los principios de los cuidados paliativos.'}
new=[]
for k,(n,(nm,key)) in zip(['Crónica','Oncológica','Geriátrica','Terminal'],zip([60,61,62,63],COL.items())):
    k=list(COL.keys())[n-60]
    new.append(dict(n=n,tipo='desarrollo',uf='UF1',nivel='alta',est=3,enun=V[k],op=[],pistas=["Estructura: qué le ocurre psicológicamente + pautas concretas.",P[k][0],P[k][1]],resp=seg[k],corr=[],
      expl='Variante de la pregunta «Elige uno de los siguientes colectivos» con el colectivo ya elegido: '+COL[k][0]+'. Lo que más puntúa: nombrar el impacto psicológico y dar pautas concretas y ordenadas.',notas=q34['notas'],donde=q34['donde'],key=COL[k][1],variante=34))
q34['elige']=[dict(k=k,t=COL[k][0][0].upper()+COL[k][0][1:],resp=seg[k]) for k in COL]
q34['enun']='Elige uno de los siguientes colectivos y explica qué pautas de intervención pondrías en marcha para atenderles adecuadamente: enfermedad crónica, oncológica, geriátrica o terminal.'
d['ex']=d['ex']+new
# ---------- relación de conceptos ----------
def cells(tb):
    return [[re.sub(r'\s*/\s*$','',re.sub(r'\s+/\s+',' · ',re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>',' ',c)).strip().rstrip('.')))) for c in re.findall(r'<t[dh]>(.*?)</t[dh]>',r,re.S)] for r in re.findall(r'<tr>(.*?)</tr>',tb,re.S)]
rel=[];rid=100
for u in d['ufs']:
    for s in u['secciones']:
        m=re.match(r'(\d+)\.',s['title']);tm=m.group(1) if m else '—'
        for tb in re.findall(r'<table>.*?</table>',s['html'],re.S):
            c=cells(tb)
            if len(c)<4: continue
            h=c[0];rows=c[1:]
            cols=[(0,1)]
            if not h[0].strip() and len(h)==3 and 'xioma' in h[1]: cols=[(1,2)]
            elif not h[0].strip(): continue
            if len(h)<2: continue
            a,b=cols[0]
            if len(h)>=3 and cols[0]==(0,1):
                if max(len(r[1]) for r in rows if len(r)>1)>150 and all(len(r)>2 and len(r[2])<=150 for r in rows): b=2
            rows=[r for r in rows if len(r)>b and 3<=len(r[b])<=150 and 2<=len(r[a])<=72]
            seen=set();rows=[r for r in rows if not (r[a] in seen or seen.add(r[a]))]
            if len(rows)<3: continue
            g=1 if len(rows)<=6 else -(-len(rows)//5)
            sz=-(-len(rows)//g)
            for j in range(g):
                ch=rows[j*sz:(j+1)*sz]
                if len(ch)<3: continue
                rid+=1;rel.append(dict(id=rid,uf=u['uf'],tk=f"{u['uf']} · Tema {tm}",titulo=f"{h[a] or 'Concepto'} → {h[b]}",pares=[[r[a],r[b]] for r in ch],donde=f"{u['uf']} · {s['title']}"))
d['rel']=rel
# ---------- forzado a test ----------
def keyof(e):
    if e.get('key'):return e['key']
    ls=[l.strip() for l in e['resp'].split('\n') if l.strip() and not l.strip().startswith('Aviso')]
    t=' '.join(ls)
    m=re.search(r'(?:Definición|Concepto|Qué es)[^:]{0,40}:\s*(.+?)(?:\.\s|$)',t)
    s=(m.group(1) if m else re.split(r'(?<=[.!?])\s',t)[0]).strip()
    if len(s)>175:
        cut=max(s.rfind(';',0,175),s.rfind(',',0,175));s=s[:cut if cut>80 else 175].rstrip(' ,;:')
        if s.count('(')>s.count(')'):s=s[:s.rfind('(')].rstrip(' ,;:')
        s+='…'
    return s[0].upper()+s[1:]
dev=[e for e in d['ex'] if e['tipo']=='desarrollo' and e['n']!=34]
def toks(s): return set(w[:6] for w in re.findall(r'[a-z]{4,}',nrm(s)))
forz={}
for e in dev:
    sim=sorted([o for o in dev if o['n']!=e['n'] and not (e.get('variante') and o.get('variante') and False)],key=lambda o:-(len(toks(e['enun'])&toks(o['enun']))+(2 if o['uf']==e['uf'] else 0)+(3 if o.get('variante') and e.get('variante') else 0)))
    ds=[];seen={keyof(e)}
    for o in sim:
        k=keyof(o)
        if k not in seen: seen.add(k);ds.append(k)
        if len(ds)==6:break
    forz[e['n']]=dict(c=keyof(e),d=ds)
d['forz']=forz
json.dump(d,open('data.json','w',encoding='utf-8'),ensure_ascii=False)
print('ex',len(d['ex']),'rel',len(rel),'forz',len(forz));print(sum(len(r['pares']) for r in rel))
for r in rel[:3]+rel[-2:]:print(r['id'],r['tk'],r['titulo'],[p[0][:20] for p in r['pares']])
print(forz[31]['c']);print(forz[60]['d'][0][:90])
