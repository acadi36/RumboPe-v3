import csv,json
C=list(csv.DictReader(open('data/carreras.csv',encoding='utf-8-sig')))
M=json.load(open('data/clases.json'))['carreras']
P=list(csv.DictReader(open('data/perfiles.csv',encoding='utf-8-sig')))
sp=lambda s:[x.strip() for x in s.split(';') if x.strip()]
VOC=set(w for c in C for w in sp(c['intereses_afines']))
SYN={'videojuegos':'programar','lógica':'resolver problemas','organización':'organizar','iniciativa':'emprender','argumentación':'debatir','redacción':'leer','empatía':'ayudar a personas','sociabilidad':'atender personas','inglés':'idiomas','comunicación visual':'diseño','curiosidad':'investigar','observación':'analizar','trabajo manual':'trabajo manual de precisión','videos':'medios','cálculo':'números'}
G={'J1':({'glitch':1,'lore':.4},['programar','resolver problemas','tecnología','crear aplicaciones']),
 'J2':({'crafter':1,'glitch':.4},['armar cosas','circuitos','instalaciones','redes','máquinas']),
 'J3':({'creator':1,'carry':.3},['diseño','dibujar','creatividad','redes sociales','contar historias']),
 'J4':({'carry':1,'lore':.4},['negocios','emprender','organizar','números']),
 'J5':({'support':1,'lore':.3},['ayudar a personas','escuchar','salud','enseñar','justicia'])}
import math
DF={}
for c in C:
    for w in sp(c['intereses_afines']): DF[w]=DF.get(w,0)+1
IDF={w:1/math.log2(1+d) for w,d in DF.items()}
CL=['glitch','crafter','creator','carry','support','lore']
NV={'AD':1,'A':.75,'B':.5,'C':.25}
def run(p):
    raw=sp(p['intereses'])+sp(p['fortalezas'])
    chips=[w for w in {SYN.get(x,x) for x in raw} if w in VOC]
    chipcls={M[c['id']]['principal'] for c in C if len(set(sp(c['intereses_afines']))&set(chips))>=2}
    juegos={}
    for j,(w,tags) in G.items():
        prim=max(w,key=w.get)
        juegos[j]=1 if set(tags)&set(chips) else (.5 if prim in chipcls else 0)
    aff={}
    for c in CL:
        sw=sum(G[j][0].get(c,0) for j in G)
        R=sum(G[j][0].get(c,0)*juegos[j] for j in G)/sw if sw else .5
        B=.5
        T=(sum(1 for w in chips if any(w in sp(k['intereses_afines']) and M[k['id']]['principal']==c for k in C))/len(chips)) if chips else 0
        aff[c]=.45*R+.15*B+.2*0+.2*T
    liked={}
    for w in chips: liked[w]=1
    for j,r in juegos.items():
        for t in G[j][1]:
            if r==1: liked[t]=max(liked.get(t,0),.5)
            elif r==.5: liked[t]=max(liked.get(t,0),.25)
    pr=p['preferencia']
    pref='tecnica' if ('técnico' in pr or 'corta' in pr) else ('uni' if pr.startswith('universidad') else 'ambas')
    pronto='trabajar pronto' in pr
    bud=float(p['presupuesto_mensual_soles'])
    sc={}
    for k in C:
        m=M[k['id']]; A=aff[m['principal']] if not m['secundaria'] else .75*aff[m['principal']]+.25*aff[m['secundaria']]
        ia=sp(k['intereses_afines']); I=sum(liked.get(w,0)*IDF[w] for w in ia)/sum(IDF[w] for w in ia)
        N=sum(NV[p['nota_'+cu]] for cu in sp(k['cursos_relacionados']))/len(sp(k['cursos_relacionados']))
        mn=float(k['pension_mensual_min_soles_ref']); Pk=1 if mn<=bud else max(.2,bud/mn)
        tec=k['tipo']=='Programa técnico'
        F=.75 if pref=='ambas' else (1 if (pref=='tecnica')==tec else .35)
        if pronto and tec: F=1
        sc[k['id']]=.4*A+.25*I+.15*N+.1*Pk+.1*F
    order=sorted(sc,key=lambda x:-sc[x]); tipo={k['id']:k['tipo']=='Programa técnico' for k in C}
    top=[]
    for x in order:
        cls=M[x]['principal']
        top.append(x)
        if len(top)==3: break
    need_t=2 if pref=='tecnica' else (0 if pref=='uni' else 1)
    while sum(tipo[x] for x in top)<need_t:
        t=[x for x in order if tipo[x] and x not in top][0]
        # replace lowest non-tecnico
        idx=max(i for i,x in enumerate(top) if not tipo[x]); top[idx]=t
    if pref=='uni':
        while sum(not tipo[x] for x in top)<2:
            u=[x for x in order if not tipo[x] and x not in top][0]; idx=max(i for i,x in enumerate(top) if tipo[x]); top[idx]=u
    return top,round(sc[top[0]],2),{c:round(v,2) for c,v in aff.items()}
GOLD={'P01':'C27 C30 C28 C01','P02':'C15 C12 C11 C34','P03':'C39 C26 C30 C19','P04':'C40 C20 C36 C24','P05':'C36 C16 C19 C38 C20','P06':'C32 C31 C33 C29 C08','P07':'C09 C02 C10 C07','P08':'C21 C22 C18 C24 C13','P09':'C17 C18 C37 C02','P10':'C22 C39 C26 C30'}
hit=tot=0
for p in P:
    top,s,a=run(p); g=GOLD[p['id']].split(); h=sum(x in g for x in top)
    if p['id']!='P10': hit+=h; tot+=3
    print(p['id'],top,h,'/3 s1=',s, sorted(a.items(),key=lambda x:-x[1])[:3])
print('acierto P01-P09',round(hit/tot*100),'%')
