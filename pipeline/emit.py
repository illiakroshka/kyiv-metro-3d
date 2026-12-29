import pickle,math,json,re,collections
import numpy as np
from scipy.interpolate import PchipInterpolator
from base import *
import ext
ST,Eg,N,ix,Y,xy,P,STREET,ENT,TR,ids=pickle.load(open('s.pkl','rb'))
def rdp(P,eps):
    if len(P)<3:return P
    a,b=P[0],P[-1];d_=b-a;L=(d_@d_)**.5
    D=np.linalg.norm(P-a,axis=1) if L<1e-6 else np.linalg.norm((P-a)-np.outer((P-a)@d_/L**2,d_),axis=1)
    i=D.argmax()
    return np.vstack([rdp(P[:i+1],eps)[:-1],rdp(P[i:],eps)]) if D[i]>eps else np.array([a,b])
tracks=[];dense=[]
for li in range(3):
    row=[]
    for k in (0,1):
        Q,_=TR[li][k];C=np.r_[0,np.cumsum(np.hypot(*np.diff(Q,axis=0).T))]
        ss=np.arange(0,C[-1],8.);X=np.interp(ss,C,Q[:,0]);Z=np.interp(ss,C,Q[:,1])
        from scipy.ndimage import gaussian_filter1d as gf
        X=gf(X,3,mode='nearest');Z=gf(Z,3,mode='nearest');A=np.c_[X,Z]
        kn=[]
        cs={}
        for s in [s for s in ST if s['l']==li and not s['br']]:
            off=(s['W']/2+1.45) if not s['side'] else 2.0
            sgn=1 if k==0 else -1
            n=np.array([-s['u'][1],s['u'][0]]);r=A-s['c'];a=r@s['u'];b=r@n
            m=np.hypot(*r.T)<330
            w=np.zeros(len(A));e=np.abs(a)-(s['L']/2+4);w[m]=np.clip(1-e[m]/150,0,1);w=w*w*(3-2*w)
            A=A+n*(((sgn*off-b)*w)[:,None])
            j=np.where(m,np.abs(a),9e9).argmin();c0=ss[j];cs[s['n']]=c0;h=s['L']/2+12
            for q in(-h,0,h):kn.append((c0+q,s['y']-1.1))
        if li==0:   # міст Метро
            for x,yy in ((2800,109.5),(3130,104.8),(3400,99.5)): kn.append((ss[np.where(np.abs(A[:,1]-400)<330,np.abs(A[:,0]-x),9e9).argmin()],yy))
        if li==2:   # Південний міст: колія над Дніпром
            for x,yy in ((3380,90.4),(3623,91.6),(3790,96.4),(3940,100.9),(4400,105.5),(4850,107.5),(5187,102.6),(5379,90.9),(5470,88.9)): kn.append((ss[np.where(np.abs(A[:,1]-5700)<260,np.abs(A[:,0]-x),9e9).argmin()],yy))
        if li==2:   # двоярусні тунелі «Мостицька» — «Варшавська»
            for f in (.13,.87): kn.append((cs['Мостицька']+(cs['Сирець']-cs['Мостицька'])*f,ST[ids['Мостицька']]['y']-1.1+(ST[ids['Сирець']]['y']-ST[ids['Мостицька']]['y'])*f))
            for f,up,lo in ((.25,156,150.5),(.5,150,143.7),(.75,150.5,144.2)): kn.append((cs['Мостицька']+(cs['Варшавська']-cs['Мостицька'])*f,up if k==0 else lo))
        kn.sort();t=np.array(kn);keep=np.r_[True,np.diff(t[:,0])>1];t=t[keep]
        y=PchipInterpolator(t[:,0],t[:,1])(np.clip(ss,t[0,0],t[-1,0]))
        F=np.c_[A[:,0],A[:,1],y]
        if li==2:
            f0=int(np.hypot(A[:,0]-ext.BR[0][0],A[:,1]-ext.BR[0][1]).argmin());dense.append((F,f0));row.append(np.vstack([rdp(F[:f0+1],.35)[:-1],rdp(F[f0:],.35)]))
        else:row.append(rdp(F,.35))
    tracks.append(row)
    print(li,[len(r) for r in row],'max ухил',[round(max(abs(np.diff(r[:,2]))/np.hypot(*np.diff(r[:,:2],axis=0).T)),3) for r in row])
# відгалуження на «Виноградар»
sv=ST[ids['Виноградар']];row=[]
for k in (0,1):
    B=np.array(ext.BR);C=np.r_[0,np.cumsum(np.hypot(*np.diff(B,axis=0).T))];ss=np.arange(0,C[-1],8.)
    A=np.c_[gf(np.interp(ss,C,B[:,0]),2,mode='nearest'),gf(np.interp(ss,C,B[:,1]),2,mode='nearest')]
    fp=dense[k][0][dense[k][1]];w=np.clip(1-ss/120,0,1)[:,None];A=A+(fp[:2]-A[0])*w
    n=np.array([-sv['u'][1],sv['u'][0]]);r=A-sv['c'];a=r@sv['u'];b=r@n;w=np.clip(1-(np.abs(a)-56)/200,0,1);w=w*w*(3-2*w)*(np.hypot(*r.T)<420)
    A=A+n*((((1 if k==0 else -1)*(sv['W']/2+1.45)-b)*w)[:,None]);c0=ss[np.abs(a).argmin()];h=64
    m=ss<c0+110;y=PchipInterpolator([0,c0-h,c0,c0+h,c0+400],[fp[2]]+[sv['y']-1.1]*4)(ss);F=np.c_[A,y][m];F[0]=fp
    F=rdp(F,.35);row.append(F[::-1] if k==0 else F)
