from base import *
import glob,re,collections,heapq
f='raw/exits.json'
raw=open(f).read();r=json.loads(raw);t=r[0]['text'] if isinstance(r,list) else r
s=json.JSONDecoder(strict=False).raw_decode(t)[0];X=json.loads(s) if isinstance(s,str) else s
META='''Академмістечко|2003|11|c
Житомирська|2003|10|v
Святошин|1971|12|c
Нивки|1971|12.5|c
Берестейська|1971|11|c
Шулявська|1963|92|p
Політехнічний інститут|1963|55|p
Вокзальна|1960|42|p
Університет|1960|87|p
Театральна|1987|70|p
Хрещатик|1960|60|p
Арсенальна|1960|105.5|l
Дніпро|1960|-8|b
Гідропарк|1965|0|s
Лівобережна|1965|-6|b
Дарниця|1965|0|s
Чернігівська|1968|0|s
Лісова|1968|0|s
Героїв Дніпра|1982|5|c
Мінська|1982|8|v
Оболонь|1980|6.5|c
Почайна|1980|6|c
Тараса Шевченка|1980|7|c
Контрактова площа|1976|8|c
Поштова площа|1976|10|c
Майдан Незалежності|1976|60|d
Площа Українських Героїв|1981|72|p
Олімпійська|1981|37|p
Палац «Україна»|1984|32|p
Либідська|1984|22|p
Деміївська|2010|12|c
Голосіївська|2010|12|c
Васильківська|2010|8|v
Виставковий центр|2011|8|v
Іподром|2012|12|c
Теремки|2013|12|v
Варшавська|0|14|c
Мостицька|0|12|v
Виноградар|0|12|v
Сирець|2004|60|p
Дорогожичі|2000|76|p
Лук'янівська|1996|69|p
Золоті ворота|1989|96.5|d
Палац спорту|1989|72|p
Кловська|1989|40|p
Печерська|1997|89|p
Звіринецька|1991|66|p
Видубичі|1991|8|c
Славутич|1992|7|c
Осокорки|1992|9|v
Позняки|1994|12|c
Харківська|1994|8|v
Вирлиця|2006|8|c
Бориспільська|2005|8|v
Червоний Хутір|2008|8|c'''
META={a:(int(y),float(h),k) for a,y,h,k in (l.split('|') for l in META.split('\n'))}
def chain(ws):
    out=[];seg=[]
    for i,w in enumerate(ws):
        g=[tuple(p) for p in w['g']]
        if not out:
            n=[tuple(p) for p in ws[i+1]['g']]
            if g[-1] not in (n[0],n[-1]): g=g[::-1]
            out=g[:]
        else:
            if g[0]!=out[-1]: g=g[::-1]
            out+=g[1:]
        seg+=[w['t']]*(len(g)-1)
    return np.array(out),seg
def cum(P): return np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))]
def proj(P,C,q):
    a,b=P[:-1],P[1:];d_=b-a;l=(d_**2).sum(1)+1e-9;u=np.clip(((q-a)*d_).sum(1)/l,0,1);m=a+d_*u[:,None];D=np.hypot(*(m-q).T);i=D.argmin()
    return C[i]+u[i]*np.sqrt(l[i]),m[i],D[i],d_[i]/np.sqrt(l[i])
TR={}
for li,(a,b) in enumerate([(149920,3601213),(3602959,3598362),(153243,3603197)]):
    TR[li]=[chain(d['tracks'][str(a)]),chain(d['tracks'][str(b)])]
import ext
_b=np.array(ext.BR);TR[3]=[(_b[::-1],[]),(_b,[])]
PL=[dict(obb([q[1:] for q in p['g']]),t=p['t']) for p in d['pl'] if len(p['g'])>3]
WID=dict(c=10,v=12,p=16,d=16,l=19.7,b=6,s=9.5)
ST=[];ids={}
for li,k in enumerate(['stops149920','stops3602959','stops153243','stopsBR']):
    for n,x,z in d[k]:
        yr,h,ty=META[n];q=np.array([x,z]);res=[proj(P,cum(P),q) for P,_ in TR[li]]
        # центр: середина між коліями навпроти центра платформи
        o=min(PL,key=lambda o:math.dist(o['c'],q))
        c0=np.array(o['c']) if math.dist(o['c'],q)<90 and n not in('Оболонь',) else q
        if n=='Арсенальна': c0=q
        res=[proj(P,cum(P),c0) for P,_ in TR[li]]
        c=(res[0][1]+res[1][1])/2;u=res[0][3]
        # напрям усереднено по обох коліях на базі 80 м
        def at(i,s_):
            P=TR[li][i][0];C=cum(P);return np.array([np.interp(s_,C,P[:,0]),np.interp(s_,C,P[:,1])])
        v=at(0,res[0][0]+40)-at(0,res[0][0]-40);w=at(1,res[1][0]-40)-at(1,res[1][0]+40)
        u=v/np.hypot(*v)+w/np.hypot(*w);u/=np.hypot(*u)
        sp=abs(np.dot(res[0][1]-res[1][1],[-u[1],u[0]]))
        W=WID[ty]; L=102 if li else 100
        if n in('Гідропарк','Дарниця','Лісова','Лівобережна','Чернігівська'):L=122
        side=1 if n in('Дніпро','Червоний Хутір','Варшавська','Вирлиця') else 0
        if n=='Хрещатик':W=19.7
        if yr==0:L=104;W=11 if ty=='v' else 14.9
        ids[n]=len(ST);ST.append(dict(br=int(li==3),fu={'Варшавська':1,'Мостицька':1,'Виноградар':2}.get(n,0),n=n,l=min(li,2),yr=yr,h=h,k=ty,c=c,u=u,W=W,L=L,sp=sp,side=side,sd=[res[0][0],res[1][0]]))
