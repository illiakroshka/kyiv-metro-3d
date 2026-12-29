import pickle,math,json,collections,re
import numpy as np
from scipy.sparse import lil_matrix
from scipy.sparse.linalg import lsqr
from base import ground
import base
ST,W,xy,ENT,adj0,used,syn,plat,TR,ids=pickle.load(open('g.pkl','rb'))
def lay(t):
    try:return float(re.split('[;,]',t.get('layer') or '0')[0])
    except:return 0
xy=dict(xy)
# «Хрещатик»: верх західного ескалатора — ближче до вестибюля
for w in W.values():
    if w['t'].get('conveying'):
        for p in (w['g'][0],w['g'][-1]):
            if math.dist(p[1:],(-89.7,1.8))<4: xy[p[0]]=np.array([-128.,3.])
# мережа: ребра (a,b,тип,знак,підйом,шир,закр)
near=lambda p,r=230:any(math.dist(p,s['c'])<r for s in ST)
E=[];deg=collections.Counter()
def loc(s,p): q=p-s['c'];return q@s['u'],q@np.array([-s['u'][1],s['u'][0]])
G=collections.defaultdict(set)
for i,w in W.items():
    for a,b in zip(w['g'],w['g'][1:]):G[a[0]].add(b[0]);G[b[0]].add(a[0])
def flood(st):
    seen=set(st);q=list(st)
    while q:
        for b in G[q.pop()]:
            if b not in seen:seen.add(b);q.append(b)
    return seen
# компоненти, що стосуються метро: містять вихід, лежать біля торця або всередині платформи
ok=set();done=set()
for i in list(G):
    if i in done:continue
    c=flood([i]);done|=c;hit=False
    for s in ST:
        for n in c:
            if math.dist(xy[n],s['c'])<260:
                a,b=loc(s,xy[n])
                if n in ENT or (abs(b)<30 and abs(a)<s['L']/2+40) : hit=True;break
        if hit:break
    if not hit and any(w['t'].get('lanes') in('3','4') and w['t'].get('conveying') and w['g'][0][0] in c for w in W.values()):hit=True
    if hit:ok|={n for n in c if near(xy[n],330)}
for i,w in W.items():
    t=w['t'];ty='e' if t.get('conveying') else 's' if t['highway']=='steps' else 'f'
    if lay(t)>=0 and not t.get('conveying') and t.get('tunnel')!='yes' and not any(p[0] in ENT for p in w['g']): continue
    if ty=='e' and not t.get('lanes') and not any(math.dist(xy[q[0]],e['p'])<30 for e in ENT.values() for q in (w['g'][0],w['g'][-1])): continue
    if not all(p[0] in ok for p in w['g']):continue
    L=sum(math.dist(xy[a[0]],xy[b[0]]) for a,b in zip(w['g'],w['g'][1:]))
    sg={'up':1,'down':-1}.get(t.get('incline'),0)
    try:rise=float(t['step_count'])*.155
    except:rise=min(.5*L,99)
    for a,b in zip(w['g'],w['g'][1:]):
        l=math.dist(xy[a[0]],xy[b[0]])
        if l<.05:continue
        E.append([a[0],b[0],ty,sg,rise*l/max(L,.1),int(re.sub(r'\D.*','',t.get('lanes') or '2') or 2),bool(ty=='f' and t.get('access') in('no','private') and L<40 and all(4<xy[p[0]][0]<40 and 5<xy[p[0]][1]<18 for p in w['g'])),l,lay(t)])
cut=np.array([[-392,775],[-403,758]])
E=[e for e in E if not (min(math.dist(xy[e[0]],cut[0])+math.dist(xy[e[1]],cut[1]),math.dist(xy[e[1]],cut[0])+math.dist(xy[e[0]],cut[1]))<4)]
for e in E:
    if e[2]=='e' and min(math.dist(xy[e[0]],(-390,778)),math.dist(xy[e[1]],(-390,778)))<3 and e[7]>50 and e[7]<60: e[3]=1 if math.dist(xy[e[0]],(-390,778))<3 else -1
