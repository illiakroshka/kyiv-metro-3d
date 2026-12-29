import json,math,re,zlib
import numpy as np
J=json.load(open('raw/bld_raw.json'));d=json.load(open('../data.json'))
T=[np.array(t).reshape(-1,3) for t in d['tr'][0]]
seg=[(a[:2],b[:2],a[2],b[2]) for t in T for a,b in zip(t[:-1],t[1:]) if max(a[0],b[0])>2380]
A=np.array([s[0] for s in seg]);B=np.array([s[1] for s in seg]);HA=np.array([s[2] for s in seg]);HB=np.array([s[3] for s in seg])
def near(p):
    D=B-A;u=np.clip(((p-A)*D).sum(1)/((D**2).sum(1)+1e-9),0,1);m=A+D*u[:,None];q=np.hypot(*(m-p).T);i=q.argmin();return q[i],HA[i]+(HB[i]-HA[i])*u[i]
def area(P):x,y=P.T;return abs((x*np.roll(y,-1)-y*np.roll(x,-1)).sum())/2
def inside(p,P):
    o=False;j=len(P)-1
    for i in range(len(P)):
        if (P[i][1]>p[1])!=(P[j][1]>p[1]) and p[0]<(P[j][0]-P[i][0])*(p[1]-P[i][1])/(P[j][1]-P[i][1])+P[i][0]:o=not o
        j=i
    return o
ST=[np.array(s[5:7]) for s in d['st'] if s[4] in 'sb']
KM=dict(yes=0,apartments=1,residential=1,dormitory=1,house=2,detached=2,retail=3,commercial=4,office=4,industrial=5,warehouse=5,garages=6,garage=6,service=6,church=7,cathedral=7,chapel=7,school=8,kindergarten=8,university=8,college=8,hospital=8,civic=8,construction=9,roof=10)
DH={0:0,1:15,2:4.5,3:6,4:12,5:9,6:3,7:11,8:9,9:24,10:4.6}
out=[];skip=0
for x in J['b']:
    P=np.array(x[6:],float).reshape(-1,2)
    if len(P)<3 or x[5] in('indoor','underground') or x[0] in('train_station','houseboat'):skip+=1;continue
    # власні споруди метро й усе, що накриває колії
    dm=min(near(p)[0] for p in np.vstack([P,(P+np.roll(P,-1,0))/2]))
    if dm<9.5 or any(inside(s,P) for s in ST):skip+=1;continue
    k=KM.get(x[0],0);a=area(P);lv=None
    try:lv=float(x[1].replace(',','.'))
    except:pass
    m=re.match(r'[\d.]+',x[2] or '')
    if k==0 and lv and lv>=5 and a>180:k=1 if lv!=7 else 4
    if k==0 and (not lv or lv<2.5) and a<70:k=6
    h=lv*(3.0 if k in(1,2) else 3.6 if k in(3,4) else 3.3)+1 if lv else float(m[0]) if m and 2<float(m[0])<150 else DH[k] or (3.6 if a<150 else 6.5 if a<700 else 8.5)
    if m and lv and float(m[0])>lv*2.4:h=float(m[0])
    sd=zlib.crc32(repr(x[6:10]).encode())%97
    out.append([k,round(h*10),sd]+[int(round(v*10)) for v in x[6:]])
# дороги: щільні точки, підйом мостів над коліями
W=dict(trunk=(11,0),primary=(11,0),secondary=(8,0),tertiary=(7,0),residential=(6,1),unclassified=(6,1),service=(4,2),pedestrian=(5,3),trunk_link=(5.5,0),primary_link=(5.5,0),secondary_link=(5.5,0))
key=lambda p:(round(p[0]),round(p[1]));H={};R=[]
def dens(P):
    o=[P[0]]
    for a,b in zip(P[:-1],P[1:]):
        n=max(1,int(math.dist(a,b)//16)+1)
        for i in range(1,n+1):o.append(a+(b-a)*i/n)
    return np.array(o)
import base
ground=base.ground
bridges=[]
for x in J['rd']:
    P=np.array(x[5:],float).reshape(-1,2)
    if x[4]=='міст Метро' or len(P)<2 or P[:,0].min()<2560 and 'Наб' not in x[4] and False:continue
    wd,c=W[x[0]]
    try:wd=max(wd,min(16,float(x[1])*3.4))
    except:pass
    Q=dens(P);br=x[2]=='yes';up=None
    if br:
        n=[near(p) for p in Q];q=min(n,key=lambda v:v[0])
        g=[ground(*p) for p in Q]
        if q[0]<12:
            under=q[1]>np.mean(g)+4.5      # метро вище — дорога проходить під ним
            up=0 if under else max(0,q[1]+7-max(g))
        else:up=5.5
        up=np.full(len(Q),up)
        for e in(0,-1):H[key(Q[e])]=max(H.get(key(Q[e]),0),up[0])
    R.append([Q,wd,c,up,x])
for r in R:
    Q,wd,c,up,x=r
    if up is None:
        s=np.r_[0,np.cumsum(np.hypot(*np.diff(Q,axis=0).T))];L=s[-1];h=np.zeros(len(Q))
        sm=lambda u:(lambda t:t*t*(3-2*t))(np.clip(u,0,1))
        for e,D in((0,s),(-1,L-s)):
            v=H.get(key(Q[e]),0)
            if v:h=np.maximum(h,v*(1-sm(D/min(110,max(L,1)))))
        r[3]=h
roads=[]
for Q,wd,c,up,x in R:
    n=[near(p)[0] for p in Q]
    if c>=2 and min(n)<6 and max(up)<3 and near(Q[int(np.argmin(n))])[1]<ground(*Q[int(np.argmin(n))])+3.5:continue   # службові проїзди через колії
    roads.append([round(wd*10),c]+[int(round(v)) for q,h in zip(Q,up) for v in (q[0]*10,q[1]*10,h*10)])
s=json.dumps(dict(b=out,r=roads),separators=(',',':'));open('../city.json','w').write(s);print(len(s),len(out),'пропущено',skip,len(roads))
