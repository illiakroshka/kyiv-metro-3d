# Забудова навколо підземних станцій: один файл city/<номер станції>.json на станцію
import json,math,re,zlib,os,sys
import numpy as np
from base import ground
J=json.load(open('raw/zones_raw.json'));old=json.load(open('raw/bld_raw.json'));d=json.load(open('../data.json'))
OUT='../city/';os.makedirs(OUT,exist_ok=True)
ST=[s for s in d['st']];SK=set();ZI=[i for i in range(len(ST)) if i not in SK]
SP=np.array([ST[i][5:7] for i in ZI],float)
A=[];B=[];HA=[];HB=[]
for row in d['tr']:
    for t in row:
        t=np.array(t).reshape(-1,3)
        for a,b in zip(t[:-1],t[1:]):
            if a[1]>ground(a[0],a[2])-3.5 or b[1]>ground(b[0],b[2])-3.5:A.append((a[0],a[2]));B.append((b[0],b[2]));HA.append(a[1]);HB.append(b[1])
A,B,HA,HB=map(np.array,(A,B,HA,HB))
def near(p):
    D=B-A;u=np.clip(((p-A)*D).sum(1)/((D**2).sum(1)+1e-9),0,1);m=A+D*u[:,None];q=np.hypot(*(m-p).T);i=q.argmin();return q[i],HA[i]+(HB[i]-HA[i])*u[i]
def area(P):x,y=P.T;return abs((x*np.roll(y,-1)-y*np.roll(x,-1)).sum())/2
def inside(p,P):
    o=False;j=len(P)-1
    for i in range(len(P)):
        if (P[i][1]>p[1])!=(P[j][1]>p[1]) and p[0]<(P[j][0]-P[i][0])*(p[1]-P[i][1])/(P[j][1]-P[i][1])+P[i][0]:o=not o
        j=i
    return o
def sd2(p,P):
    a=P;b=np.roll(P,-1,0);D=b-a;u=np.clip(((p-a)*D).sum(1)/((D**2).sum(1)+1e-9),0,1);return np.hypot(*(a+D*u[:,None]-p).T).min()
def simp(P,e=.35):   # прибрати точки на прямій
    P=[tuple(p) for p in P];ch=True
    while ch and len(P)>4:
        ch=False
        for i in range(len(P)):
            a,b,c=P[i-1],P[i],P[(i+1)%len(P)];L=math.dist(a,c)
            if L<1e-6 or abs((c[0]-a[0])*(b[1]-a[1])-(c[1]-a[1])*(b[0]-a[0]))/L<e:P.pop(i);ch=True;break
    return np.array(P)
n=np.array(d['n']).reshape(-1,3);EX=np.array([[n[i][0],n[i][2]] for i,_ in d['x']])
KM=dict(yes=0,apartments=1,residential=1,dormitory=1,house=2,detached=2,terrace=2,semidetached_house=2,retail=3,commercial=4,office=4,hotel=4,government=4,supermarket=3,kiosk=3,industrial=5,warehouse=5,hangar=5,garages=6,garage=6,service=6,shed=6,greenhouse=6,church=7,cathedral=7,chapel=7,monastery=8,school=8,kindergarten=8,university=8,college=8,hospital=8,civic=8,public=8,theatre=8,museum=8,train_station=8,construction=9,roof=10,carport=10)
DH={0:0,1:15,2:4.5,3:6,4:12,5:9,6:3,7:11,8:9,9:24,10:4.6}
oc=np.array([np.array(b[6:],float).reshape(-1,2).mean(0) for b in old['b']]);ork={(r[0],r[5],r[6]) for r in old['rd']}
Z={i:dict(b=[],r=[],t=[]) for i in ZI};sk=[0]*5;known=0
def zone(c):
    q=np.hypot(*(SP-c).T);k=q.argmin();return ZI[k],np.abs(SP[k]-c).max(),q[k]
