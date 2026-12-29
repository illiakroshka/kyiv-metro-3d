import json,math
import numpy as np
d=json.load(open('raw/osm.json'));e=json.load(open('raw/elev.json'))
for q in e["Q"]:
    if 2300<q[0]<2500 and 600<q[1]<720:q[2]=98
import ext;ext.apply(d);e['Q']=e['Q']+ext.QX
GX=np.arange(-13200,13201,300);GZ=np.arange(-9600,9901,300)
E=np.array(e['E'],float).reshape(len(GZ),len(GX));QP=np.array(e['Q'],float)
def ground(x,z):
    i=min(max((x-GX[0])/300,0),len(GX)-1.001);j=min(max((z-GZ[0])/300,0),len(GZ)-1.001)
    a,b=int(i),int(j);u,v=i-a,j-b
    g=(E[b,a]*(1-u)+E[b,a+1]*u)*(1-v)+(E[b+1,a]*(1-u)+E[b+1,a+1]*u)*v
    w=np.exp(-((QP[:,0]-x)**2+(QP[:,1]-z)**2)/(2*70**2))
    s=w.sum()
    return float((g*.15+(w*QP[:,2]).sum())/(.15+s)) if s>1e-6 else float(g)
ORDER=[(149920,'stops149920'),(3598362,'stops3598362'),(153243,'stops153243')]
def obb(P):
    P=np.array(P);c=(P.max(0)+P.min(0))/2
    best=None
    for a in np.arange(0,math.pi,math.pi/720):
        u=np.array([math.cos(a),math.sin(a)]);v=np.array([-u[1],u[0]])
        A=P@u;B=P@v;L,W=np.ptp(A),np.ptp(B)
        if best is None or L*W<best[0]: best=(L*W,a,L,W,u*(A.max()+A.min())/2+v*(B.max()+B.min())/2)
    _,a,L,W,c=best
    if W>L: a+=math.pi/2;L,W=W,L
    return dict(c=[float(c[0]),float(c[1])],a=float(a),L=float(L),W=float(W))