nid=[10**13]
def new(p): nid[0]+=1;xy[nid[0]]=np.array(p,float);return nid[0]
def link(a,b,ty): E.append([a,b,ty,0,0,3,False,math.dist(xy[a],xy[b]),-1])
P={};X2=[] # вузол->станція
use=set(x for e in E for x in e[:2])
stub=0
for si,s in enumerate(ST):
    s['ends']=[];hall=[i for i in use if i not in P and abs(loc(s,xy[i])[0])<s['L']/2+5 and abs(loc(s,xy[i])[1])<3]
    if s['k'] in 'cvsb': 
        # вузол перетину переходу, що йде впоперек, лишається над платформою
        hall=[i for i in hall if any(e[8]<=-2 and i in e[:2] for e in E)]
    for i in hall:P[i]=si
    for sg in(-1,1):
        nv=np.array([-s['u'][1],s['u'][0]])*(5.45 if s['side'] and s['k']=='c' else 0);pe=s['c']+s['u']*sg*s['L']/2+nv;q=new(pe);P[q]=si;s['ends'].append(q)
        inn=[i for i in hall if loc(s,xy[i])[0]*sg>s['L']/2-26]
        if inn: link(q,min(inn,key=lambda i:math.dist(xy[i],pe)),'f');continue
        c=[(math.dist(xy[i],pe),i) for i in use if i not in P and math.dist(xy[i],pe)<(48 if s['k'] in'cvsb' else 62) and (loc(s,xy[i])[0]*sg>s['L']/2-22 or (s['k'] in'cvb' and abs(loc(s,xy[i])[1])<6 and loc(s,xy[i])[0]*sg>10))]
        # для глибоких — лише низ ескалатора/проходів
        if s['k'] in 'pdl': c=[x for x in c if any((e[2]=='e' and e[5]>=3 or e[8]<=-2) and x[1] in e[:2] for e in E)]
        if c:
            i=min(c)[1];link(q,i,'s' if s['k'] in'cvsb' else 'f')
            if s['side'] and s['k']=='c':X2.append((si,pe-2*nv,i,sg))
            continue
        en=[(k,v) for k,v in ENT.items() if math.dist(v['p'],pe)<85 and loc(s,v['p'])[0]*sg>s['L']/2-30 and k not in use]
        if en and s['k'] in'cvsb':
            h=new(pe+s['u']*sg*(9 if s['k'] in'cv' else 4));link(q,h,'s')
            if s['side'] and s['k']=='c':X2.append((si,pe-2*nv,h,sg))
            for k,v in en:
                xy[k]=v['p'];D=math.dist(v['p'],xy[h])
                if D>14:
                    m=new(v['p']+(xy[h]-v['p'])*10/D);link(h,m,'f');link(m,k,'s')
                else: link(h,k,'s')
                use.add(k)
    if s['k'] in 'pdl' and not hall:
        pass
# розриви між маршами ескалаторів і сходами до сусідньої платформи
def degs(): return collections.Counter(x for e in E for x in e[:2])
OVER=set()
dg=degs();esc=[e for e in E if e[2]=='e']
for e in esc:
    for i in e[:2]:
        if dg[i]==1 and i not in P:
            c=[(math.dist(xy[i],xy[j]),j) for f in esc if f is not e for j in f[:2] if j not in e[:2]]
            if c and min(c)[0]<26: link(i,min(c)[1],'f');dg=degs()
par={}
def fnd(x):
    while par.setdefault(x,x)!=x:x=par[x]
    return x