for hd,outer,inner in J['b']:
    for ri,o in enumerate(outer):
        P=np.array(o,float)
        if len(P)<3 or hd[3] in('indoor','underground') or hd[0] in('houseboat','proposed','demolished') or (hd[4].startswith('-')):sk[0]+=1;continue
        c=P.mean(0);i,m,_=zone(c)
        if m>650:sk[1]+=1;continue
        if len(oc) and np.hypot(*(oc-c).T).min()<3:sk[2]+=1;continue
        a=area(P)
        if a<9 or m>420 and (a<60 or hd[0] in('garage','garages','shed','service','greenhouse','kiosk','roof')):sk[3]+=1;continue
        M=np.vstack([P,(P+np.roll(P,-1,0))/2])
        if np.hypot(*(np.clip(c,A.min(0),A.max(0))-c))<400 and min(near(p)[0] for p in M)<8.5 or any(inside(q,P) for q in A[np.hypot(*(A-c).T)<200]):sk[4]+=1;continue
        k=KM.get(hd[0],0);lv=None
        try:lv=float(hd[1].replace(',','.').split(';')[0])
        except:pass
        mm=re.match(r'[\d.]+',hd[2] or '');known+=bool(lv or mm)
        if k==0 and lv and lv>=5 and a>180:k=1 if (lv!=7) else 4
        if k==0 and (not lv or lv<2.5) and a<70:k=6
        hc=math.hypot(*(c-(-300,0)))<2300
        dh=DH[k] or (3.6 if a<150 else 6.5 if a<700 else 9)
        if hc and not lv and a>220 and k in(0,1,4):dh=16
        h=lv*(3.6 if hc and lv<8 else 3.0 if k in(1,2) else 3.6 if k in(3,4) else 3.3)+1 if lv else float(mm[0]) if mm and 2<float(mm[0])<180 else dh
        if mm and lv and lv*2.4<float(mm[0])<180:h=float(mm[0])
        P=simp(P);seed=zlib.crc32(repr([round(v,1) for v in P.ravel()[:4]]).encode())%97
        e=[q for q in EX if inside(q,P) or sd2(q,P)<4.5]          # вихід веде в цей будинок: під час прогулянки він зникає
        fl=lambda P:[int(round(v*10)) for v in np.asarray(P).ravel()]
        Z[i]['b'].append([k+(100 if e else 0),round(h*10),seed]+fl(P))
        for H in inner:
            H=np.array(H,float)
            if len(H)>2 and inside(H[0],P) and area(H)>25:Z[i]['b'].append([-1]+fl(simp(H)))
W=dict(trunk=(11,0),primary=(11,0),secondary=(8,0),tertiary=(7,0),residential=(6,1),unclassified=(6,1),living_street=(5,1),service=(4,2),pedestrian=(5,3),trunk_link=(5.5,0),primary_link=(5.5,0),secondary_link=(5.5,0),tertiary_link=(5.5,0))
mz=lambda P:min(zone(p)[1] for p in P)
key=lambda p:(round(p[0]),round(p[1]));H={};R=[]
def dens(P):
    o=[P[0]]
    for a,b in zip(P[:-1],P[1:]):
        k=max(1,int(math.dist(a,b)//22)+1)
        for i in range(1,k+1):o.append(a+(b-a)*i/k)
    return np.array(o)
for x in J['rd']:
    P=np.array(x[5],float).reshape(-1,2)
    if len(P)<2 or x[4]=='міст Метро' or x[4]=='Південний міст' or (x[0],round(P[0][0],1),round(P[0][1],1)) in ork:continue
    if x[0] in('service','pedestrian') and mz(P)>420:continue
    wd,c=W[x[0]]
    try:wd=max(wd,min(17,float(x[1])*3.4))
    except:pass
    Q=dens(P);br=x[2]=='yes';up=None
    if br:
        g=[ground(*p) for p in Q];nn=min((near(p) for p in Q),key=lambda v:v[0]);v=5.5
        if nn[0]<12:v=0 if nn[1]>np.mean(g)+4.5 else max(0,nn[1]+7-max(g))
        up=np.full(len(Q),v)
        for e in(0,-1):H[key(Q[e])]=max(H.get(key(Q[e]),0),v)
    R.append([Q,wd,c,up])
for r in R:
    Q,wd,c,up=r
    if up is None:
        s=np.r_[0,np.cumsum(np.hypot(*np.diff(Q,axis=0).T))];L=s[-1];h=np.zeros(len(Q))
        for e,D in((0,s),(-1,L-s)):
            v=H.get(key(Q[e]),0)
            if v:t=np.clip(D/min(110,max(L,1)),0,1);h=np.maximum(h,v*(1-t*t*(3-2*t)))
        r[3]=h
for Q,wd,c,up in R:
    if max(up)<3:
        q=min((near(p) for p in Q),key=lambda v:v[0])
        if q[0]<6 and c>=2:continue
    # нарізати на відрізки за найближчою станцією
    run=[];cur=None
    def put():
        if cur is not None and len(run)>1:Z[cur]['r'].append([round(wd*10),c]+[int(round(v)) for p,h in run for v in(p[0]*10,p[1]*10,h*10)])
    for p,h in zip(Q,up):
        i,m,_=zone(p);i=i if m<640 else None
        if i!=cur:
            if cur is not None:run.append((p,h))
            put();run=[] if i is None else ([run[-1]] if cur is not None and run else [])
            if i is not None and not run:run=[(p,h)]
            cur=i;continue
        if i is not None:run.append((p,h))
    put()
for q in np.array(J['t'],float).reshape(-1,2):
    i,m,_=zone(q)
    if m<640:Z[i]['t']+=[int(q[0]),int(q[1])]
tot=0;big=[]
for i,z in Z.items():
    s=json.dumps(z,separators=(',',':'));open(f'{OUT}{i}.json','w').write(s);tot+=len(s);big.append((len(s),ST[i][0],len(z['b']),len(z['r']),len(z['t'])//2,sum(1 for b in z['b'] if b[0]>=100)))
print('разом',tot,'будинків',sum(b[2] for b in big),'відомо поверхів',known,'пропущено',sk);print(sorted(big)[::-1][:6],sorted(big)[:6],sum(b[5] for b in big))