tracks.append(row);print('відгалуження',[len(r) for r in row])
R=lambda a:[round(float(v),1) for v in a]
use=sorted(set(x for e in Eg for x in e[:2]));jx={n:i for i,n in enumerate(use)}
nodes=[R([*xy[n],Y[ix[n]]]) for n in use]
edges=[]
for e in Eg:
    dy=abs(Y[ix[e[0]]]-Y[ix[e[1]]]);ty=e[2]
    if ty=='f' and dy/max(e[7],.1)>.2 and dy>.8:ty='s'
    if ty=='s' and dy<.5:ty='f'
    edges.append([jx[e[0]],jx[e[1]],'fse'.index(ty),e[5] if ty=='e' else 0,1 if e[6] else 0])
ex=[]
for n in STREET:
    if n not in jx:continue
    t=ENT.get(n,{}).get('t',{}) if n in ENT else {}
    rf=t.get('ref') or '';ex.append([jx[n],'' if len(rf)>2 and rf.isdigit() else rf.replace(';',', ')])
sts=[[s['n'].replace("'","’"),s['l'],s['yr'],s['h'],s['k'],*R(s['c']),round(float(s['y']),1),round(float(s['u'][0]),4),round(float(s['u'][1]),4),s['L'],s['W'],s['side'],[jx[q] for q in s['ends'] if q in jx],round(s['g']),s['fu'],s['br']] for s in ST]
# поправки рельєфу в точках виходів
def grid(x,z):
    i=min(max((x-GX[0])/300,0),87.999);j=min(max((z-GZ[0])/300,0),64.999);a,b=int(i),int(j);u,v=i-a,j-b
    return (Es[b,a]*(1-u)+Es[b,a+1]*u)*(1-v)+(Es[b+1,a]*(1-u)+Es[b+1,a+1]*u)*v
from scipy.ndimage import gaussian_filter
Es=np.round(gaussian_filter(E,.55))
fix=[[round(float(xy[n][0])),round(float(xy[n][1])),round(float(Y[ix[n]]-grid(*xy[n])),1)] for n in STREET if n in ix]
fix+= [[round(q[0]),round(q[1]),round(float(q[2]-grid(q[0],q[1])),1)] for q in QP if min(math.dist(q[:2],f[:2]) for f in fix)>60]
# рівна земля біля порталів Південного мосту
for x,z,g in [(3560,5728,97.2),(3623,5738,97.2),(3690,5746,97),(3760,5753,96.6),(3830,5759,96.2),(3900,5765,95.6),(5250,5872,95.2),(5320,5877,96),(5379,5881,96.6),(5440,5886,96.8)]:
    for o in (-45,0,45): fix.append([x,z+o,round(float(g-grid(x,z+o)),1)])
# полотно на поверхні: земля підходить під рейки
r0=np.array(tracks[0][0]);C_=np.r_[0,np.cumsum(np.hypot(*np.diff(r0[:,:2],axis=0).T))]
for q in np.arange(0,C_[-1],45):
    x,z,y=[np.interp(q,C_,r0[:,i]) for i in range(3)]
    if (3330<x<4030) or (4420<x<4700) or x>5480: fix.append([round(x),round(z),round(float(y-.75-grid(x,z)),1)])
seen=set();st=[]
C={'motorway':0,'trunk':0,'primary':0,'secondary':1,'tertiary':1,'residential':2,'unclassified':2,'pedestrian':2}
for w in d['st']:
    g=np.array(w['g'],float)
    if len(g)<2 or np.hypot(*np.diff(g,axis=0).T).sum()<25:continue
    if min(np.hypot(*(s['c']-g.mean(0))) for s in ST)>650:continue
    g=rdp(g,2.);st.append([C[w['c']],w.get('n') or '',[int(round(v)) for p in g for v in p]])
nm=sorted({s[1] for s in st});
for s in st:s[1]=nm.index(s[1])
nq={q for s in ST for q in s.get('q2',[])}
pp=[v for n in P if n in jx and n not in nq for v in (jx[n],P[n])]
D=dict(wt=json.load(open('raw/water.json')),p=pp,st=sts,tr=[[[v for p in r for v in R(p)] for r in row] for row in tracks],n=[v for p in nodes for v in p],e=[v for e in edges for v in e],x=ex,gr=[int(v) for v in Es.ravel()],fx=[v for f in fix for v in f],rd=st,nm=nm)
s='{'+',\n'.join(json.dumps(k)+':'+json.dumps(v,ensure_ascii=False,separators=(',',':')) for k,v in D.items())+'}';json.loads(s);open('../data.json','w').write(s)
print(len(s),{k:len(json.dumps(v,ensure_ascii=False)) for k,v in D.items()},len(edges),len(ex))