print([(s['n'],round(s['sp'],1)) for s in ST])
# ---------- підземний граф
W={}
for w in d['ug']: W[w['id']]=dict(t=w['t'],g=w['g'])
for w in X['ways']:
    t=w['t']
    if len(w['g'])<2 or w['g'][0][0]==w['g'][-1][0]: continue
    lay=float(re.split('[;,]',t.get('layer') or '0')[0] or 0)
    if t.get('highway') in('steps','footway','corridor') and t.get('tunnel')!='building_passage' and (lay<0 or t.get('tunnel')=='yes' or t.get('indoor') in('yes','corridor') or t.get('conveying') or t.get('covered')=='yes'): W[w['id']]=dict(t=t,g=w['g'],)
xy={}
for w in W.values():
    for a in w['g']: xy[a[0]]=np.array(a[1:])
ENT={e['id']:dict(p=np.array(e['p']),t=e['t']) for e in d['ent']+[e for e in X['ent'] if e['t'].get('railway')=='subway_entrance']}
for i,e in ENT.items(): xy.setdefault(i,e['p'])
adj=collections.defaultdict(list)
for i,w in W.items():
    for a,b in zip(w['g'],w['g'][1:]): adj[a[0]].append((b[0],i));adj[b[0]].append((a[0],i))
def loc(s,p): q=p-s['c'];return q@s['u'],q@np.array([-s['u'][1],s['u'][0]])
def lay(w):
    try:return float(re.split('[;,]',w['t'].get('layer') or '0')[0])
    except: return 0
comp={}
def flood(st):
    seen=set(st);q=list(st)
    while q:
        for b,_ in adj[q.pop()]:
            if b not in seen: seen.add(b);q.append(b)
    return seen
used=set();syn=[];plat={}
for si,s in enumerate(ST):
    near=[i for i,p in xy.items() if i in adj and math.dist(p,s['c'])<330]
    ins=[]
    for i in near:
        a,b=loc(s,xy[i])
        if abs(a)<s['L']/2+6 and abs(b)<2.6:
            ws=[W[j] for _,j in adj[i]]
            if any(w['t']['highway']!='steps' for w in ws) or s['k'] in 'pdl': ins.append(i)
    if s['k'] in 'cv':   # перехід над платформою не є платформою
        ml=min([lay(W[j]) for i in ins for _,j in adj[i]] or [0]);ins=[i for i in ins if min(lay(W[j]) for _,j in adj[i])<=min(ml,-2)]
    cs=[];left=set(near)
    while left:
        c=flood([next(iter(left))]);left-=c;cs.append(c)
    ok=[c for c in cs if c&set(ins) and (c&set(ENT) or any(math.dist(xy[i],ENT[e]['p'])<14 for i in c for e in ENT if math.dist(ENT[e]['p'],s['c'])<450))]
    s['how']='osm' if ok else 'syn'
    keep=set().union(*[c for c in cs if c&set(ins)]) if ins else set()
    for i in ins: plat[i]=si
    if not ok and s['k'] not in 'bs':
        E=[c for c in cs if c&set(ENT) and not c&set(ins)]
        dn=0
        for sg in(-1,1):
            pe=s['c']+s['u']*sg*(s['L']/2-2);best=None
            for c in E:
                for i in c:
                    a,b=loc(s,xy[i]);dd=math.dist(xy[i],pe)
                    if dd<(75 if s['k'] in'cv' else 150) and sg*a>0 and (best is None or dd<best[0]): best=(dd,i,c)
            if best:
                syn.append((si,sg,best[1]));keep|=best[2];dn+=1
        s['how']+=str(dn)
    s['keep']=keep
    for c in cs:
        if c&set(ENT) and any(math.dist(xy[i],s['c'])<150 for i in c): keep|=c
    used|=keep
print('ways',len(W),'used nodes',len(used));print([(s['n'],s['how']) for s in ST if s['how']!='osm'])
import pickle;pickle.dump((ST,W,xy,ENT,adj,used,syn,plat,TR,ids),open('g.pkl','wb'))