for e in E:par[fnd(e[0])]=fnd(e[1])
for si,s in enumerate(ST):
    if s['k'] not in 'pd':continue
    root={fnd(q) for q in s['ends']}
    for i in list(dg):
        if i in P or dg[i]!=1:continue
        a,b=loc(s,xy[i])
        if abs(a)<s['L']/2 and 4<abs(b)<s['W']/2+9 and fnd(i) not in root and any(i in e[:2] and e[8]<=-2 for e in E):
            q=new(s['c']+s['u']*a);P[q]=si;link(i,q,'s');OVER.add((i,si))
            m=min((j for j in P if P[j]==si and j!=q),key=lambda j:math.dist(xy[j],xy[q]));link(q,m,'f')
            print('стик',s['n'],xy[i].round())
# обірвані кінці -> найближчий вихід
deg=collections.Counter(x for e in E for x in e[:2])
adjE=collections.defaultdict(list)
for k,e in enumerate(E):adjE[e[0]].append(k);adjE[e[1]].append(k)
free=[k for k in ENT if k not in deg]
STREET={k for k in ENT if k in deg}
for i in [i for i in deg if deg[i]==1 and i not in ENT and i not in P]:
    ek=E[adjE[i][0]]
    c=[(math.dist(ENT[k]['p'],xy[i]),k) for k in ENT if math.dist(ENT[k]['p'],xy[i])<(70 if ek[2]=='e' else 26)]
    if c:
        D,k=min(c);xy[k]=ENT[k]['p'];link(i,k,'f' if ek[2]!='f' else 's');STREET.add(k)
    elif ek[2] in'se' and near(xy[i],400) and lay({'layer':str(ek[8])})>-2: STREET.add(i)   # сходи на вулицю без позначки виходу
# виходи, до яких не доведено прохід
used2=set(x for e in E for x in e[:2]);up0=[i for i in used2 if i not in P and not any(i==o[0] for o in OVER)]
bot={min(e[:2],key=lambda q:min(math.dist(xy[q],s['c']) for s in ST)) for e in E if e[2]=='e' and e[7]>25}
tr={x for e in E if e[8]<=-2 for x in e[:2]}
for k,v in ENT.items():
    if k in used2:continue
    c=[(math.dist(xy[i],v['p']),i) for i in up0 if i not in bot and i not in tr]
    if c and min(c)[0]<32:
        xy[k]=v['p'];link(min(c)[1],k,'s' if min(c)[0]>3 else 'f');STREET.add(k)
        if v['t'].get('ref'):pass
dd=degs()
par={}
for e in E:par[fnd(e[0])]=fnd(e[1])
for s in ST:
    if s['k'] not in 'pdl':continue
    root={fnd(q) for q in s['ends']}
    comp=[i for i in dd if fnd(i) in root]
    if any(i in STREET for i in comp):continue
    c=[(math.dist(xy[i],v['p']),i,k) for i in comp if i not in P and i not in bot and i not in tr for k,v in ENT.items()]
    if c and min(c)[0]<130:
        D,i,k=min(c);xy[k]=ENT[k]['p'];link(i,k,'s' if D<40 else 'f');STREET.add(k);print('вихід',s['n'],round(D))
    else:print('БЕЗ ВИХОДУ',s['n'],c and min(c)[0])
for si,p2,h,sg in X2:
    s=ST[si];q2=new(p2);h2=new(p2+s['u']*sg*9);P[q2]=si;s.setdefault('q2',[]).append(q2);link(q2,h2,'s');link(h2,h,'f')
N=sorted(set(x for e in E for x in e[:2]));ix={n:i for i,n in enumerate(N)}
# верхня зона: досяжна від вулиці без глибоких ескалаторів
up=set();q=[n for n in STREET if n in ix];up|=set(q)
A=collections.defaultdict(list)
for e in E:A[e[0]].append((e[1],e));A[e[1]].append((e[0],e))
while q:
    for b,e in A[q.pop()]:
        if b in up or b in P or (e[2]=='e' and e[7]>25):continue
        up.add(b);q.append(b)
