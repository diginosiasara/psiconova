import json,re,html
items=json.load(open('items.json'));ex=json.load(open('ex_raw.json'))
def esc(s): return html.escape(s).replace('\n','<br>')
LAB={'EN UNA FRASE':'frase','DEFINICIÓN':'def','CAE EN EXAMEN':'examen','TRUCO PARA RECORDAR':'truco','OJO':'ojo','IDEA CLAVE':'idea'}
def render_table(rows):
    if len(rows)==1 and len(rows[0])==1:
        t=rows[0][0]; lab,_,rest=t.partition('\n')
        k=LAB.get(lab.strip())
        if k: return f'<aside class="box {k}"><b>{esc(lab)}</b><p>{esc(rest)}</p></aside>'
        return f'<aside class="box idea"><p>{esc(t)}</p></aside>'
    if len(rows)==1 or (len(rows)==2 and len(rows[0])>=2 and all(len(c)<28 for c in rows[0]) and all(len(c)>0 for c in rows[0])):
        hdr=rows[0]
        if len(rows)==2:
            return '<div class="cards">'+''.join(f'<div class="card"><h4>{esc(h)}</h4><p>{esc(c)}</p></div>' for h,c in zip(hdr,rows[1]))+'</div>'
        return '<div class="cards">'+''.join(f'<div class="card"><p>{esc(c)}</p></div>' for c in hdr)+'</div>'
    h=''.join(f'<th>{esc(c)}</th>' for c in rows[0])
    b=''.join('<tr>'+''.join(f'<td>{esc(c)}</td>' for c in r)+'</tr>' for r in rows[1:])
    return f'<div class="tw"><table><thead><tr>{h}</tr></thead><tbody>{b}</tbody></table></div>'
ufs=[];cur=None;sec=None
names={}
for i in range(13,122):
    x=items[i]
    if x[0]=='p':
        s=x[1];t=x[2]
        if s=='Heading 1':
            m=re.match(r'(UF\d)\s+(.*)',t); cur={'id':m.group(1).lower(),'uf':m.group(1),'short':m.group(2).title(),'sub':'','blocks':[]};ufs.append(cur)
        elif s=='Heading 2': cur['blocks'].append(f'<h3>{esc(t)}</h3>')
        elif s=='Heading 3': cur['blocks'].append(f'<h4 class="h4">{esc(t)}</h4>')
        else: cur['sub']=t
    else: cur['blocks'].append(render_table(x[2]))
articulos=[]
for u in ufs:
    # split in secciones by h3
    parts=[];curp=None
    for b in u['blocks']:
        if b.startswith('<h3>'):
            curp={'title':re.sub('<.*?>','',b),'html':''};parts.append(curp)
        else:
            if curp is None: curp={'title':'Resumen','html':''};parts.append(curp)
            curp['html']+=b
    u['secciones']=parts;del u['blocks']
NORM={'a':'a','b':'b','c':'c','d':'d','1':'a','2':'b','3':'c','4':'d'}
def opts(txt):
    lines=txt.split('\n')[1:]; stem=[];op=[]
    for l in lines:
        m=re.match(r'^([a-dA-D1-4])[\.\)]\s*(.*)',l)
        if m: op.append([NORM[m.group(1).lower()],m.group(2)])
        else: stem.append(l)
    return '\n'.join(stem).strip(),op
exs=[]
for e in ex:
    m=re.match(r'EJERCICIO (\d+)\s+·\s+(.+?)\s+·\s+(UF\d)',e[0][0])
    n,tipo,uf=int(m.group(1)),m.group(2),m.group(3)
    nivel=e[0][1].split()[-1].lower(); stars=e[0][1].count('★')
    stem,op=opts(e[1][0])
    stem=stem.replace('Pregunta de desarrollo (sin opciones)','').strip()
    pistas=[re.sub(r'^PISTA \d\n','',p) for p in e[2]]
    resp=e[3][0].split('\n',1)[1]
    mm=re.match(r'^([a-dA-D1-4])[\.\)]',resp)
    corr=[NORM[mm.group(1).lower()]] if (op and mm) else []
    if n==2: corr=['b','c']
    expl=e[4][0].split('\n',1)[1]; notas=e[5][0].split('\n',1)[1]
    donde=e[6][0].split('\n',1)[1]
    exs.append(dict(n=n,tipo='test' if tipo=='TEST' else 'desarrollo',uf=uf,nivel=nivel,est=stars,enun=stem,op=op,pistas=pistas,resp=resp,corr=corr,expl=expl,notas=notas,donde=donde))
json.dump({'ufs':ufs,'ex':exs},open('data.json','w'),ensure_ascii=False)
print(len(ufs),[ (u['uf'],len(u['secciones'])) for u in ufs],len(exs))
print([ (e['n'],e['corr']) for e in exs if e['tipo']=='test'])
print(sum(len(s['html']) for u in ufs for s in u['secciones']))