deep=[s for s in ST if s['k'] in'pdl']
def gst(s):
    c=[ground(*xy[k]) for k in STREET if math.dist(xy[k],s['c'])<250]
    return float(np.median(c)) if c else ground(*s['c'])
for s in ST:
    g=gst(s);s['g']=g;h=s['h']
    if s['k'] in'cv':h=max(h,7.8)
    s['y0']=g-h
SP={'Хрещатик':110,'Майдан Незалежності':84.5,'Дніпро':105.5,'Лівобережна':107}
for n,y in SP.items():ST[ids[n]]['y0']=y
nS=len(ST);sgn={}
for it in range(3):
    R=[];B=[]
    def row(c,b,sig):
        R.append([(k,v/sig) for k,v in c]);B.append(b/sig)
    for i,s in enumerate(ST):row([(len(N)+i,1)],s['y0'],.35 if s['k'] in'cvbs' else 1.2 if s['n'] in SP else 3)
    for n in N:
        if n in P:row([(ix[n],1),(len(N)+P[n],-1)],0,.02 if ST[P[n]]['k'] in 'pdl' or n in ST[P[n]]['ends'] else .5)
        elif n in STREET:row([(ix[n],1)],ground(*xy[n]),.8 if not any(math.dist(xy[n],s['c'])<200 for s in deep) else 3)
        elif n in up:
            s=min(ST,key=lambda s:math.dist(s['c'],xy[n]));d=min(4.6,max(3.9,s['h']-3.6)) if s['k'] in'cv' else 4.6
            row([(ix[n],1)],ground(*xy[n])-d,3 if s['k'] in'cvsb' else 6)
    for k,(a,b,ty,sg,rise,ln,no,l,la) in enumerate(E):
        if ty=='f':row([(ix[b],1),(ix[a],-1)],0,.12+.022*l)
        else:
            z=sg or sgn.get(k,0)
            row([(ix[b],1),(ix[a],-1)],z*rise if rise or not z else z*.4*l,(.1 if ty=='e' else .22)*l+.25 if z else .5*l+.3)
    for i,si in OVER: row([(ix[i],1),(len(N)+si,-1)],5.5,.6)
    for i in N:
        if i not in P and i in tr:
            s=ST[ids['Площа Українських Героїв']];a,b=loc(s,xy[i])
            if abs(a)<50 and 5<abs(b)<18:row([(ix[i],1),(len(N)+ids[s['n']],-1)],5.5,.8)
    M=lil_matrix((len(R),len(N)+nS))
    for i,r in enumerate(R):
        for c,v in r:M[i,c]+=v
    Y=lsqr(M.tocsr(),np.array(B),x0=np.full(len(N)+nS,130.),atol=1e-10,btol=1e-10,iter_lim=20000)[0]
    for k,e in enumerate(E):
        if not e[3] and e[2]!='f':
            dy=Y[ix[e[1]]]-Y[ix[e[0]]];sgn[k]=(dy>0)*2-1 if abs(dy)>.4 else 0
for i,s in enumerate(ST):
    s['y']=float(Y[len(N)+i]);print(f"{s['n']:24s}{s['k']} земля {s['g']:.0f} платф {s['y']:.1f} глиб {s['g']-s['y']:.1f} (довід {s['h']}) кінці {[len([1 for b,e in A[q]]) for q in s['ends']]}")
bad=[(e[2],round(e[7]),round(Y[ix[e[1]]]-Y[ix[e[0]]],1),min(ST,key=lambda s:math.dist(s['c'],xy[e[0]]))['n']) for e in E if e[7]>2 and abs(Y[ix[e[1]]]-Y[ix[e[0]]])/e[7]>{'f':.16,'s':.95,'e':.75}[e[2]]]
print(len(E),'BAD',len(bad),bad)
pickle.dump((ST,E,N,ix,Y,xy,P,STREET,ENT,TR,ids),open('s.pkl','wb'))
