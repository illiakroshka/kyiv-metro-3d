// Метро Києва в 3D. Координати в метрах: x — схід, z — південь, y — висота над рівнем моря мінус BASE.
(async()=>{
const sm=(a,b,x)=>{const u=Math.min(1,Math.max(0,(x-a)/(b-a)));return u*u*(3-2*u)};
const $=i=>document.getElementById(i),T=THREE,V=(x,y,z)=>new T.Vector3(x,y,z),BASE=90;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const LC=[0xc4161c,0x164a9c,0x0b6b41],LN=['Червона лінія','Синя лінія','Зелена лінія'],LF=['Святошинсько-Броварська','Оболонсько-Теремківська','Сирецько-Печерська'];
const KIND={p:'пілонна, глибокого закладення',d:'колонна, глибокого закладення',c:'колонна, мілкого закладення',v:'односклепінна, мілкого закладення',l:'пілонна з коротким середнім залом',s:'наземна',b:'на естакаді'};
let D;const cityP=fetch('city.json').then(r=>r.json()).catch(()=>null);
try{const r=await fetch('data.json'),rd=r.body.getReader(),ch=[];let n=0;for(;;){const{done,value}=await rd.read();if(done)break;ch.push(value);n+=value.length;$('bar').style.width=Math.min(96,n/1900)+'%'}
 D=JSON.parse(await new Blob(ch).text())}catch(e){$('wait').firstElementChild.textContent='Не вдалося завантажити дані мережі. Оновіть сторінку.';return}

// ---------- дані
const S=D.st.map((a,i)=>{const [n,l,yr,h,k,x,z,y,ux,uz,L,W,side,ends,g,fu,br]=a;const o={fu,br,i,n,l,yr,h,k,x,z,y:y-BASE,ux,uz,L,W,side,ends,g:g-BASE,P:[]};
 o.at=(s,t=0,h=0)=>V(x+ux*s-uz*t,o.y+h,z+uz*s+ux*t);return o});
const N=[];for(let i=0;i<D.n.length;i+=3)N.push(V(D.n[i],D.n[i+2]-BASE,D.n[i+1]));
const E=[];for(let i=0;i<D.e.length;i+=5)E.push({a:D.e[i],b:D.e[i+1],k:D.e[i+2],ln:D.e[i+3],no:D.e[i+4]});
const X=new Map(D.x),own=new Map();for(let i=0;i<D.p.length;i+=2){own.set(D.p[i],D.p[i+1]);S[D.p[i+1]].P.push(D.p[i])}
const A=N.map(()=>[]);E.forEach((e,i)=>{e.L=N[e.a].distanceTo(N[e.b]);A[e.a].push(i);A[e.b].push(i)});
for(const s of S){s.P.sort((a,b)=>(N[a].x-N[b].x)*s.ux+(N[a].z-N[b].z)*s.uz);for(let i=1;i<s.P.length;i++){const a=s.P[i-1],b=s.P[i];E.push({a,b,k:0,ln:0,no:0,L:N[a].distanceTo(N[b])+.01,v:1});A[a].push(E.length-1);A[b].push(E.length-1)}
 s.mid=s.P.reduce((m,p)=>m<0||N[p].distanceTo(s.at(0))<N[m].distanceTo(s.at(0))?p:m,-1)}
const LS=l=>S.filter(s=>s.l===l&&!s.br),VY=S.find(s=>s.br),MO=S.find(s=>s.n==='Мостицька');
// мілкі станції: проходи з платформи не можуть перетинати колії чи вертатися над залою, тож спершу піднімаються за торець
for(const s of S){if(!/[cv]/.test(s.k)||s.side)continue;const H=s.L/2,loc=n=>{const p=N[n];return[(p.x-s.x)*s.ux+(p.z-s.z)*s.uz,-(p.x-s.x)*s.uz+(p.z-s.z)*s.ux,p.y-s.y]},made={};
 for(const q of s.P){const a=loc(q);if(Math.abs(a[0])>H&&Math.abs(a[0])<H+5){const p=s.at(Math.sign(a[0])*H,a[1],a[2]);N[q].copy(p);a[0]=Math.sign(a[0])*H}
  if(Math.abs(a[0])<25)continue;const e=Math.sign(a[0]);for(const i of[...A[q]]){const d=E[i],o=d.a===q?d.b:d.a;if(d.v||d.k===2||own.get(o)===s.i||X.has(o))continue;const c=loc(o),u=Math.min(1,(s.W/2+2.9)/Math.max(.1,Math.abs(c[1])))
   ,side=Math.abs(c[1])>s.W/2+.5&&a[2]+(c[2]-a[2])*u<9&&Math.abs(a[0]+(c[0]-a[0])*u)<H+1,back=(c[0]-a[0])*e<-6&&c[2]>3&&Math.abs(a[0])>H-4;if(!side&&!back)continue;
   if(c[2]<5.2)N[o].y=s.y+5.2;d.v=1;d.no=1;const add=(m,n,k)=>{E.push({a:m,b:n,k,ln:0,no:0,L:N[m].distanceTo(N[n])});A[m].push(E.length-1);A[n].push(E.length-1)};
   if(!made[e]){const t=Math.max(-1,Math.min(1,a[1]));N.push(s.at(e*(H-.3),t,0),s.at(e*(H+9),t,5.2));A.push([],[]);made[e]=[N.length-2,N.length-1];own.set(N.length-2,s.i);s.P.push(N.length-2);add(N.length-2,N.length-1,1)}
   const [,b]=made[e];add(b,o,Math.abs(N[o].y-N[b].y)/Math.hypot(N[o].x-N[b].x,N[o].z-N[b].z)>.2?1:0)}}
 if(made[1]||made[-1]){s.P.sort((a,b)=>(N[a].x-N[b].x)*s.ux+(N[a].z-N[b].z)*s.uz);for(const e in made){const n=made[e][0],m=s.P.filter(p=>p!==n).reduce((a,b)=>N[a].distanceTo(N[n])<N[b].distanceTo(N[n])?a:b);E.push({a:m,b:n,k:0,ln:0,no:0,L:N[m].distanceTo(N[n])+.01,v:1});A[m].push(E.length-1);A[n].push(E.length-1)}}}
const pair=(a,b)=>[S.find(s=>s.n===a),S.find(s=>s.n===b)];
const HUB=[pair('Хрещатик','Майдан Незалежності'),pair('Театральна','Золоті ворота'),pair('Площа Українських Героїв','Палац спорту')];
for(const [a,b] of HUB){a.hub=b;b.hub=a}
// перехід: усе, що досяжне від маршруту, не заходячи на платформи
const TRF=new Set();
function path(from,to,pen,ban){const d=new Map([[from,0]]),pr=new Map(),q=[[0,from]];
 while(q.length){let m=0;for(let i=1;i<q.length;i++)if(q[i][0]<q[m][0])m=i;const [c,n]=q.splice(m,1)[0];if(c>d.get(n))continue;if(to(n))return trace(n);
  for(const i of A[n]){const e=E[i];if(e.no||ban&&ban(e))continue;const o=e.a===n?e.b:e.a,w=c+e.L*(e.k===1?1.4:1)*(pen&&pen.has(i)?8:1);if(!(d.get(o)<=w)){d.set(o,w);pr.set(o,[n,i]);q.push([w,o])}}}
 return null;
 function trace(n){const p=[n],es=[];while(pr.has(n)){const [m,i]=pr.get(n);es.push(i);p.push(m);n=m}return{n:p.reverse(),e:es.reverse()}}}
for(const [a,b] of HUB){a.trf=[];if(a.mid<0||b.mid<0)continue;const noX=e=>X.has(e.a)||X.has(e.b);const p=path(a.mid,n=>n===b.mid,null,noX);if(!p)continue;const alts=[p],pen=new Set(p.e),q=path(a.mid,n=>n===b.mid,pen,noX);
 if(q){const same=q.e.filter(i=>pen.has(i)&&!E[i].v&&!(own.has(E[i].a)&&own.has(E[i].b))).reduce((s,i)=>s+E[i].L,0),len=q.e.reduce((s,i)=>s+E[i].L,0);if(same<len*.25&&len>220)alts.push(q)}
 a.trf=alts;b.trf=alts.map(t=>({n:[...t.n].reverse(),e:[...t.e].reverse()}));
 const st=[];alts.forEach(t=>t.n.forEach(n=>own.has(n)||st.push(n)));const seen=new Set(st);while(st.length){const n=st.pop();for(const i of A[n]){const e=E[i],o=e.a===n?e.b:e.a;TRF.add(i);if(!own.has(o)&&!seen.has(o)){seen.add(o);st.push(o)}}}}

// ---------- рельєф
const gx=i=>-13200+300*i,gz=j=>-9600+300*j,GW=89,GH=66;
const grid=(x,z)=>{const i=Math.min(Math.max((x+13200)/300,0),GW-1.001),j=Math.min(Math.max((z+9600)/300,0),GH-1.001),a=i|0,b=j|0,u=i-a,v=j-b,g=D.gr;return(g[b*GW+a]*(1-u)+g[b*GW+a+1]*u)*(1-v)+(g[(b+1)*GW+a]*(1-u)+g[(b+1)*GW+a+1]*u)*v-BASE};
;const FX=new Map();for(let i=0;i<D.fx.length;i+=3){const k=Math.floor(D.fx[i]/300)+','+Math.floor(D.fx[i+1]/300);FX.has(k)||FX.set(k,[]);FX.get(k).push(D.fx[i],D.fx[i+1],D.fx[i+2])}
function ground(x,z){let s=0,w=0;const a=Math.floor(x/300),b=Math.floor(z/300);for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const f=FX.get((a+i)+','+(b+j));if(f)for(let q=0;q<f.length;q+=3){const e=(f[q]-x)**2+(f[q+1]-z)**2;if(e<90000){const k=Math.exp(-e/7200);w+=k;s+=k*f[q+2]}}}return grid(x,z)+s/(.12+w)}

// ---------- сцена
const scene=new T.Scene(),world=new T.Group();scene.add(world);
const cam=new T.PerspectiveCamera(34,1,1,60000),ren=new T.WebGLRenderer({antialias:true,alpha:true});
ren.setPixelRatio(Math.min(devicePixelRatio,2));$('scene').insertBefore(ren.domElement,$('labels'));
const lin=c=>new T.Color(c).convertSRGBToLinear();
ren.outputEncoding=T.sRGBEncoding;ren.toneMapping=T.ACESFilmicToneMapping;ren.toneMappingExposure=1.12;ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;ren.shadowMap.autoUpdate=false;
const hemi=new T.HemisphereLight(lin(0xeaf4ff),lin(0x9a8f7c),.8),sun=new T.DirectionalLight(lin(0xfff1da),1);scene.add(hemi,sun,sun.target);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0006;sun.shadow.normalBias=.35;Object.assign(sun.shadow.camera,{left:-230,right:230,top:230,bottom:-230,near:50,far:1100});
// віддзеркалення неба
{const e=new T.Scene(),g=new T.SphereGeometry(50,24,16),c=[],q=new T.Color(),a=lin(0x6fa3cf),b=lin(0xe9f1f4),d=lin(0x8c8676),p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i)/50;y>0?q.copy(b).lerp(a,Math.sqrt(y)):q.copy(b).lerp(d,Math.min(1,-y*5));c.push(q.r,q.g,q.b)}g.setAttribute('color',new T.Float32BufferAttribute(c,3));e.add(new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.BackSide})));const l=new T.Mesh(new T.SphereGeometry(5,12,8),new T.MeshBasicMaterial({color:new T.Color(9,8.4,7)}));l.position.set(-22,30,20);e.add(l);const pm=new T.PMREMGenerator(ren);scene.environment=pm.fromScene(e,.02).texture;pm.dispose()}
const fog=scene.fog=new T.Fog(0xcddbe2,1e5,2e5);
const ctl=new T.OrbitControls(cam,ren.domElement);ctl.enableDamping=true;ctl.dampingFactor=.12;ctl.minDistance=20;ctl.maxDistance=75000;ctl.maxPolarAngle=Math.PI*.56;ctl.screenSpacePanning=false;
const mats={};
const mat=(c,o=1,ro=.72,me=0)=>mats[c+'_'+o]||(mats[c+'_'+o]=new T.MeshStandardMaterial({color:lin(c),roughness:ro,metalness:me,side:T.DoubleSide,transparent:o<1,opacity:o,depthWrite:o===1}));
const glow=c=>mats['g'+c]||(mats['g'+c]=new T.MeshBasicMaterial({color:lin(c),side:T.DoubleSide}));
const CR=0xe9edf0,DK=0x23272c,EX=0x8f9499,TF=0xc9a86a;

// Збирач геометрії: одна сітка на матеріал
class Bld{constructor(){this.b=new Map()}
 k(m){let o=this.b.get(m);if(!o)this.b.set(m,o={p:[],i:[]});return o}
 sweep(path,prof,m){const o=this.k(m),n=prof.length,base=o.p.length/3,dir=[];
  for(let i=1;i<path.length;i++){let dx=path[i].x-path[i-1].x,dz=path[i].z-path[i-1].z,l=Math.hypot(dx,dz)||1;dir.push([dx/l,dz/l])}
  path.forEach((p,i)=>{const a=dir[Math.max(i-1,0)],b=dir[Math.min(i,dir.length-1)];let dx=a[0]+b[0],dz=a[1]+b[1],l=Math.hypot(dx,dz)||1;dx/=l;dz/=l;const k=1/Math.max(.5,dx*b[0]+dz*b[1]);
   for(const [u,v] of prof)o.p.push(p.x-dz*u*k,p.y+v,p.z+dx*u*k)});
  for(let i=0;i<path.length-1;i++)for(let j=0;j<n-1;j++){const q=base+i*n+j;o.i.push(q,q+1,q+n,q+1,q+n+1,q+n)}}
 box(c,sx,sy,sz,dx,dz,m){const o=this.k(m),b=o.p.length/3,F=[[0,1,3,2],[4,6,7,5],[0,4,5,1],[2,3,7,6],[0,2,6,4],[1,5,7,3]],q=[];
  for(const u of[-1,1])for(const v of[-1,1])for(const w of[-1,1])q.push([c.x+dx*w*sz/2-dz*u*sx/2,c.y+v*sy/2,c.z+dz*w*sz/2+dx*u*sx/2]);
  F.forEach((f,i)=>{f.forEach(j=>o.p.push(...q[j]));const t=b+i*4;o.i.push(t,t+1,t+2,t,t+2,t+3)})}
 disc(c,r,m){const o=this.k(m),b=o.p.length/3;o.p.push(c.x,c.y,c.z);for(let i=0;i<14;i++){const a=i/14*Math.PI*2;o.p.push(c.x+r*Math.cos(a),c.y,c.z+r*Math.sin(a))}for(let i=0;i<14;i++)o.i.push(b,b+1+i,b+1+(i+1)%14)}
 done(g,sh){for(const [m,o] of this.b){const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(o.p,3));q.setIndex(o.i);q.computeVertexNormals();const s=new T.Mesh(q,m);if(sh){s.castShadow=!m.transparent;s.receiveShadow=true}if(m.userData.ro)s.renderOrder=m.userData.ro;g.add(s)}return g}}
const arc=(r,cu=0,cv=0,a=-25,b=205,ry=r,n=14)=>Array.from({length:n+1},(_,i)=>{const w=(a+(b-a)*i/n)*Math.PI/180;return[cu+r*Math.cos(w),cv+ry*Math.sin(w)]});
const slab=(w,cu=0,h=.5)=>[[cu-w/2,-h],[cu-w/2,0],[cu+w/2,0],[cu+w/2,-h]];

// Поверхня міста
const land=new T.MeshStandardMaterial({color:0xffffff,roughness:.95,vertexColors:true,side:T.DoubleSide,transparent:true,depthWrite:false});
const CUT=Array.from({length:24},()=>new T.Vector4(1e6,1e6,1e6,1e6)),CW=new Float32Array(24);let cutN=0;
const cutSeg=(a,b,w)=>{if(cutN<24){CUT[cutN].set(a.x,a.z,b.x,b.z);CW[cutN++]=w}};
const XV={uVa:{value:Array.from({length:16},()=>new T.Vector4())},uVb:{value:Array.from({length:16},()=>new T.Vector4())},uVr:{value:Array.from({length:16},()=>new T.Vector2())},uVn:{value:0}};KMH.init(T);
// отвір у землі й дорогах там, де сходи виходять на вулицю
const holeM=q=>{Object.assign(q.uniforms,XV);q.vertexShader='varying vec3 vWv;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvWv=(modelMatrix*vec4(position,1.)).xyz;');q.fragmentShader='varying vec3 vWv;'+KMH.WV+'\n'+q.fragmentShader.replace('#include <clipping_planes_fragment>','if(inV(vWv))discard;')};
land.onBeforeCompile=q=>{holeM(q);q.uniforms.uC={value:CUT};q.uniforms.uW={value:CW};q.vertexShader='varying vec3 vW;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvW=position;');q.fragmentShader=`varying vec3 vW;uniform vec4 uC[24];uniform float uW[24];
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
`+q.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
if(gl_FragCoord.w>.00025)for(int i=0;i<24;i++){vec2 a=uC[i].xy,b=uC[i].zw-a,p=vW.xz-a;float h=clamp(dot(p,b)/max(dot(b,b),.01),0.,1.);if(uW[i]>0.&&h>0.&&h<1.&&length(p-b*h)<uW[i])discard;}
float dz=gl_FragCoord.z/gl_FragCoord.w,nr=1.-smoothstep(300.,2600.,dz);float nn=vn(vW.xz*.9)*.35+vn(vW.xz*.21)*.4+vn(vW.xz*.045)*.45;diffuseColor.rgb*=mix(vec3(1.),vec3(.50,.52,.46)*(.72+nn*.62),nr);`)};
new T.TextureLoader().load('land.jpg',t=>{t.encoding=T.sRGBEncoding;t.anisotropy=8;land.map=t;land.needsUpdate=true;cityP.then(c=>{if(c){city=KMC.build({T,V,D:c,meshY,lin,TR,along,glow,holeM});world.add(city.G);ren.shadowMap.needsUpdate=true}plant(t.image)})});
const landMesh=(()=>{const nx=200,nz=148,g=new T.PlaneGeometry(26400,19500,nx,nz);g.rotateX(-Math.PI/2);g.translate(0,0,150);const p=g.attributes.position,c=new Float32Array(p.count*4);for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);p.setY(i,ground(x,z));const e=Math.min(13200-Math.abs(x),9750-Math.abs(z-150)),a=Math.min(1,Math.max(0,e/2600));c[i*4]=c[i*4+1]=c[i*4+2]=1;c[i*4+3]=a*a*(3-2*a)}
 g.setAttribute('color',new T.BufferAttribute(c,4));g.computeVertexNormals();const m=new T.Mesh(g,land);m.renderOrder=-2;m.receiveShadow=true;world.add(m);return m})();
const meshY=(x,z)=>{const p=landMesh.geometry.attributes.position,u=Math.min(199.99,Math.max(0,(x+13200)/132)),v=Math.min(147.99,Math.max(0,(z+9600)/(19500/148))),a=u|0,b=v|0,f=u-a,g=v-b,h=(i,j)=>p.getY(j*201+i);return f+g<1?h(a,b)+(h(a+1,b)-h(a,b))*f+(h(a,b+1)-h(a,b))*g:h(a+1,b+1)+(h(a,b+1)-h(a+1,b+1))*(1-f)+(h(a+1,b)-h(a+1,b+1))*(1-g)};
const wm=new T.MeshStandardMaterial({color:lin(0x2f6687),roughness:.16,metalness:.1,side:T.DoubleSide,transparent:true,depthWrite:false});
{for(const pg of D.wt){const pt=a=>{const o=[];for(let i=0;i<a.length;i+=2)o.push(new T.Vector2(a[i],-a[i+1]));return o},sh=new T.Shape(pt(pg[0]));sh.holes=pg.slice(1).map(h=>new T.Path(pt(h)));const g=new T.ShapeGeometry(sh);g.rotateX(-Math.PI/2);g.translate(0,2.2,0);const m=new T.Mesh(g,wm);m.receiveShadow=true;m.renderOrder=-1.5;world.add(m)}}

// Лінії: труба, що товщає здалеку
const uR={value:3},uK={value:1},uN={value:0};
const tube=c=>{const m=new T.MeshLambertMaterial({color:lin(c),emissive:lin(c),emissiveIntensity:.55,transparent:true,opacity:1,side:T.DoubleSide});m.onBeforeCompile=s=>{s.uniforms.uR=uR;s.uniforms.uK=uK;s.uniforms.uN=uN;s.vertexShader='uniform float uR;uniform float uK;uniform float uN;attribute float aO;attribute float aF;varying float vF;\n'+s.vertexShader.replace('#include <begin_vertex>','float rr=uR*(1.-aO*uN);vF=aF;vec3 transformed=position+normal*vec3(rr,rr/uK,rr);');s.fragmentShader='uniform float uR;uniform float uN;varying float vF;\n'+s.fragmentShader.replace('#include <clipping_planes_fragment>','if(uN<.5&&vF>0.&&mod(vF,uR*11.)<uR*4.)discard;')};return m};
const tubeM=LC.map(tube),rtM=LC.map(tube),deck=new T.Group();world.add(deck);
const onPB=q=>q.x>3925&&q.x<5200&&q.z>5700&&q.z<5900;
const onMB=q=>q.x>2489&&q.x<3122&&q.z>340&&q.z<660;
const mkT=(a,l,kk)=>{const p=[];for(let i=0;i<a.length;i+=3)p.push(V(a[i],a[i+2]-BASE,a[i+1]));
 const pos=[],nor=[],idx=[],op=[],fu=[],M=8,dd=[0];for(let i=1;i<p.length;i++)dd.push(dd[i-1]+p[i].distanceTo(p[i-1]));const sy=S.find(s=>s.n==='Сирець'),nb=(()=>{let b=1e18,j=0;p.forEach((q,i)=>{const e=(q.x-sy.x)**2+(q.z-sy.z)**2;if(e<b){b=e;j=i}});return dd[j]})(),ff=i=>l!==2?0:kk>1?(kk===2?dd[p.length-1]-dd[i]:dd[i])+1:Math.max(0,(kk?dd[i]-nb:nb-dd[i])-90);p.forEach((q,i)=>{const o=q.y>ground(q.x,q.z)-1.5||l===2&&q.x>3560&&q.x<5440&&q.z>5600||l===0&&q.x>2325&&q.x<3000?1:0;const d=p[Math.min(i+1,p.length-1)].clone().sub(p[Math.max(i-1,0)]).setY(0).normalize();for(let j=0;j<M;j++){const w=j/M*Math.PI*2;pos.push(q.x,q.y+1.6,q.z);nor.push(-d.z*Math.cos(w),Math.sin(w),d.x*Math.cos(w));op.push(o);fu.push(ff(i));if(i)idx.push((i-1)*M+j,(i-1)*M+(j+1)%M,i*M+j,(i-1)*M+(j+1)%M,i*M+(j+1)%M,i*M+j)}});
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setAttribute('aO',new T.Float32BufferAttribute(op,1));g.setAttribute('aF',new T.Float32BufferAttribute(fu,1));g.setIndex(idx);const m=new T.Mesh(g,tubeM[l]||rtM[l-5]);m.renderOrder=1;m.frustumCulled=false;world.add(m);
 const d=[0];for(let i=1;i<p.length;i++)d.push(d[i-1]+p[i].distanceTo(p[i-1]));return{p,d,L:d[d.length-1],m}};
const TR=D.tr.slice(0,3).map((row,l)=>row.map((a,k)=>mkT(a,l,k))),BR=D.tr[3].map((a,k)=>mkT(a,2,k+2));
// маршрут поїзда через розвилку: «Виноградар» — «Червоний Хутір»
const joinT=p=>{const d=[0];for(let i=1;i<p.length;i++)d.push(d[i-1]+p[i].distanceTo(p[i-1]));return{p,d,L:d[d.length-1]}},nearI=(r,q)=>{let b=1e18,j=0;r.p.forEach((a,i)=>{const e=a.distanceToSquared(q);if(e<b){b=e;j=i}});return j};
const TV=[joinT([...BR[0].p,...TR[2][0].p.slice(nearI(TR[2][0],BR[0].p[BR[0].p.length-1])+1)]),joinT([...TR[2][1].p.slice(0,nearI(TR[2][1],BR[1].p[0])),...BR[1].p])];
{const b=new Bld();for(const row of [...TR,BR])for(const r of row){b.sweep(r.p,slab(2.9,0,.35),mat(0x5f5a52));for(const u of[-.78,.78])b.sweep(r.p,[[u-.05,.03],[u-.05,.17],[u+.05,.17],[u+.05,.03]],mat(0xb9bec4,1,.3,.8));
  {let seg=[];const put=()=>{if(seg.length>1){b.sweep(seg,[[-2.4,-.36],[-2.4,-1.5],[2.4,-1.5],[2.4,-.36],[-2.4,-.36]],mat(0xbdb8ac));for(const u of[-2.3,2.3])b.sweep(seg,[[u-.08,-.4],[u-.08,.7],[u+.08,.7],[u+.08,-.4]],mat(0xa9a59a))}seg=[]};for(let s=0;s<r.L;s+=15){const q=along(r,s,V(0,0,0));if(q.y>ground(q.x,q.z)+2.6&&!(row===TR[2]&&onPB(q))&&!(row===TR[0]&&onMB(q)))seg.push(q);else put()}put()}
  for(let s=0;s<r.L;s+=30){const q=along(r,s,V(0,0,0)),g=ground(q.x,q.z);if(q.y>g+3.5&&!(row===TR[2]&&onPB(q))&&!(row===TR[0]&&onMB(q)))b.box(V(q.x,(q.y+g)/2-.4,q.z),1.7,q.y-g,1.7,1,0,mat(0xb4afa3))}}b.done(deck,true)}
function along(r,s,o){s=Math.min(Math.max(s,0),r.L);let a=0,b=r.d.length-1;while(b-a>1){const m=(a+b)>>1;r.d[m]<=s?a=m:b=m}return o.copy(r.p[a]).lerp(r.p[b],(s-r.d[a])/((r.d[b]-r.d[a])||1))}

// Двоярусний монолітний тунель «Мостицька» — «Варшавська»: спільна коробка, перекриття між ярусами
{const u=TR[2][0],w=TR[2][1],o=V(0,0,0),e=V(0,0,0),b=new Bld(),con=mat(0xb9b4a8),rib=mat(0xa49f93),gl=mat(0xcfd6d8,.1),lamp=glow(0xffe9c0);let seg=[],n=0;
 const put=()=>{if(seg.length>2){const U=seg.map(q=>q[0]),D=seg.map(q=>V(q[0].x,q[1],q[0].z));b.sweep(D,slab(6.4,0,.7).map(([a,c])=>[a,c-.36]),con);b.sweep(U,slab(6.4,0,.6).map(([a,c])=>[a,c-.36]),con);b.sweep(U,[[-3.2,5.1],[3.2,5.1]],gl);
   for(const g of[-1,1])b.sweep(U,[[g*3.2,-.4],[g*3.2,5.1]],gl);for(const g of[-1,1])for(let i=1;i<seg.length;i++){const a=[seg[i-1],seg[i]],k=b.k(gl),m=k.p.length/3;for(const q of a){const h=seg[Math.min(seg.length-1,seg.indexOf(q)+1)][0],h0=seg[Math.max(0,seg.indexOf(q)-1)][0],dx=h.x-h0.x,dz=h.z-h0.z,l=Math.hypot(dx,dz)||1;for(const y of[q[1]-.4,q[0].y-.9])k.p.push(q[0].x-dz/l*3.2*g,y,q[0].z+dx/l*3.2*g)}k.i.push(m,m+1,m+2,m+1,m+3,m+2)}
   for(let i=1;i<seg.length-1;i+=2){const a=seg[i-1][0],c=seg[i+1][0],q=seg[i][0],y=seg[i][1],l=Math.hypot(c.x-a.x,c.z-a.z),dx=(c.x-a.x)/l,dz=(c.z-a.z)/l;for(const g of[-1,1])b.box(V(q.x-dz*3.2*g,(y+q.y+4.7)/2,q.z+dx*3.2*g),.35,q.y+5.4-y,.45,dx,dz,rib);b.box(V(q.x,q.y+5.1,q.z),6.75,.35,.45,dx,dz,rib);for(const h of[q.y-1.05,q.y+4.8])b.box(V(q.x,h,q.z),.3,.12,1.6,dx,dz,lamp)}}seg=[]};
 for(let s=0;s<u.L&&n<900;s+=5){along(u,s,o);if(o.z>-4300)break;n++;let bd=1e9,y=0;for(let i=1;i<w.p.length;i++){const a=w.p[i-1],c=w.p[i],dx=c.x-a.x,dz=c.z-a.z,t=Math.min(1,Math.max(0,((o.x-a.x)*dx+(o.z-a.z)*dz)/(dx*dx+dz*dz||1))),d=Math.hypot(a.x+dx*t-o.x,a.z+dz*t-o.z);if(d<bd){bd=d;y=a.y+(c.y-a.y)*t}}if(bd<2.2&&o.y-y>5.4)seg.push([o.clone(),y]);else put()}put();b.done(deck)}

// Південний міст: вантовий, пілон 135 м, прольоти 50,5 + 7×79 + 58,7 + 60 + 63 | 271 + 90 + 80,5 м
const WL=92-BASE,PB=new T.Group();world.add(PB);let pbCars=null;
{const r=TR[2][0],o=V(0,0,0),a=V(0,0,0),c=V(0,0,0);let sP=0,b0=1e9;for(let s=0;s<r.L;s+=1){along(r,s,o);const e=Math.hypot(o.x-4716,o.z-5832);if(e<b0){b0=e;sP=s}}
 // вісь мосту — між двома коліями; d — відстань від пілона, u — вбік, h — над рейками
 const ax=d=>{along(r,sP+d-6,a);along(r,sP+d+6,c);const dx=c.x-a.x,dz=c.z-a.z,l=Math.hypot(dx,dz);along(r,sP+d,o);return{x:o.x+dz/l*2.45,y:o.y,z:o.z-dx/l*2.45,dx:dx/l,dz:dz/l}};
 const at=(d,u,h)=>{const q=ax(d);return V(q.x-q.dz*u,q.y+h,q.z+q.dx*u)};
 const W0=-785,E0=441.5,b=new Bld(),con=mat(0xc9c4b8),steel=mat(0x8d9aa3),road=mat(0x5b5a5c),white=mat(0xf4f1e8),pyl=mat(0xe4e0d5),wall=mat(0xaaa69b);
 const line=(f,t,st=14)=>{const p=[];for(let d=f;d<t;d+=st)p.push(at(d,0,0));p.push(at(t,0,0));return p};
 const girder=[[-20.7,-.35],[-20.7,-1.3],[-11,-3.3],[11,-3.3],[20.7,-1.3],[20.7,-.35],[-20.7,-.35]];
 b.sweep(line(W0,-1),girder,con);b.sweep(line(-1,272),girder,steel);b.sweep(line(272,E0),girder,con);
 const all=line(W0,E0);for(const g of[-1,1]){b.sweep(all,[[g*7.4,-.28],[g*19.4,-.28]],road);for(const u of[7.7,19.1])b.sweep(all,[[g*u-.09,-.24],[g*u+.09,-.24]],white);
  for(const [u,h] of[[4.9,1.1],[7.1,.7],[20.2,1]])b.sweep(all,[[g*u-.16,-.35],[g*u-.16,h],[g*u+.16,h],[g*u+.16,-.35]],wall);
  for(let d=W0+4;d<E0-4;d+=9)for(const u of[11.5,15.3]){const q=ax(d);b.box(at(d,g*u,-.24),.16,.03,3.4,q.dx,q.dz,white)}
  for(let d=W0+20;d<E0;d+=42){const q=ax(d);b.box(at(d,g*20.2,5.5),.2,10,.2,q.dx,q.dz,wall);b.box(at(d,g*18.9,10.5),2.8,.16,.3,q.dx,q.dz,wall)}}
 // опори
 let d=0;const piers=[];for(const w of[63,60,58.7,79,79,79,79,79,79,79])piers.push(d-=w);piers.push(271,361);
 for(const e of piers){const q=ax(e),top=q.y-3.3,h=top-WL+2;for(const u of[-8,8])b.box(at(e,u,0).setY(top-h/2),7,h,3.6,q.dx,q.dz,con);b.box(at(e,0,0).setY(top-1),27,2,4,q.dx,q.dz,con);b.box(at(e,0,0).setY(WL+.3),28,2.6,8,q.dx,q.dz,wall)}
 for(const e of[W0,E0]){const q=ax(e),g=Math.min(ground(q.x,q.z),q.y-5);b.box(at(e,0,0).setY((q.y-3.3+g-2)/2),40,q.y-3.3-g+2,6,q.dx,q.dz,con)}
 // пілон: дві стійки обабіч метро
 {const q=ax(0),top=WL+135;for(const u of[-7.2,7.2]){const lo=at(0,u,0),n=9;for(let i=0;i<n;i++){const y0=WL-2+(top-WL+2)*i/n,y1=WL-2+(top-WL+2)*(i+1)/n,k=1;lo.y=(y0+y1)/2;b.box(lo,3.3*k,y1-y0+.05,6.2*k,q.dx,q.dz,pyl)}}
  for(const [y,h] of[[top-3,4],[q.y+27,3.4],[q.y-5.2,3.6]])b.box(at(0,0,0).setY(y),14.4,h,4.2,q.dx,q.dz,pyl);b.box(at(0,0,0).setY(WL+1),34,5,17,q.dx,q.dz,wall)}
 b.done(PB,true);
 // ванти
 const cab=[];for(let i=0;i<15;i++){const h=WL+62+i*4.7;for(const g of[-1,1]){const t=at(0,g*7.2,0).setY(h);cab.push([t,at(24+i*16.6,g*20.4,-.3)],[t,at(-20-i*11.4,g*20.4,-.3)])}}
 const cy=new T.CylinderGeometry(.13,.13,1,5);cy.rotateX(Math.PI/2);const im=new T.InstancedMesh(cy,mat(0xf2efe6),cab.length),dm=new T.Object3D();cab.forEach(([t,e],i)=>{dm.position.copy(t).add(e).multiplyScalar(.5);dm.scale.set(1,1,t.distanceTo(e));dm.lookAt(e);dm.updateMatrix();im.setMatrixAt(i,dm.matrix)});im.frustumCulled=false;im.castShadow=true;PB.add(im);
 // автомобілі
 const n=54,cm=new T.InstancedMesh(new T.BoxGeometry(1.8,1.45,4.4),new T.MeshLambertMaterial({color:lin(0xffffff)}),n),cl=new T.Color();for(let i=0;i<n;i++)cm.setColorAt(i,cl.setHex([0xf5f3ee,0x33363b,0x9aa0a6,0xa52a24,0x2d5b8f,0xd9b23a][i%6]).convertSRGBToLinear());cm.frustumCulled=false;cm.castShadow=true;PB.add(cm);
 pbCars=t=>{for(let i=0;i<n;i++){const g=i%2?1:-1,L=E0-W0-10,ln=i%3,v=15+ln*2.5,s=((i*L/n*1.7+t*v)%L+L)%L,d=g>0?W0+5+s:E0-5-s,q=ax(d);dm.scale.set(1,1,1);dm.position.copy(at(d,g*(9.6+(2-ln)*3.8),.5));v0.set(dm.position.x+q.dx*g,dm.position.y,dm.position.z+q.dz*g);dm.lookAt(v0);dm.updateMatrix();cm.setMatrixAt(i,dm.matrix)}cm.instanceMatrix.needsUpdate=true};const v0=V(0,0,0);pbCars(0)}

// Міст Метро: шість аркових прогонів (87, 87, 117, 117, 87, 87 м) і два неповні; метро на верхньому ярусі, дороги нижче по боках
const MB=new T.Group();world.add(MB);let mbCars=null;
{const r=TR[0][0],o=V(0,0,0),a=V(0,0,0),c=V(0,0,0);let s0=0,b0=1e9;for(let s=0;s<r.L;s+=1){along(r,s,o);const e=Math.hypot(o.x-2493,o.z-645);if(e<b0){b0=e;s0=s}}
 const ax=d=>{along(r,s0+d-6,a);along(r,s0+d+6,c);const dx=c.x-a.x,dz=c.z-a.z,l=Math.hypot(dx,dz);along(r,s0+d,o);return{x:o.x+dz/l*2.1,y:o.y,z:o.z-dx/l*2.1,dx:dx/l,dz:dz/l}};
 const at=(d,u,h)=>{const q=ax(d);return V(q.x-q.dz*u,q.y+h,q.z+q.dx*u)};
 const LEN=682.6,RD=-4.9,b=new Bld(),con=mat(0xcbc3b0),dk=mat(0xa59d8b),road=mat(0x5b5a5c),walk=mat(0x9b978f),white=mat(0xf4f1e8),rail=mat(0x4f7fa8),lamp=mat(0x6b6f73);
 const line=(f,t,st=12)=>{const p=[];for(let d=f;d<t;d+=st)p.push(at(d,0,0));p.push(at(t,0,0));return p},all=line(0,LEN);
 // верхній ярус, 9,4 м
 b.sweep(all,[[-4.7,-.35],[-4.7,-1.5],[4.7,-1.5],[4.7,-.35],[-4.7,-.35]],con);
 // нижній ярус, 28 м
 b.sweep(all,[[-14,RD],[-14,RD-.9],[14,RD-.9],[14,RD],[-14,RD]],con);
 for(const g of[-1,1]){b.sweep(all,[[g*4.9,RD+.04],[g*11.4,RD+.04]],road);b.sweep(all,[[g*11.45,RD],[g*11.45,RD+.2],[g*13.8,RD+.2],[g*13.8,RD]],walk);
  b.sweep(all,[[g*4.55,-.35],[g*4.55,.9],[g*4.75,.9],[g*4.75,-.35]],con);
  for(const h of[.45,.8,1.2])b.sweep(all,[[g*13.85,RD+h],[g*13.85,RD+h+.09],[g*13.95,RD+h+.09],[g*13.95,RD+h]],rail);
  for(let d=3;d<LEN;d+=3){const q=ax(d);b.box(at(d,g*13.9,RD+.65),.1,1.2,.1,q.dx,q.dz,rail)}
  for(let d=3;d<LEN;d+=9){const q=ax(d);b.box(at(d,g*8.1,RD+.06),.16,.03,3.2,q.dx,q.dz,white)}
  for(let d=6;d<LEN;d+=11){const q=ax(d);b.box(at(d,g*4.1,(RD-1.5)/2),.7,-RD-1.5,.7,q.dx,q.dz,con)}
  for(let d=20;d<LEN;d+=40){const q=ax(d);b.box(at(d,g*13.6,RD+4.5),.2,9,.2,q.dx,q.dz,lamp);b.box(at(d,g*12.5,RD+9),2.4,.15,.3,q.dx,q.dz,lamp)}}
 // опори й арки: консолі сходяться посередині прогону
 const sp=[87,87,117,117,87,87],P=[(LEN-582)/2];for(const w of sp)P.push(P[P.length-1]+w);
 const spring=WL+4.2,half=(p,dir,len)=>{const n=14,prow=k=>{const f=k/n,d=p+dir*len*f,q=at(d,0,RD-1.9);const y=spring+(q.y-spring)*(1-(1-f)**2.1);return{d,y}};
  for(const u of[-10.3,-3.5,3.5,10.3]){const pts=[];for(let k=0;k<=n;k++){const w=prow(k);const v=at(w.d,u,0);v.y=w.y;pts.push(v)}if(dir<0)pts.reverse();b.sweep(pts,[[-1.7,.95],[-1.7,-.95],[1.7,-.95],[1.7,.95],[-1.7,.95]],con);
   for(let k=2;k<n-3;k+=2){const w=prow(k),top=at(w.d,0,RD-.9).y,h=top-w.y;if(h>1.2){const q=ax(w.d);b.box(at(w.d,u,0).setY(w.y+h/2),1.1,h,1.1,q.dx,q.dz,con)}}}};
 P.forEach((p,i)=>{const q=ax(p),top=at(p,0,RD-.9).y;b.box(at(p,0,0).setY((spring+1.2+WL-3)/2),26.5,spring+1.2-WL+3,7.6,q.dx,q.dz,dk);for(const u of[-10.3,-3.5,3.5,10.3])b.box(at(p,u,0).setY((spring+top)/2),3.4,top-spring,2.6,q.dx,q.dz,con);
  half(p,-1,i?sp[i-1]/2:P[0]);half(p,1,i<sp.length?sp[i]/2:LEN-p)});
 for(const e of[-3,LEN+3]){const q=ax(e);b.box(at(e,0,0).setY((q.y+RD+WL-2)/2),30,q.y+RD-WL+2,6,q.dx,q.dz,dk)}
 b.done(MB,true);
 const n=30,cm=new T.InstancedMesh(new T.BoxGeometry(1.8,1.45,4.4),new T.MeshLambertMaterial({color:lin(0xffffff)}),n),cl=new T.Color(),dm=new T.Object3D(),v0=V(0,0,0);for(let i=0;i<n;i++)cm.setColorAt(i,cl.setHex([0xf5f3ee,0x33363b,0xa52a24,0x9aa0a6,0x2d5b8f][i%5]).convertSRGBToLinear());cm.frustumCulled=false;cm.castShadow=true;MB.add(cm);
 mbCars=t=>{for(let i=0;i<n;i++){const g=i%2?1:-1,ln=(i>>1)%2,L=LEN-8,s=((i*L/n*1.3+t*(13+ln*3))%L+L)%L,d=g>0?4+s:LEN-4-s,q=ax(d);dm.position.copy(at(d,g*(ln?6.5:9.7),RD+.8));v0.set(dm.position.x+q.dx*g,dm.position.y,dm.position.z+q.dz*g);dm.lookAt(v0);dm.updateMatrix();cm.setMatrixAt(i,dm.matrix)}cm.instanceMatrix.needsUpdate=true};mbCars(0)}

// Дерева там, де на карті зелень: уздовж відкритих ділянок і мостів
var city=null;const trees=new T.Group();world.add(trees);
function plant(img){const c=document.createElement('canvas'),w=c.width=1000,h=c.height=Math.round(1000*img.height/img.width),x=c.getContext('2d');x.drawImage(img,0,0,w,h);const px=x.getImageData(0,0,w,h).data,green=(X,Z)=>{const i=((Math.round((Z+9600)/19500*h)*w)+Math.round((X+13200)/26400*w))*4;return px[i+1]>px[i]+9&&px[i+1]>px[i+2]+14};
 const inW=(X,Z)=>D.wt.some(g=>{let o=false;g.forEach(q=>{for(let i=0,j=q.length-2;i<q.length;j=i,i+=2)if((q[i+1]>Z)!==(q[j+1]>Z)&&X<(q[j]-q[i])*(Z-q[i+1])/(q[j+1]-q[i+1])+q[i])o=!o});return o});
 let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647,P=[],near=(r,X,Z,m)=>{for(const p of r)if((p.x-X)**2+(p.z-Z)**2<m)return true;return false};
 const ax=[];for(const l of[0,2])for(let s=0;s<TR[l][0].L;s+=9){const q=along(TR[l][0],s,V(0,0,0));if(q.y>ground(q.x,q.z)-3)ax.push(q)}
 for(let i=0;i<60000&&P.length<4200&&ax.length;i++){const q=ax[rnd()*ax.length|0],a=rnd()*6.283,m=26+rnd()**.8*430,X=q.x+Math.cos(a)*m,Z=q.z+Math.sin(a)*m;if(!green(X,Z)||onPB({x:X,z:Z})||near(ax,X,Z,900)||inW(X,Z)||city&&!city.free(X,Z,3))continue;P.push([X,Z])}
 if(city)for(const [X,Z] of city.yard)if(!near(ax,X,Z,260)&&!inW(X,Z))P.push([X,Z]);
 const mk=(P,to)=>{const crown=new T.IcosahedronGeometry(1,1),cp=crown.attributes.position;for(let i=0;i<cp.count;i++){const k=.86+((Math.sin(cp.getX(i)*9)+Math.cos(cp.getY(i)*7+cp.getZ(i)*5))*.07);cp.setXYZ(i,cp.getX(i)*k,cp.getY(i)*k,cp.getZ(i)*k)}crown.computeVertexNormals();
 const A=new T.InstancedMesh(crown,new T.MeshLambertMaterial({color:0xffffff}),P.length),B=new T.InstancedMesh(new T.CylinderGeometry(.16,.24,1,5),new T.MeshLambertMaterial({color:lin(0x5d4a38)}),P.length),o=new T.Object3D(),cl=new T.Color();
 P.forEach(([X,Z],i)=>{const y=meshY(X,Z)-.15,k=2.6+rnd()*2.6,t=2+rnd()*2;o.rotation.y=rnd()*6;o.position.set(X,y+t+k*.8,Z);o.scale.set(k,k*(1.05+rnd()*.4),k);o.updateMatrix();A.setMatrixAt(i,o.matrix);A.setColorAt(i,cl.setHSL(.24+rnd()*.07,.34+rnd()*.14,.2+rnd()*.1));o.position.set(X,y+t/2,Z);o.scale.set(1.4,t+k*.5,1.4);o.updateMatrix();B.setMatrixAt(i,o.matrix)});
 for(const m of[A,B]){m.frustumCulled=false;m.castShadow=true;to.add(m)}};mk(P,trees);
 // дерева біля підземних станцій: справжні з карти, у дворах і в парках
 growZ=(s,c,tr,to)=>{const P=[],bad=D.x.map(q=>N[q[0]]).filter(q=>Math.hypot(q.x-s.x,q.z-s.z)<950),ok=(X,Z)=>!near(bad,X,Z,260)&&!near(ax,X,Z,200)&&!inW(X,Z);for(let i=0;i<tr.length;i+=2)if(ok(tr[i],tr[i+1])&&c.free(tr[i],tr[i+1],.6))P.push([tr[i],tr[i+1]]);for(const [X,Z] of c.yard)if(ok(X,Z)&&P.length<1300)P.push([X,Z]);for(let i=0;i<4000&&P.length<1700;i++){const X=s.x+(rnd()-.5)*1280,Z=s.z+(rnd()-.5)*1280;if(green(X,Z)&&ok(X,Z)&&c.free(X,Z,3))P.push([X,Z])}if(P.length)mk(P,to)}}
// Забудова біля підземних станцій: файл кожної станції вантажиться, коли до неї наближаються
var growZ=null;const zones=[],gM={f:new T.MeshBasicMaterial({color:lin(0xd9c9a6),transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide}),l:new T.LineBasicMaterial({color:lin(0xe6d6b4),transparent:true,opacity:0,depthWrite:false})};let zBusy=false,upOn=false;
// файли підвантажуються заздалегідь, щоб будинки не з'являлися із запізненням
const zD=new Map(),zData=i=>{if(!zD.has(i))zD.set(i,fetch('city/'+i+'.json').then(r=>r.json()).catch(e=>{zD.delete(i);throw e}));return zD.get(i)};setTimeout(async()=>{for(const s of S)try{await zData(s.i)}catch(e){}},2500);
function zoneTick(d,t){const x=ctl.target.x,z=ctl.target.z;const RZ=Math.max(1300,Math.min(5200,d*.95)),far=d>2600;if(growZ&&!zBusy&&d<9000&&line<0&&!planS){let b=null,bd=RZ;for(const s of S){const q=Math.hypot(s.x-x,s.z-z);if(!s.zn&&q<bd){bd=q;b=s}}if(b){zBusy=true;b.zn={};zData(b.i).then(z=>{const D0=D,c=KMC.build({T,V,D:z,meshY,lin,TR,along,glow,cars:70,park:160,ghost:gM,holeM,ex:D0.x.map(q=>N[q[0]]).filter(q=>Math.hypot(q.x-b.x,q.z-b.z)<950)}),g=new T.Group();c.tr=()=>{c.tr=null;growZ(b,c,z.t,g);c.G.add(g)};c.tg=g;c.G.visible=c.GH.visible=false;world.add(c.G,c.GH);b.zn=c;zones.push([b,c]);if(ins&&ins.hb)c.hideB(ins.hb);ren.shadowMap.needsUpdate=true}).catch(()=>{}).then(()=>{setTimeout(()=>zBusy=false,fly?160:40)})}}
 const gh=ride||route||ins||!cur||planS?0:(1-day)*(1-sm(1150,1500,d));gM.f.opacity=.075*gh;gM.l.opacity=.42*gh;
 for(const [s,c] of zones){const q=Math.hypot(s.x-x,s.z-z);c.G.visible=q<RZ*1.25&&d<9000&&day>.25&&line<0&&!planS;c.tg.visible=!far;if(!far&&c.tr&&q<1500&&!zBusy&&!fly)c.tr();c.GF.visible=!far;c.uKK.value=uK.value;c.GE.visible=!ins;c.GH.visible=gh>.02&&(s===cur||s===cur.hub||q<620);if(c.G.visible&&d<1200&&q<900)c.move(t);c.uRD.value=city?city.uRD.value:0}}

// Шпали на обох коліях усіх відкритих ділянок
const TIES=(()=>{const L=[],o=V(0,0,0),e=V(0,0,0),dm=new T.Object3D();TR.forEach((row,l)=>row.forEach(r=>{for(let s=2;s<r.L-2;s+=1.25){along(r,s,o);if(o.y<ground(o.x,o.z)-7&&!(l===2&&o.x>3560&&o.x<5440&&o.z>5600)){s+=20;continue}along(r,s+1,e);L.push(o.x,o.y,o.z,e.x,e.y,e.z)}}));const im=new T.InstancedMesh(new T.BoxGeometry(2.5,.16,.28),mat(0x8d887d),L.length/6);for(let i=0;i<L.length;i+=6){dm.position.set(L[i],L[i+1]+.02,L[i+2]);e.set(L[i+3],L[i+4]+.02,L[i+5]);dm.lookAt(e);dm.updateMatrix();im.setMatrixAt(i/6,dm.matrix)}im.frustumCulled=false;im.receiveShadow=true;deck.add(im);return im})();
// Портали: виїмка з підпірними стінами, рампа до мосту, бетонний портал тунелю
const PT=new T.Group();world.add(PT);const RDM=new T.MeshStandardMaterial({color:lin(0x5b5a5c),roughness:.8,side:T.DoubleSide,transparent:true}),RCM=new T.MeshStandardMaterial({color:lin(0xc4bfb2),roughness:.75,side:T.DoubleSide,transparent:true}),AP=new T.Group();PT.add(AP);
{const b=new Bld(),con=mat(0xc4bfb2),dk=mat(0x9d988c),bed=mat(0x857d70),black=glow(0x0b0b0c),lamp=glow(0xffe9c0),o=V(0,0,0),e=V(0,0,0);
 // точка між коліями лінії l навпроти s першої колії
 const midAt=(l,s)=>{const r=TR[l][0],q=TR[l][1];along(r,s,o);let bd=1e9,m=null;for(let i=1;i<q.p.length;i++){const a=q.p[i-1],c=q.p[i],dx=c.x-a.x,dz=c.z-a.z,u=Math.min(1,Math.max(0,((o.x-a.x)*dx+(o.z-a.z)*dz)/(dx*dx+dz*dz||1))),X=a.x+dx*u,Z=a.z+dz*u,d=Math.hypot(X-o.x,Z-o.z);if(d<bd){bd=d;m=[X,Z]}}
  along(r,s+3,e);const hx=e.x-o.x,hz=e.z-o.z,n=Math.hypot(hx,hz)||1;return{x:(o.x+m[0])/2,z:(o.z+m[1])/2,y:o.y,w:bd,dx:hx/n,dz:hz/n}};
 const sAt=(l,X,Z)=>{const r=TR[l][0];let bd=1e9,b0=0;for(let s=0;s<r.L;s+=2){along(r,s,o);const d=Math.hypot(o.x-X,o.z-Z);if(d<bd){bd=d;b0=s}}return b0};
 const quad=(m,a,c,d,f)=>{const k=b.k(m),n=k.p.length/3;for(const v of[a,c,d,f])k.p.push(v.x,v.y,v.z);k.i.push(n,n+1,n+2,n,n+2,n+3)};
 const off=(q,u,y)=>V(q.x-q.dz*u,y,q.z+q.dx*u);
 // sP — портал, sE — кінець рампи; pad — запас від осі крайньої колії до стіни
 const portal=(l,sP,sE,pad=3.1,wing=0,ex=1.05)=>{const dir=Math.sign(sE-sP),n=Math.max(2,Math.ceil(Math.abs(sE-sP)/6)),Q=[];for(let i=0;i<=n;i++){const q=midAt(l,sP+(sE-sP)*i/n);q.g=Math.max(ground(q.x,q.z),meshY(q.x,q.z),meshY(q.x-q.dz*7,q.z+q.dx*7),meshY(q.x+q.dz*7,q.z-q.dx*7));q.h=q.w/2+pad;Q.push(q)}
  for(let i=1;i<Q.length;i++){const a=Q[i-1],c=Q[i],fa=a.y-.36,fc=c.y-.36;quad(bed,off(a,-a.h,fa),off(a,a.h,fa),off(c,c.h,fc),off(c,-c.h,fc));
   for(const g of[-1,1]){const ta=Math.max(a.g,fa)+ex,tc=Math.max(c.g,fc)+ex,ba=Math.min(a.g-1.5,fa-.5),bc=Math.min(c.g-1.5,fc-.5),ia=g*a.h,ic=g*c.h,oa=g*(a.h+.45),oc=g*(c.h+.45);
    quad(con,off(a,ia,fa-.3),off(a,ia,ta),off(c,ic,tc),off(c,ic,fc-.3));quad(con,off(a,oa,ba),off(a,oa,ta),off(c,oc,tc),off(c,oc,bc));quad(dk,off(a,ia,ta),off(a,oa,ta),off(c,oc,tc),off(c,ic,tc))
    if(i%2===0&&a.g-fa>1)b.box(off(a,ia-g*.12,(fa+ta)/2),.24,ta-fa,.5,a.dx,a.dz,dk)}
   if(a.g-fa>.2&&i%6===1)for(let k=i;k<Math.min(i+6,Q.length)&&k>0;k+=6)cutSeg(Q[i-1],Q[Math.min(i+5,Q.length-1)],a.h+.4)}
  // сам портал
  const p=Q[0],f=p.y-.36,H=5.5,W=p.h,top=Math.max(p.g+1.5,f+H+1.4),T0=1.4;for(const u of[-1,1])b.box(off(p,u*(W+.9),(f-1+top)/2),1.9,top-f+1,T0,p.dx,p.dz,con);
  b.box(off(p,0,(f+H+top)/2),W*2+3.7,top-f-H,T0,p.dx,p.dz,con);b.box(off(p,0,top+.18),W*2+4.3,.36,T0+.6,p.dx,p.dz,dk);if(p.w>6.2)b.box(off(p,0,f+H/2),.9,H,T0,p.dx,p.dz,con);
  if(wing)for(const u of[-1,1])b.box(off(p,u*(W+1.8+wing/2),(f+top-1.5)/2),wing,top-1.5-f,1,p.dx,p.dz,con);
  // темна глибина тунелю з ліхтарями
  const D1=34,R=[];for(let i=0;i<=6;i++){const q=midAt(l,sP-dir*D1*i/6);q.h=q.w/2+pad;R.push(q)}
  for(let i=1;i<R.length;i++){const a=R[i-1],c=R[i],fa=a.y-.36,fc=c.y-.36,m=i<2?dk:i<4?mat(0x4a4742):mat(0x24221f);quad(bed,off(a,-a.h,fa),off(a,a.h,fa),off(c,c.h,fc),off(c,-c.h,fc));quad(m,off(a,-a.h,fa+H),off(a,a.h,fa+H),off(c,c.h,fc+H),off(c,-c.h,fc+H));for(const g of[-1,1]){quad(m,off(a,g*a.h,fa),off(a,g*a.h,fa+H),off(c,g*c.h,fc+H),off(c,g*c.h,fc));b.box(off(a,g*(a.h-.15),fa+3.7),.15,.2,1.2,a.dx,a.dz,lamp)}}
  return Q};
 // Південний міст, обидва береги
 portal(2,sAt(2,3623,5738),sAt(2,3936,5768));portal(2,sAt(2,5379,5882),sAt(2,5189,5868));
 // схил біля «Дніпра»
 portal(0,sAt(0,2352,704),sAt(0,2400,684),3.1,9,2.6);
 b.done(PT,true);
 // дорожні естакади до мосту: осі з карти, спуск до землі
 const rb=new Bld();RCM.userData.ro=RDM.userData.ro=0;
 const smooth=p=>{const c=[];p.forEach((q,i)=>{if(i){const a=p[i-1],n=Math.max(1,Math.round(Math.hypot(q[0]-a[0],q[1]-a[1])/14));for(let k=1;k<=n;k++)c.push([a[0]+(q[0]-a[0])*k/n,a[1]+(q[1]-a[1])*k/n])}else c.push(q)});return c};
 const way=(pts,yf)=>{const c=smooth(pts).map(([x,z])=>V(x,yf(x,z),z));rb.sweep(c,[[-6.3,-.05],[-6.3,-.9],[-3.5,-1.9],[3.5,-1.9],[6.3,-.9],[6.3,-.05],[-6.3,-.05]],RCM);rb.sweep(c,[[-5.7,0],[5.7,0]],RDM);for(const u of[-6.15,6.15])rb.sweep(c,[[u-.15,-.1],[u-.15,.95],[u+.15,.95],[u+.15,-.1]],RCM);
  let acc=0;for(let i=1;i<c.length-1;i++){const d=c[i].distanceTo(c[i-1]);acc+=d;const g=ground(c[i].x,c[i].z),h=c[i].y-1.8-g;if(acc>32&&h>1.2){acc=0;const q=c[i+1],n=Math.hypot(q.x-c[i].x,q.z-c[i].z);rb.box(V(c[i].x,g+h/2-.3,c[i].z),7,h+.6,1.6,(q.x-c[i].x)/n,(q.z-c[i].z)/n,RCM)}
   if(i%4===0)rb.box(V(c[i].x,c[i].y+.04,c[i].z),.15,.03,3,(c[i+1].x-c[i].x)/d,(c[i+1].z-c[i].z)/d,RCM)}};
 const yW=x=>{const u=Math.min(1,Math.max(0,(3936-x)/760));return 100.6-BASE-.0-u*u*(3-2*u)*3.2};
 way([[3936,5781],[3653,5757],[3619,5752],[3589,5748],[3555,5741],[3527,5732],[3498,5722],[3460,5707],[3421,5688],[3224,5571],[3008,5442]],(x,z)=>Math.max(yW(x),ground(x,z)+.35));
 way([[3938,5755],[3649,5731],[3621,5727],[3594,5722],[3560,5714],[3531,5706],[3503,5696],[3467,5682],[3430,5665],[3085,5459],[3008,5414]],(x,z)=>Math.max(yW(x),ground(x,z)+.35));
 const yE=x=>{const u=Math.min(1,Math.max(0,(x-5188)/230));return (102.3-BASE)*(1-u)+(96.8-BASE)*u};
 for(const z of[-13.2,13.2])way([[5189,5868.5+z],[5300,5876+z],[5420,5884.5+z],[5560,5893+z]],(x,Z)=>Math.max(yE(x),ground(x,Z)+.35));
 rb.done(AP,true)}

// Поїзди
const v1=V(0,0,0),v2=V(0,0,0),dum=new T.Object3D(),runs=[];
const LV=[VY,...LS(2).slice(LS(2).indexOf(MO))];
[...TR,TV].forEach((row,l)=>row.forEach((r,k)=>{const at=q=>q.map(s=>{let b=1e9,bs=0;for(let q=0;q<r.L;q+=4){along(r,q,v1);const e=(v1.x-s.x)**2+(v1.z-s.z)**2;if(e<b){b=e;bs=q}}return bs}).sort((a,b)=>a-b),sch=st=>{const tl=[];let t=0;st.forEach((s,i)=>{if(i)t+=(s-st[i-1])/15+14;tl.push([t,s]);t+=22;tl.push([t,s])});return[tl,t]},L=l>2?LV:LS(l),[tl]=sch(at(L)),[tv,t]=sch(at(L.filter(s=>!s.fu)));runs.push({r,l,tl,tv,T:t,n:l>2?0:Math.floor(t/150)})}));
const NC=runs.reduce((s,r)=>s+r.n,0)*5,car=new T.InstancedMesh(new T.BoxGeometry(2.7,2.9,18.6),new T.MeshLambertMaterial({color:lin(0x2358ad)}),NC),win=new T.InstancedMesh(new T.BoxGeometry(2.78,.24,18.62),mat(0xf7c51e),NC);
car.frustumCulled=win.frustumCulled=false;car.renderOrder=win.renderOrder=0;world.add(car,win);
function moveTrains(t,fat){let c=0;const near=fat<1.3;car.material.color.setHex(near?0x1f55b0:0xd99a08).convertSRGBToLinear();for(const q of runs)for(let i=0;i<q.n;i++){if(ride&&ride.q===q||!ride&&line>=0&&q.l!==line){dum.scale.set(0,0,0);dum.updateMatrix();for(let j=0;j<5;j++,c++){car.setMatrixAt(c,dum.matrix);win.setMatrixAt(c,dum.matrix)}continue}const u=(t+i*q.T/q.n)%q.T;let k=1;while(q.tv[k][0]<u)k++;const [t0,s0]=q.tv[k-1],[t1,s1]=q.tv[k],f=(u-t0)/(t1-t0),s=s0+(s1-s0)*(s0===s1?0:f*f*(3-2*f));
  for(let j=0;j<5;j++,c++){const m=s+(j-2)*19.2*(near?1:Math.min(3,fat/3));along(q.r,m-7,v1);along(q.r,m+7,v2);dum.position.copy(v1).add(v2).multiplyScalar(.5);if(v1.distanceToSquared(v2)>1)dum.lookAt(v2);dum.position.y+=1.7;const w=near?1:fat*.8;dum.scale.set(w,near?1:w/uK.value,near?1:Math.min(3,fat/3));dum.updateMatrix();car.setMatrixAt(c,dum.matrix);if(near){dum.position.y-=.05;dum.updateMatrix()}win.setMatrixAt(c,dum.matrix)}}
 dum.scale.set(1,1,1);win.visible=near;car.material.transparent=!near;car.material.depthTest=near;car.renderOrder=near?0:2;car.instanceMatrix.needsUpdate=true;if(near)win.instanceMatrix.needsUpdate=true}

let ride=null,trip=null;
const veil=[0,1,2].map(l=>{const g=new T.Group(),r=TR[l][0],pos=[],idx=[],n=Math.ceil(r.L/45),h=V(0,0,0),edge=[];for(let k=0;k<=n;k++){along(r,r.L*k/n,h);const y=ground(h.x,h.z);pos.push(h.x,h.y+1.6,h.z,h.x,y,h.z);edge.push(V(h.x,y,h.z));if(k){const e=k*2;idx.push(e-2,e-1,e,e-1,e+1,e)}}
 const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(pos,3));q.setIndex(idx);const m=new T.Mesh(q,new T.MeshBasicMaterial({color:lin(0x7a4e1f),transparent:true,opacity:.6,side:T.DoubleSide,depthWrite:false}));m.renderOrder=0;m.frustumCulled=false;
 const L1=new T.Line(new T.BufferGeometry().setFromPoints(edge),new T.LineBasicMaterial({color:lin(DK)}));L1.frustumCulled=false;const sp=[];S.filter(s=>s.l===l).forEach(s=>{sp.push(V(s.x,s.y+1.6,s.z),V(s.x,Math.max(ground(s.x,s.z),s.y+2),s.z))});
 const L2=new T.LineSegments(new T.BufferGeometry().setFromPoints(sp),new T.LineBasicMaterial({color:lin(DK)}));L2.frustumCulled=false;L1.renderOrder=L2.renderOrder=2;g.add(m,L1,L2);g.visible=false;world.add(g);return g});
// Точки станцій для далекого вигляду
const dots=new T.InstancedMesh(new T.SphereGeometry(1,16,12),new T.MeshBasicMaterial({color:0xffffff}),S.length),rim=new T.InstancedMesh(new T.SphereGeometry(1,16,12),new T.MeshBasicMaterial({color:lin(DK),side:T.BackSide}),S.length);S.forEach((s,i)=>dots.setColorAt(i,lin([0xfffaf0,0xf2b233,0xa9b0b6][s.fu])));dots.frustumCulled=rim.frustumCulled=false;rim.renderOrder=3;dots.renderOrder=4;for(const m of[rim,dots]){m.material.transparent=true;m.material.depthTest=false}world.add(rim,dots);
const placeDots=R=>S.forEach((s,i)=>{const r=line>=0&&s.l!==line?0:R*(line<0&&s.hub?2.1:1.6)*(planS?planS.has(s)?s===PF.from||s===PF.to?1.5:1:.5:1);dum.rotation.set(0,0,0);dum.position.set(s.x,s.y+1.6,s.z);dum.scale.set(r,r/uK.value,r);dum.updateMatrix();dots.setMatrixAt(i,dum.matrix);dum.scale.multiplyScalar(1.28);dum.updateMatrix();rim.setMatrixAt(i,dum.matrix);dum.scale.set(1,1,1);dots.instanceMatrix.needsUpdate=rim.instanceMatrix.needsUpdate=true});

// ---------- станція зблизька
const roadM=[mat(CR,.5),mat(CR,.42),mat(CR,.3)];roadM.forEach(m=>m.userData.ro=-1);
const patchM=new T.MeshLambertMaterial({vertexColors:true,color:lin(0x8d8a80),side:T.DoubleSide,transparent:true,opacity:.14,depthWrite:false});patchM.userData.ro=-2;
const drawn=new Set();
const GL=0xdfe8f0;
function edge(b,i,g3){const e=E[i];if(e.v||drawn.has(i))return;drawn.add(i);if(own.has(e.a)&&own.get(e.a)===own.get(e.b))return;
 const tr=TRF.has(i),c=tr?TF:EX,m=mat(c,1,.5),g=mat(tr?0xe8cf9c:GL,.12),lo=N[e.a].y<=N[e.b].y?N[e.a]:N[e.b],hi=lo===N[e.a]?N[e.b]:N[e.a],p=[lo,hi],w=e.k===2?e.ln*1.7+.6:e.k===1?3:3.6;
 if(Math.hypot(hi.x-lo.x,hi.z-lo.z)<.3)return;
 const shell=[[-w/2,0],[-w/2,1.7],...arc(w/2,0,1.7,180,0,Math.min(w/2,1.6),8),[w/2,0]];
 if(e.k===0){b.sweep(p,slab(w,0,.4),m);if(!own.has(e.a))b.disc(N[e.a],w/2,m);if(!own.has(e.b))b.disc(N[e.b],w/2,m);b.sweep(p,shell,g);const l=e.L;if(l>7)for(let q=3;q<l-2;q+=7){const f=q/l;b.box(V(lo.x+(hi.x-lo.x)*f,lo.y+(hi.y-lo.y)*f+3,lo.z+(hi.z-lo.z)*f),1.1,.08,.3,(hi.x-lo.x)/l,(hi.z-lo.z)/l,glow(0xfff2d4))}}
 else if(e.k===1){const dy=hi.y-lo.y,n=Math.max(1,Math.round(dy/.3)),dx=hi.x-lo.x,dz=hi.z-lo.z,l=Math.hypot(dx,dz);for(let q=0;q<n;q++){const f=(q+.5)/n;b.box(V(lo.x+dx*f,lo.y+dy*f,lo.z+dz*f),w,.6,l/n*1.02,dx/l,dz/l,m)}b.sweep(p,shell,g)}
 else{escB(b,p,w,e,lo,hi,g3);b.sweep(p,shell,g);
  const l=e.L,dx=(hi.x-lo.x)/l,dz=(hi.z-lo.z)/l;for(let q=4;q<l-3;q+=8){const f=q/l;for(let j=1;j<Math.max(2,e.ln);j++){const u=(j-e.ln/2)*1.7,n=Math.hypot(dx,dz)||1;b.box(V(lo.x+(hi.x-lo.x)*f-dz/n*u,lo.y+(hi.y-lo.y)*f+1.7,lo.z+(hi.z-lo.z)*f+dx/n*u),.22,1.1,.22,dx/n,dz/n,glow(0xfff2d4))}}}}
function escB(b,p,w,e,lo,hi,g3){{b.sweep(p,slab(w,0,.8),mat(0x6d737a,1,.4,.4));escal(g3,lo,hi,e.ln);for(let q=0;q<=e.ln;q++){const u=(q-e.ln/2)*1.7;b.sweep(p,[[u-.15,0],[u-.15,1.02],[u+.15,1.02],[u+.15,0]],mat(0x8a5a36,1,.35,.2));for(const v of q===0?[.2]:q===e.ln?[-.2]:[-.2,.2])b.sweep(p,[[u+v-.05,1.02],[u+v-.05,1.1],[u+v+.05,1.1],[u+v+.05,1.02]],mat(0x141414,1,.5))}}}
const SG=new T.BoxGeometry(2.2,2.2,.4),SM=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.fillStyle='#128a48';x.fillRect(0,0,128,128);x.fillStyle='#fff';x.font='800 104px Onest,Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('М',64,70);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;return new T.MeshBasicMaterial({map:t,toneMapped:false})})();
// вихід у торці e: найближчий до торця вузол платформи, від якого йде прохід, сходи чи ескалатор
const exitAt=(s,e)=>{let b=null;for(const q of s.P){const z=((N[q].x-s.x)*s.ux+(N[q].z-s.z)*s.uz)*e;if(z<s.L/2-26)continue;const x=A[q].map(i=>E[i]).filter(d=>!d.v&&!d.no&&own.get(d.a===q?d.b:d.a)!==s.i);if(!x.length)continue;const esc=x.some(d=>d.k===2),w=(esc?100:0)+z;if(!b||w>b.w)b={q,z,esc,w,t:-(N[q].x-s.x)*s.uz+(N[q].z-s.z)*s.ux}}
 const deep=/[pld]/.test(s.k),zc=b&&deep&&b.esc?Math.max(28,Math.min(64,b.z)):s.L/2,ban=d=>own.has(d.a)&&own.get(d.a)===s.i&&own.has(d.b)&&own.get(d.b)===s.i,holes=[];
 // отвори: де проходи й ескалатори перетинають площину торця
 E.forEach(d=>{if(d.v||ban(d))return;const f=n=>{const p=N[n];return[((p.x-s.x)*s.ux+(p.z-s.z)*s.uz)*e-zc,-(p.x-s.x)*s.uz+(p.z-s.z)*s.ux,p.y-s.y]};let a=f(d.a),c=f(d.b);if(a[0]>c[0])[a,c]=[c,a];if(a[0]>.9||c[0]<=.2||Math.hypot(a[0],a[1])>40)return;const u=Math.max(0,-a[0]/(c[0]-a[0]||1)),t=a[1]+(c[1]-a[1])*u,y=a[2]+(c[2]-a[2])*u;if(Math.abs(t)>(s.side?7.5:s.W/2)||y<-1||y>5.6)return;const w=(d.k===2?d.ln*1.7+.7:d.k===1?3:3.6)*Math.min(1.5,Math.hypot(c[0]-a[0],c[1]-a[1])/Math.max(.1,c[0]-a[0]));holes.push({t,y:Math.max(0,y),w,h:d.k===2?1.9:1.75,r:d.k===2?1.75:1.35})});
 if(b){let p=path(b.q,n=>X.has(n)&&N[n].y>s.y+2,null,ban);if(!p&&s.hub){p=path(b.q,n=>own.get(n)===s.hub.i,null,ban);if(p)b.to=s.hub.n}b.p=p}
 return b||holes.length?{...(b||{z:s.L/2,esc:false}),zc,holes}:null};
const IN1=KMH.pass(T,lin,0xd8d0be,1,[.9,.6]),IN2=KMH.pass(T,lin,0xe2ddd0,14,[1.5,1]),IN3=KMH.pass(T,lin,0xe6c98e,1,[.9,.6]),inDone=new Set(),escL=[];
// рухомі сходи: смуга сходинок зсувається на одну сходинку й повторюється
function escal(g,lo,hi,ln){const dx=hi.x-lo.x,dz=hi.z-lo.z,l=Math.hypot(dx,dz),ux=dx/l,uz=dz/l,r=.4*(hi.y-lo.y)/l,n=Math.floor(l/.4)-1,m=mat(0x4a4d52,1,.5,.5),m2=mat(0xc9a22e,1,.6);
 for(let q=0;q<ln;q++){const u=(q-(ln-1)/2)*1.7,b=new Bld();for(const [mm,h0,h1,w0,w1] of[[m,0,1,-.5,.5],[m2,.93,1,-.5,.5]]){const o=b.k(mm);for(let i=0;i<n;i++){const y=r*i+.12,k=o.p.length/3,pt=(a,y,w)=>o.p.push(ux*a-uz*w,y+(mm===m2?.004:0),uz*a+ux*w);if(mm===m){pt(.4*i,y,w0);pt(.4*i,y,w1);pt(.4*i,y+r,w0);pt(.4*i,y+r,w1);o.i.push(k,k+1,k+2,k+1,k+3,k+2)}const c=o.p.length/3;pt(.4*(i+(mm===m?0:0)),y+r,w0);pt(.4*i,y+r,w1);pt(.4*(i+(mm===m?1:.09)),y+r,w0);pt(.4*(i+(mm===m?1:.09)),y+r,w1);o.i.push(c,c+1,c+2,c+1,c+3,c+2)}}
  const w=new T.Group();b.done(w);w.position.set(lo.x-uz*u,lo.y,lo.z+ux*u);g.add(w);escL.push({w,p:w.position.clone(),v:V(ux*.4,r,uz*.4),s:q%2?-1:1})}}
function edgeIn(b,i,s){const e=E[i];if(e.v||inDone.has(i))return;inDone.add(i);if(own.has(e.a)&&own.get(e.a)===own.get(e.b))return;const o=V(s.x,s.y,s.z),p=[N[e.a].clone().sub(o),N[e.b].clone().sub(o)];if(p[0].y>p[1].y)p.reverse();if(Math.hypot(p[0].x-p[1].x,p[0].z-p[1].z)<.3)return;const w=e.k===2?e.ln*1.7+.7:e.k===1?3:3.6,h=e.k===2?1.9:1.75;
 b.sweep(p,[[-w/2,-.05],[-w/2,h],...arc(w/2,0,h,180,0,e.k===2?1.75:1.35,12),[w/2,-.05]],e.k===2?IN2:TRF.has(i)?IN3:IN1);
 for(const [q,id] of p.map((q,i)=>[q,N[e.a].y>N[e.b].y?[e.b,e.a][i]:[e.a,e.b][i]])){if(own.has(id))continue;const k=b.k(IN1),n=k.p.length/3;k.p.push(q.x,q.y+3.05,q.z);for(let j=0;j<=12;j++){const a=j/12*6.2832;k.p.push(q.x+1.8*Math.cos(a),q.y+3.05,q.z+1.8*Math.sin(a));if(j)k.i.push(n,n+j+1,n+j)}}
 // ліхтарі під склепінням
 if(e.k===2){const l=p[0].distanceTo(p[1]);for(let q=3;q<l-2;q+=5.5){const f=q/l,dx=(p[1].x-p[0].x)/l,dz=(p[1].z-p[0].z)/l,n=Math.hypot(dx,dz);b.box(p[0].clone().lerp(p[1],f).add(V(0,3.5,0)),1.3,.06,.35,dx/n,dz/n,glow(0xfff2d4))}}}
function build(s){const g=new T.Group(),b=new Bld(),bi=new Bld(),be=new Bld(),ge=new T.Group();if(s.k==='s'||s.k==='b'){s.sf=KMH.surf(s,{T,V,Bld,mat,glow});g.add(s.sf.g);if(s.k==='b')for(let q=-s.L/2+6;q<s.L/2;q+=18){const a=s.at(q),h=a.y-ground(a.x,a.z);if(h>2)b.box(s.at(q,0,-1.4-h/2),3,h,2,s.ux,s.uz,mat(0xb4afa3))}}else{const L=s.br?LV:LS(s.l),i=L.indexOf(s),r=TR[s.l][0].p,nm=q=>q?q.n:'';const a=L[i-1],c=L[i+1];s.in=KMH.build(s,{T,V,Bld,glow,lin,ends:[exitAt(s,-1),exitAt(s,1)],dirs:[nm(c),nm(a)]});g.add(s.in.g)}
 E.forEach((e,i)=>{const x=(N[e.a].x+N[e.b].x)/2,z=(N[e.a].z+N[e.b].z)/2;if(Math.hypot(x-s.x,z-s.z)<370){edge(be,i,ge);edgeIn(bi,i,s)}});be.done(ge,s.k==='s'||s.k==='b');g.add(ge);s.ge=ge;{const gi=new T.Group();bi.done(gi);gi.position.set(s.x,s.y,s.z);gi.visible=false;g.add(gi);s.gi=gi}
 s.exits=[...X.entries()].filter(([n])=>Math.hypot(N[n].x-s.x,N[n].z-s.z)<370).map(([n,r])=>({n,r}));
 const gz=new T.Group(),be2=new Bld();s.gz=gz;g.add(gz);s.exits.forEach(({n})=>{const q=N[n].clone();q.x+=1.9;q.z+=1.2;if(q.y<ground(q.x,q.z)-3&&Math.hypot(q.x-s.x,q.z-s.z)<s.L/2+4)return;be2.box(V(q.x,q.y+2.2,q.z),.3,4.4,.3,1,0,mat(0x9aa1a8));const sg=new T.Mesh(SG,SM);sg.position.set(q.x,q.y+4.6,q.z);sg.rotation.y=.6;gz.add(sg)});be2.done(gz);
 // шкала глибини
 const deep=s.g-s.y;if(deep>5&&s.k!=='b'){const a=s.at(-s.L/2+8,s.W/2+16),top=ground(a.x,a.z);s.rule=[V(a.x,top,a.z),V(a.x,s.y,a.z)];b.box(V(a.x,(top+s.y)/2,a.z),.4,top-s.y,.4,1,0,glow(0xb8c1ca));for(let d=0;d<=top-s.y;d+=deep>30?10:2)b.box(V(a.x,top-d,a.z),deep>30?4:1.8,.3,.4,s.ux,s.uz,glow(0xb8c1ca));b.box(V(a.x,s.y,a.z),deep>30?8:4,.5,.6,s.ux,s.uz,glow(LC[s.l]))}
 b.done(g,s.k==='s'||s.k==='b');world.add(g);s.g3=g;
 // поверхня поруч
 const top=new T.Group(),fx=[];for(let i=0;i<D.fx.length;i+=3)if(Math.abs(D.fx[i]-s.x)<800&&Math.abs(D.fx[i+1]-s.z)<800)fx.push(D.fx[i],D.fx[i+1],D.fx[i+2]);
 const H=ground,R=430,pg=new T.PlaneGeometry(R*2,R*2,30,30);pg.rotateX(-Math.PI/2);pg.translate(s.x,0,s.z);const pp=pg.attributes.position;for(let i=0;i<pp.count;i++)pp.setY(i,H(pp.getX(i),pp.getZ(i)));pg.computeVertexNormals();{const c=new Float32Array(pp.count*4);for(let i=0;i<pp.count;i++){c[i*4]=c[i*4+1]=c[i*4+2]=1;c[i*4+3]=1-sm(230,420,Math.hypot(pp.getX(i)-s.x,pp.getZ(i)-s.z))}pg.setAttribute('color',new T.BufferAttribute(c,4))}const pm=new T.Mesh(pg,patchM);pm.renderOrder=-2;top.add(pm);
 const r=new Bld();s.names=[];const nm=new Map();
 for(const [c,n,q] of D.rd){if(/^(міст Метро|Південний міст)$/.test(D.nm[n]))continue;let seg=[];const put=()=>{if(seg.length>1)r.sweep(seg,[[-[9,5,3][c],0],[[9,5,3][c],0]],roadM[c]);seg=[]};
  for(let i=2;i<q.length;i+=2){const x0=q[i-2],z0=q[i-1],x1=q[i],z1=q[i+1],k=Math.max(1,Math.ceil(Math.hypot(x1-x0,z1-z0)/18));for(let j=i===2?0:1;j<=k;j++){const x=x0+(x1-x0)*j/k,z=z0+(z1-z0)*j/k;if(Math.abs(x-s.x)<R&&Math.abs(z-s.z)<R){const y=H(x,z)+.4;seg.push(V(x,y,z));if(D.nm[n]){const e=Math.abs(Math.hypot(x-s.x,z-s.z)-110)+c*60,o=nm.get(n);if(!o||e<o[0])nm.set(n,[e,V(x,y+3,z)])}}else put()}}put()}
 s.names=[...nm.entries()].sort((a,b)=>a[1][0]-b[1][0]).slice(0,9).map(([n,[,p]])=>[D.nm[n],p]);
 if(s.k!=='s'&&s.k!=='b')r.done(top);world.add(top);s.top=top}

// ---------- люди
const PM=420,ppl=new T.InstancedMesh((()=>{const P=[],Nn=[],I=[],K=[],add=(g,m,k)=>{g.applyMatrix4(m);const b=P.length/3;P.push(...g.attributes.position.array);Nn.push(...g.attributes.normal.array);for(let i=0;i<g.attributes.position.count;i++)K.push(k);I.push(...[...g.index.array].map(i=>i+b))},M=(x,y,z,sx=1,sy=1,sz=1,rx=0,rz=0)=>new T.Matrix4().compose(V(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,0,rz)),V(sx,sy,sz)),cy=(a,b,h,n=8)=>new T.CylinderGeometry(a,b,h,n);
  add(cy(.085,.065,.8),M(-.1,.42,.1,1,1,1,-.22),1);add(cy(.085,.065,.8),M(.1,.42,-.1,1,1,1,.22),1);for(const [x,z] of[[-.1,.22],[.1,-.16]])add(new T.BoxGeometry(.1,.07,.26),M(x,.04,z),1);
  add(cy(.2,.17,.62,10),M(0,1.12,0,1,1,.66),0);add(new T.SphereGeometry(.2,10,5,0,6.3,0,1.571),M(0,1.43,0,1,.5,.66),0);add(cy(.055,.045,.6),M(-.26,1.13,-.05,1,1,1,.25,-.08),0);add(cy(.055,.045,.6),M(.26,1.13,.05,1,1,1,-.25,.08),0);
  add(cy(.05,.055,.1),M(0,1.52,0),2);add(new T.SphereGeometry(.105,10,8),M(0,1.66,0,.92,1.18,1),2);add(new T.SphereGeometry(.115,10,6,0,6.3,0,1.75),M(0,1.69,-.012,.96,1.1,1.02),3);const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(Nn,3));g.setAttribute('aP',new T.Float32BufferAttribute(K,1));g.setIndex(I);return g})(),(()=>{const m=new T.MeshLambertMaterial({color:lin(0xffffff)});m.onBeforeCompile=s=>{s.vertexShader='attribute float aP;\n'+s.vertexShader.replace('#include <color_vertex>','#include <color_vertex>\n#ifdef USE_INSTANCING_COLOR\nfloat hs=fract(instanceColor.r*37.+instanceColor.b*91.);if(aP>2.5)vColor=mix(vec3(.02,.014,.01),vec3(.2,.11,.05),hs*hs);else if(aP>1.5)vColor=vec3(.62,.36,.24)*(.75+.4*hs);else if(aP>.5)vColor=mix(vec3(.02,.025,.045),vec3(.1,.09,.08),hs);\n#endif')};return m})(),PM);ppl.frustumCulled=false;world.add(ppl);{const w=new T.Color(1,1,1);for(let i=0;i<PM;i++)ppl.setColorAt(i,w)}ppl.count=0;let flows=[];
const poly=ns=>{const p=ns.map(n=>N[n]),d=[0];for(let i=1;i<p.length;i++)d.push(d[i-1]+p[i].distanceTo(p[i-1]));return{p,d,L:d[d.length-1]}};
const CLO=[0x5474a8,0x8b95a3,0xc4473f,0xece4d5,0x5f8f6d,0xdfa04a,0x4a515c,0x93abc9,0xc9c3ba,0x9a705c];
function crowd(s){flows=[];let c=0;const col=new T.Color(),add=(ns,k)=>{const r=poly(ns);if(r.L<8)return;const n=Math.min(26,Math.ceil(r.L/11));for(let i=0;i<n&&c<PM;i++){flows.push([r,Math.random()*r.L,(Math.random()-.5)*2.7]);ppl.setColorAt(c++,col.setHex(CLO[Math.random()*CLO.length|0]).convertSRGBToLinear())}};
 for(const h of[s,s.hub].filter(Boolean))for(const r of routesOf(h)){add(r.p.n,r.to?LC[r.to.l]:0x6b4a26);if(!r.to)add([...r.p.n].reverse(),LC[h.l])}
 // ті, хто чекає на поїзд
 if(!s.fu&&s.k!=='b')for(let i=0;i<34&&c<PM;i++){const e=i%2?1:-1,sd=s.side&&s.k==='c',t=e*(sd?3.95+Math.random()*2.4:s.W/2-1-Math.random()*1.3),p=s.at((Math.random()-.5)*(s.L-14),t);flows.push([null,p,Math.atan2(-s.uz*e,s.ux*e)+(sd?Math.PI:0)+(Math.random()-.5)*1.4]);ppl.setColorAt(c++,col.setHex(CLO[Math.random()*CLO.length|0]).convertSRGBToLinear())}
 ppl.count=c;ppl.instanceColor.needsUpdate=true;ppl.material.needsUpdate=true}
function movePeople(t){const nc=ins?cam.position:null;flows.forEach(([r,o,j],i)=>{if(!r){dum.rotation.set(0,j,0);dum.position.copy(o);if(nc&&nc.distanceToSquared(o)<7)dum.position.y-=50;dum.updateMatrix();ppl.setMatrixAt(i,dum.matrix);return}const W=ins&&ins.w;if(W){r=W;if(i>W.L/5){dum.position.set(0,-500,0);dum.updateMatrix();ppl.setMatrixAt(i,dum.matrix);return}o=o*7.3+i*5;j*=.8}let s=(o+t*(W?1.2:1.5))%r.L,sg=1;if(W&&i%2){s=r.L-s;sg=-1}along(r,s,v1);along(r,Math.max(0,Math.min(r.L,s+.8*sg)),v2);v2.sub(v1).setY(0).normalize();dum.rotation.set(0,Math.atan2(v2.x,v2.z),0);dum.position.set(v1.x-v2.z*j,v1.y,v1.z+v2.x*j);if(nc&&nc.distanceToSquared(dum.position)<9)dum.position.y-=50;dum.updateMatrix();ppl.setMatrixAt(i,dum.matrix)});ppl.instanceMatrix.needsUpdate=true}

// ---------- маршрути станцією
function streetAt(p){let b=130,n='';for(const [c,m,q] of D.rd){if(!D.nm[m])continue;for(let i=2;i<q.length;i+=2){const ax=q[i-2],az=q[i-1],dx=q[i]-ax,dz=q[i+1]-az,u=Math.min(1,Math.max(0,((p.x-ax)*dx+(p.z-az)*dz)/(dx*dx+dz*dz||1))),e=Math.hypot(p.x-ax-dx*u,p.z-az-dz*u);if(e<b){b=e;n=D.nm[m]}}}return n}
function routesOf(s){if(s.rt)return s.rt;const o=[];if(s.mid<0)return s.rt=o;
 (s.trf||[]).forEach((p,i,a)=>o.push({p,to:s.hub,t:(a.length>1?(i?'Довгий':'Короткий')+' перехід: ':'Перехід: ')+s.hub.n}));
 const ex=[...X.entries()].filter(([n])=>Math.hypot(N[n].x-s.x,N[n].z-s.z)<330).map(([n,r])=>({n,r,p:path(s.mid,m=>m===n,null,e=>TRF.has(E.indexOf(e)))})).filter(e=>e.p).sort((a,b)=>(a.r||'99').localeCompare(b.r||'99',undefined,{numeric:true}));
 const seen=new Map(),ln=e=>e.p.e.reduce((a,i)=>a+E[i].L,0);ex.forEach(e=>{if(ln(e)<25&&!e.r)return;const k=e.r?'Вихід '+e.r:'Вихід: '+(streetAt(N[e.n])||'на вулицю'),c=seen.get(k)||0;if(e.r&&c||c>2||o.length>=16)return;seen.set(k,c+1);o.push({p:e.p,t:k+(c?` (${c+1})`:'')})});return s.rt=o}
function steps(r){if(r.g)return r.g;const g=[];let d=0;r.p.e.forEach((i,j)=>{const e=E[i],a=N[r.p.n[j]],b=N[r.p.n[j+1]],dy=b.y-a.y,pl=own.has(r.p.n[j])&&own.has(r.p.n[j+1]),k=pl?'pl':e.k===2?'e':e.k===1?(dy>0?'su':'sd'):'f',q=g[g.length-1];if(q&&q.k===k){q.dy+=dy;q.L+=e.L;q.ln=Math.max(q.ln,e.ln)}else g.push({k,dy,L:e.L,ln:e.ln,from:d});d+=a.distanceTo(b)});
 g.forEach(q=>{const m=Math.max(1,Math.round(Math.abs(q.dy))),u=q.dy>0?'вгору':'вниз';q.t=q.k==='pl'?'<b>Платформа.</b>':q.k==='e'?`<b>Ескалатор ${u}</b>, ${q.ln>2?q.ln+' стрічки, ':''}різниця висот ${m} м.`:q.k==='f'?`<b>Прохід</b>, ${Math.max(1,Math.round(q.L))} м${Math.abs(q.dy)>2?`, пологий ${q.dy>0?'підйом':'спуск'} на ${m} м`:''}.`:`<b>Сходи ${u}</b> на ${m} м.`});return r.g=g}

// ---------- камера
let W=0,HH=0,go2=false,PL=0,PBt=0,pd=0,fly=null,cur=null,line=-1,ins=null,route=null,play=false,wp=0,telev=0;
let ex=7;const exag=d=>{const u=Math.min(1,Math.max(0,Math.log(d/1500)/Math.log(12000/1500)));return 1+(ex-1)*u*u*(3-2*u)};
const narrow=()=>innerWidth<=820;
function pads(){const a=$('panel').getBoundingClientRect(),b=$('dock').getBoundingClientRect(),n=narrow();return n?[0,Math.min(innerHeight*.62,Math.max(a.height,b.height))]:[a.right,b.height?b.height+16:0]}
const fit=()=>{const [l,b]=pads();return (HH/(HH-b))/Math.min(1.3,Math.max(.45,(W-l)/(HH-b)))};
function go(x,e,z,d,dir,now){leaveIn();setUp(false);play=false;$('play').textContent='Пройти';const g={t:V(x,e,z),d:Math.min(d*fit(),70000),dir:dir.clone().normalize()};
 if(now||calm){put(g.t,g.d,g.dir);fly=null}else{const dd=cam.position.clone().sub(ctl.target);fly={a:V(ctl.target.x,telev,ctl.target.z),da:dd.length(),ra:dd.normalize(),g,u:0,T:Math.min(2.6,1+Math.hypot(x-ctl.target.x,z-ctl.target.z)/6000)}}}
function put(t,d,dir){telev=t.y;const k=exag(d);uK.value=k;ctl.target.set(t.x,t.y*k,t.z);cam.position.copy(ctl.target).addScaledVector(dir,d)}
const sideDir=s=>{const n=V(-s.uz,0,s.ux);if(n.z<0)n.negate();return n.multiplyScalar(.85).add(V(s.ux,0,s.uz).multiplyScalar(-.5)).setY(.62)};
function setUp(v){upOn=v;const b=document.querySelector('#act [data-a=up]');if(b){b.textContent=v?'Під землю':'Що нагорі';b.setAttribute('aria-pressed',v)}}
function toStation(s,now){trip=null;planOff();endRide(true);line=-1;select(s);const deep=Math.max(8,s.g-s.y);let x=s.x,z=s.z,e=s.y+deep*(deep>20?.42:.28),d=170+deep*2.7;if(s.hub){x=(s.x+s.hub.x)/2;z=(s.z+s.hub.z)/2;e=(s.y+s.hub.y)/2+deep*.18;d=330}go(x,e,z,d,s.hub?V(-.75,.6,.75):sideDir(s),now)}
function overview(l,now){trip=null;planOff();endRide(true);line=l;select(null);const q=l<0?S:S.filter(s=>s.l===l),xs=q.map(s=>s.x),zs=q.map(s=>s.z),x=(Math.min(...xs)+Math.max(...xs))/2,z=(Math.min(...zs)+Math.max(...zs))/2,R=Math.max((Math.max(...xs)-Math.min(...xs)),(Math.max(...zs)-Math.min(...zs))*1.25);pd=0;if(l<0)go(x,20,z+700,48000,V(-.1,1,.62),now);else go(x+(l===1?1500:0),30,z-(l===1?0:1500),[34000,27000,33500][l],[V(-.12,.5,1),V(-1,.5,.12),V(-.45,.5,1)][l],now)}
ctl.addEventListener('start',()=>{fly=null});
const ray=new T.Raycaster(),pl=new T.Plane(V(0,1,0),0),hit=V(0,0,0),mp=new T.Vector2();
ren.domElement.addEventListener('wheel',e=>{fly=null;if(ins){inZ(-e.deltaY*.02);return}if(e.deltaY>=0||play||ride)return;const r=ren.domElement.getBoundingClientRect();mp.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);ray.setFromCamera(mp,cam);pl.constant=-ctl.target.y;if(!ray.ray.intersectPlane(pl,hit))return;const dn=cam.position.distanceTo(ctl.target);if(dn<16000&&dn>700){let b=null,bd=Math.max(140,r.width*.24);for(const s of S){v1.set(s.x,s.y*uK.value,s.z).project(cam);if(v1.z>1)continue;const q=Math.hypot((v1.x+1)/2*r.width-(e.clientX-r.left),(1-v1.y)/2*r.height-(e.clientY-r.top));if(q<bd){bd=q;b=s}}if(b)hit.set(b.x,b.y*uK.value,b.z)}
 hit.sub(ctl.target);if(hit.length()>cam.position.distanceTo(ctl.target)*1.5)return;hit.multiplyScalar(.055);ctl.target.add(hit);cam.position.add(hit)},{passive:true});
ren.domElement.addEventListener('dblclick',e=>{const r=ren.domElement.getBoundingClientRect();let b=null,bd=60;for(const s of S){v1.set(s.x,s.y*uK.value,s.z).project(cam);const q=Math.hypot((v1.x+1)/2*r.width-(e.clientX-r.left),(1-v1.y)/2*r.height-(e.clientY-r.top));if(q<bd){bd=q;b=s}}if(b)pickF?choose(b):toStation(b)});

$('labels').addEventListener('wheel',e=>{e.preventDefault();ren.domElement.dispatchEvent(new WheelEvent('wheel',e))},{passive:false});

// ---------- панель
const me=new T.Group();{const a=new T.Mesh(new T.SphereGeometry(1.5,18,12),mat(0xffffff)),b=new T.Mesh(new T.ConeGeometry(1.05,2.6,14),mat(0xffffff)),o=new T.Mesh(new T.SphereGeometry(1.8,18,12),new T.MeshBasicMaterial({color:lin(DK),side:T.BackSide}));b.rotation.x=Math.PI;b.position.y=1.4;a.position.y=o.position.y=3.6;me.add(a,b,o);me.visible=false;world.add(me)}
$('modes').innerHTML=[-1,0,1,2].map(l=>`<button data-l="${l}" aria-pressed="false" aria-label="${l<0?'Уся мережа':LN[l]}">${l<0?'Мережа':`<span class="bdg l${l}">M${l+1}</span>`}</button>`).join('');
$('modes').onclick=e=>{const b=e.target.closest('[data-l]');if(b)overview(+b.dataset.l)};$('how').onclick=()=>$('dlg').showModal();$('close').onclick=()=>$('dlg').close();
$('fold').onclick=()=>$('panel').classList.toggle('folded');
const num=v=>String(v).replace('.',','),dep=s=>s.n==='Хрещатик'||s.n==='Майдан Незалежності'?Math.round(s.g-s.y):s.h,depthT=s=>s.fu>1?'≈12 м':s.k==='s'?'на поверхні':s.k==='b'?'над землею':`${num(dep(s))} м`;
const PLACES=[['Арсенальна','Найглибша станція мережі, 105,5 м',()=>toStation(byN('Арсенальна')),0],['Хрещатик і Майдан','Два переходи між лініями',()=>toStation(byN('Хрещатик')),0],['Підйом на 99 метрів','Потягом від Шулявської до Берестейської',()=>startTrip(byN('Шулявська'),byN('Берестейська')),0],['Метро на Виноградар','Дві станції будуються, третя в проєкті',()=>{overlook();go(-7000,60,-4700,6400,V(.35,.8,.75))},2],['Двоярусний тунель','Колії одна над одною після «Мостицької»',()=>{overlook();go(-7035,58,-5470,175,V(.86,.24,.62))},2],['Міст Метро','Арки над Дніпром',()=>{overlook();go(2800,8,510,300,V(.45,.3,1))},0],['Південний міст','Вантовий пілон 135 м',()=>{overlook();go(4640,56,5820,600,V(.5,.3,1))},2]];
const byN=n=>S.find(s=>s.n===n),overlook=()=>{trip=null;endRide(true);line=-1;if(cur){cur=null;select(null)}};
const btn=(id,t,k='')=>`<button class="btn ${k}" data-a="${id}">${t}</button>`;
function select(s){if(s===cur&&s)return;cur=s;endWalk();$('body').scrollTop=0;
 document.querySelectorAll('#modes [data-l]').forEach(b=>b.setAttribute('aria-pressed',s?+b.dataset.l===s.l:+b.dataset.l===line));
 $('nav').innerHTML='';$('facts').hidden=$('rsec').hidden=!s;$('line').hidden=true;
 if(!s){ppl.count=0;flows=[];$('badge').innerHTML='';
  if(line<0){$('name').textContent='Уся мережа';$('text').textContent='Три лінії, 52 станції, 68 км колії на справжній глибині. Пунктиром показано ділянку на Виноградар: дві станції будуються, третя в проєкті.';$('act').innerHTML=btn('trip','Проїхатися потягом','main');$('sh').textContent='Що подивитися';$('stops').className='rows';$('stops').innerHTML=PLACES.map(([a,b,,l],i)=>`<button data-go="${i}"><span class="bdg l${l}" style="flex:none">M${l+1}</span><span>${a}<small>${b}</small></span></button>`).join('')}
  else lineCard();return}
 for(const q of[s,s.hub])if(q&&!q.g3)build(q);
 const L=s.br?LV:LS(s.l),i=L.indexOf(s),b=(x,t,p)=>x?`<button class="ico" data-s="${x.i}" aria-label="${t} станція: ${x.n}" title="${x.n}"><svg viewBox="0 0 24 24"><path d="${p}"/></svg></button>`:'';
 $('nav').innerHTML=b(L[i-1],'Попередня','m15 5-7 7 7 7')+b(L[i+1],'Наступна','m9 5 7 7-7 7');info();
 $('act').innerHTML=btn('from','Поїхати звідси','main')+btn('in',s.k==='s'||s.k==='b'?'На платформу':'Зайти всередину')+(s.k==='s'||s.k==='b'?'':btn('up',upOn?'Під землю':'Що нагорі'));
 $('routes').innerHTML=routesOf(s).map((r,j)=>{const m=r.to?`<span class="bdg l${r.to.l}" style="flex:none">M${r.to.l+1}</span>`:`<span class="no" style="flex:none">${/^Вихід \d/.test(r.t)?r.t.slice(6):'↗'}</span>`,t=r.to?r.t.replace(/^(Короткий|Довгий)? ?[Пп]ерехід: /,(a,b)=>''):r.t.replace(/^Вихід: /,'').replace(/^на /,'На ').replace(/^Вихід \d.*/,streetAt(N[r.p.n[r.p.n.length-1]])||'На вулицю'),L=Math.round(r.p.e.reduce((a,i)=>a+E[i].L,0)/5)*5;return`<button data-r="${j}" aria-pressed="false">${m}<span>${t}${r.to?`<small>${/^Кор/.test(r.t)?'Короткий перехід, ескалатор':/^Дов/.test(r.t)?'Довгий перехід пішки':'Перехід'}</small>`:''}</span><em>${L} м</em></button>`}).join('');$('rsec').hidden=!routesOf(s).length;
 $('sh').textContent=LN[s.l];stopList(s.l);crowd(s)}
function stopList(l){$('stops').className='rows rail';$('stops').style.setProperty('--c',`var(--l${l})`);$('stops').innerHTML=(l===2?[LS(2)[0],VY,...LS(2).slice(1)]:LS(l)).map(x=>`<button data-s="${x.i}"${x.br?' class="brn"':''} aria-pressed="${x===cur}"><i></i>${x.br?'<svg class="brl" viewBox="0 0 26 36" aria-hidden="true"><path d="M24 0C24 20 2 14 2 36"/></svg>':''}<span>${x.n}${x.fu?`<small>${x.fu>1?'проєкт':'будується'}</small>`:''}</span>${x.hub?`<span class="bdg l${x.hub.l}" style="flex:none">M${x.hub.l+1}</span>`:''}<em>${depthT(x)}</em></button>`).join('')}
function stopsOf(l){const q=runs.find(x=>x.r===TR[l][0]);return LS(l).map((s,i)=>({s,d:q.tl[2*i][1]}))}
function lineCard(){const st=stopsOf(line).filter(q=>!q.s.fu),mx=Math.max(...st.map(q=>dep(q.s))),dp=st.filter(q=>dep(q.s)>mx-.5).map(q=>q.s);let g=[0];for(let i=1;i<st.length;i++){const a=st[i-1],b=st[i],v=Math.abs(b.s.y-a.s.y);if(v>g[0])g=[v,a.s,b.s,b.d-a.d]}if(g[2]&&g[2].y<g[1].y)g=[g[0],g[2],g[1],g[3]];
 $('badge').innerHTML=`<span class="bdg l${line}">M${line+1}</span>`;$('name').textContent=LF[line]+' лінія';
 $('facts').hidden=false;$('facts').innerHTML=`<dd class="n">${st.length}<small> станцій</small></dd><dd><b>${num(((st[st.length-1].d-st[0].d)/1000).toFixed(1))} км</b> завдовжки</dd><dd>Найглибше <b>${num(mx)} м</b>, ${dp.map(q=>q.n).join(' і ')}</dd>`;
 $('text').innerHTML=`Найбільший підйом: <b>${g[1].n} → ${g[2].n}</b>, близько ${Math.round(g[0])} м за ${num((g[3]/1000).toFixed(1))} км. Темна стінка на карті показує товщу землі над колією.${line===2?' Пунктиром показано ділянку на Виноградар, що будується.':''}`;
 $('act').innerHTML=btn('all','Проїхати всю лінію','main');$('sh').textContent='Станції та глибина';stopList(line);$('line').hidden=false;drawLine()}
function drawLine(){if(line<0)return;const st=stopsOf(line),r=TR[line][0],w=Math.max(900,$('line').clientWidth||900),h=208,a=st[0].d,b=st[st.length-1].d,px=d=>14+(w-116)*(d-a)/(b-a),P=[];for(let k=0;k<=260;k++){along(r,a+(b-a)*k/260,v1);P.push([px(a+(b-a)*k/260),v1.y,ground(v1.x,v1.z)])}
 const lo=Math.min(...P.map(p=>Math.min(p[1],p[2]))),hi=Math.max(...P.map(p=>Math.max(p[1],p[2]))),py=y=>98-(y-lo)/(hi-lo)*86,pl=i=>P.map(p=>p[0].toFixed(1)+' '+py(p[i]).toFixed(1)).join('L');
 $('line').innerHTML=`<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" role="group" aria-label="Профіль лінії: поверхня землі та колія"><path d="M${P[0][0]} 108L${pl(2)}L${P[260][0]} 108Z" fill="var(--fill2)"/><path d="M${pl(2)}" fill="none" stroke="var(--soft)" stroke-width="1.5"/>${(()=>{const c=P.map(p=>p[0].toFixed(1)+' '+py(p[1]).toFixed(1)),f=st.filter(q=>q.s.fu).length,x0=f?px(st[f].d):-1,j=f?P.findIndex(p=>p[0]>=x0):0,pa=(a,d)=>`<path d="M${a.join('L')}" fill="none" stroke="var(--l${line})" stroke-width="4" stroke-linejoin="round"${d}/>`;return(j?pa(c.slice(0,j+1),' stroke-dasharray="7 5"'):'')+pa(c.slice(j),'')})()}${st.map(({s,d})=>{const x=px(d),y=py(s.y);return`<g data-s="${s.i}" tabindex="0" role="button" aria-label="${s.n}, ${depthT(s)}"><rect x="${x-14}" y="0" width="28" height="${h}" fill="transparent"/><path d="M${x} ${py(ground(s.x,s.z))}V${y}" stroke="var(--soft)" stroke-dasharray="2 3"/><circle cx="${x}" cy="${y}" r="5.5" fill="var(--bg)" stroke="var(--l${line})" stroke-width="3"/><text transform="translate(${x-5} 119) rotate(38)">${s.n.length>17?s.n.replace('Площа Українських Героїв','Пл. Укр. Героїв').replace('Політехнічний інститут','Політех. інститут').replace('Майдан Незалежності','Майдан Незал.'):s.n}</text></g>`}).join('')}</svg>`}
$('line').onclick=e=>{const g=e.target.closest('g[data-s]');if(g)toStation(S[+g.dataset.s])};$('line').onkeydown=e=>{const g=e.target.closest('g[data-s]');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();toStation(S[+g.dataset.s])}};
const lo2=new ResizeObserver(()=>{if(!$('line').hidden)drawLine()});lo2.observe($('scene'));
function info(){const s=cur,dp=Math.round(s.g-s.y),hb=s.n==='Хрещатик'||s.n==='Майдан Незалежності';$('badge').innerHTML=`<span class="bdg l${s.l}">M${s.l+1}</span>`;$('name').textContent=s.n;
 $('facts').innerHTML=`<dd class="n">${s.k==='s'?'0<small> м</small>':s.k==='b'?`+${Math.max(1,-dp)}<small> м</small>`:`${s.fu>1?'≈':''}${num(dep(s))}<small> м</small>`}</dd><dd>${s.k==='s'?'<b>На рівні землі</b>':s.k==='b'?'<b>Над землею</b>, на естакаді':s.fu>1?'<b>Під землею</b>, умовна глибина':s.fu?'<b>Під землею</b>, за проєктом':hb?'<b>Під землею</b>, оцінка моделі':'<b>Під землею</b>, за довідником'}</dd><dd>${s.fu>1?'<b>У проєкті</b>, до 2035 року':s.fu?'<b>Будується</b>, ще не працює':`Відкрита <b>${s.yr}</b> року`}</dd>`;
 const kd={p:'Пілонна станція глибокого закладення: масивні опори ділять її на три зали.',d:'Колонна станція глибокого закладення: три склепіння на рядах колон.',c:'Колонна станція мілкого закладення.',v:'Односклепінна станція: один широкий зал без опор.',l:'Пілонна станція з дуже коротким середнім залом.',s:'Наземна станція під навісом.',b:'Станція на естакаді.'}[s.k];
 $('text').innerHTML=kd+(s.n==='Мостицька'?' Основні конструкції планують завершити у 2027 році. Назва робоча: в опитуванні киян перемогла «Рогозів яр», остаточно вирішує Київрада. Далі до «Варшавської» колії йдуть одна над одною у двоярусному тунелі.':s.n==='Варшавська'?' Дві берегові платформи. Основні конструкції планують завершити у 2027 році. До 2023 року в проєкті називалася «Проспект Правди».':s.br?' Друга черга будівництва, на відгалуженні після «Мостицької». Глибину поки не оприлюднено, у моделі взято 12 м.':'')+(s.fu?' Виходи розставлено приблизно.':'')+(hb?` Довідники розходяться: ${s.n==='Хрещатик'?'60 або 102':'60 або 72'} м.`:'')+(s.hub?` Пересадка на <b>M${s.hub.l+1}</b>: ${s.hub.n}.`:'')}
$('nav').onclick=$('stops').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.go){PLACES[+b.dataset.go][2]();return}toStation(S[+b.dataset.s])};
$('act').onclick=e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.a;if(a==='in'){goIn(cur);return}if(a==='up'){if(upOn)toStation(cur);else{const s=cur;go(s.x,ground(s.x,s.z)+8,s.z,430,sideDir(s).setY(.62));setUp(true)}return}if(a==='all'){const L=LS(line).filter(x=>!x.fu);startTrip(L[0],L[L.length-1])}else openPlan(cur)};
$('routes').onclick=e=>{const b=e.target.closest('button');if(!b)return;trip=null;pickRoute(+b.dataset.r)};
function busy(){document.body.classList.toggle('busy',!!ride||!!route||!!ins)}
function endWalk(){route=null;play=false;me.visible=false;$('walk').hidden=true;busy();document.querySelectorAll('#routes [aria-pressed=true]').forEach(q=>q.setAttribute('aria-pressed',false))}
$('wstop').onclick=()=>{trip=null;const s=cur;endWalk();cur=null;toStation(s)};
function pickRoute(j){const b=$('routes').querySelector(`[data-r="${j}"]`),r=cur.rt[j];if(route===r){endWalk();return}
 route=r;wp=0;play=false;r.r=poly(r.p.n);me.visible=true;$('walk').hidden=false;busy();$('wname').textContent=r.t;$('play').textContent='Пройти';$('pos').value=0;document.querySelectorAll('#routes button').forEach(q=>q.setAttribute('aria-pressed',q===b));said='';say(true)}
let said='';function say(first){const g=steps(route);let i=0;while(i<g.length-1&&g[i+1].from<=wp)i++;const up=g.reduce((s,q)=>s+Math.max(0,q.dy),0),dn=g.reduce((s,q)=>s+Math.max(0,-q.dy),0);
 const h=first&&wp===0?`Близько ${Math.round(route.r.L/10)*10} м шляху${up>1.5?`, ${Math.round(up)} м угору`:''}${dn>1.5?`, ${Math.round(dn)} м униз`:''}.`:g[i].t+(g[i+1]?' Далі: '+g[i+1].t.replace(/<\/?b>/g,'').replace(/^./,c=>c.toLowerCase()):route.to?` Ви на станції «${route.to.n}».`:' Далі вулиця.');if(h!==said){said=h;$('wtext').innerHTML=h}}
$('play').onclick=()=>{if(wp>=route.r.L)wp=0;if(play){play=false;$('play').textContent='Далі';return}along(route.r,wp,v1);const dir=cam.position.clone().sub(ctl.target).normalize();if(dir.y<.35)dir.setY(.35);go(v1.x,v1.y,v1.z,95,dir);play=true;$('play').textContent='Пауза'};
$('pos').oninput=e=>{play=false;$('play').textContent='Далі';wp=e.target.value/1000*route.r.L;say()};
// ---------- маршрут між будь-якими станціями
const lineOf=[0,1,2].map(LS);
const POS=new Map([0,1,2].flatMap(l=>stopsOf(l).map(q=>[q.s,q.d])));
{const q=runs.find(x=>x.r===TV[0]);POS.set(VY,POS.get(MO)-(q.tl[2][1]-q.tl[0][1]))}
function wayTo(a,b){if(a.br)return b===MO?[a,b]:[a,...wayTo(MO,b)];if(b.br)return a===MO?[a,b]:[...wayTo(a,MO),b];if(a.l===b.l){const L=lineOf[a.l],i=L.indexOf(a),j=L.indexOf(b),o=L.slice(Math.min(i,j),Math.max(i,j)+1);return i>j?o.reverse():o}
 const d=new Map([[a,0]]),pr=new Map(),done=new Set();for(;;){let u=null;for(const [s,v] of d)if(!done.has(s)&&(!u||v<d.get(u)))u=s;if(!u||u===b)break;done.add(u);const L=lineOf[u.l],i=L.indexOf(u);for(const [n,w] of[[L[i-1],0],[L[i+1],0],[u.hub,3000]])if(n){const c=d.get(u)+(w||Math.abs(POS.get(n)-POS.get(u))+300);if(!(d.get(n)<=c)){d.set(n,c);pr.set(n,u)}}}
 const o=[b];while(pr.has(o[0]))o.unshift(pr.get(o[0]));return o}
const plural=(n,a,b,c)=>n%10===1&&n%100!==11?a:n%10>1&&n%10<5&&(n%100<12||n%100>14)?b:c;
// планувальник: два поля з пошуком, вибір зі списку або на карті, підсумок маршруту
const PF={from:null,to:null},rtG=new T.Group();world.add(rtG);let pickF=null,pickL=0,hi=0,rows=[],planS=null,planO=null;
const alias=s=>norm(s.n+(s.n==='Мостицька'?' рогозів яр':s.n==='Варшавська'?' проспект правди':'')),tag=s=>s.fu?`<em>${s.br?'проєкт':'будується'}</em>`:'';
function clearRt(){planS=null;pd=0;rtG.children.slice().forEach(m=>{rtG.remove(m);m.geometry.dispose()})}
function planOff(){if($('plan').hidden)return;$('plan').hidden=true;$('panel').classList.remove('planning','picking');pickF=null;clearRt()}
const wide=()=>{if(cam.position.distanceTo(ctl.target)<26000||fly)go(0,20,700,48000,V(-.1,1,.62))};
function openPlan(s){planO=s;line=-1;PF.from=s||null;PF.to=null;$('plan').hidden=false;$('panel').classList.remove('folded');$('panel').classList.add('planning');setPick(s?'to':'from')}
function setPick(f,q){pickF=f;$('panel').classList.toggle('picking',!!f);if(f){const o=PF[f]||PF[f==='from'?'to':'from'];pickL=o?o.l:pickL;clearRt();wide()}
 for(const k of['from','to']){const e=$(k),s=PF[k],on=k===f;e.value=s?s.n:'';e.setAttribute('aria-expanded',on);e.removeAttribute('aria-activedescendant');e.parentNode.classList.toggle('on',on);e.parentNode.style.setProperty('--c',s?`var(--l${s.l})`:'var(--soft)')}
 $('pick').hidden=!f;$('res').hidden=$('pgo').hidden=!!f;
 if(f){hi=-1;listP('');if(!narrow()||q){$(f).focus({preventScroll:true});$(f).select()}}else{if(document.activeElement===$('from')||document.activeElement===$('to'))document.activeElement.blur();result()}}
function listP(q){q=norm(q.trim());const o=PF[pickF==='from'?'to':'from'],me=PF[pickF];$('ptabs').hidden=!!q;
 $('ptabs').innerHTML=[0,1,2].map(l=>`<button type="button" data-l="${l}" aria-pressed="${l===pickL}" aria-label="${LN[l]}"><span class="bdg l${l}">M${l+1}</span>${['Червона','Синя','Зелена'][l]}</button>`).join('');
 rows=q?S.filter(s=>alias(s).includes(q)).sort((a,b)=>alias(a).indexOf(q)-alias(b).indexOf(q)):pickL===2?[VY,...LS(2)]:LS(pickL);
 if(q)hi=Math.max(0,rows.findIndex(s=>s!==o));
 $('pl').className=q?'':'rl';$('pl').style.setProperty('--c',`var(--l${pickL})`);
 $('pl').innerHTML=rows.map((s,i)=>`<li role="option" id="po${i}" data-i="${i}" aria-selected="${s===me}"${s===o?' aria-disabled="true"':''}>${q?`<b class="bdg l${s.l}">M${s.l+1}</b>`:'<i></i>'}<span>${s.n}</span>${s===o?`<em>${pickF==='from'?'куди':'звідки'}</em>`:tag(s)}${s.hub&&!q?`<b class="bdg l${s.hub.l}" title="Пересадка: ${s.hub.n}">M${s.hub.l+1}</b>`:''}</li>`).join('')||'<li class="none">Такої станції немає</li>';
 $('pl').scrollTop=0;mark();if(!q&&me){const e=$('pl').querySelector('[aria-selected=true]');e&&e.scrollIntoView({block:'center'})}}
function mark(sc){[...$('pl').children].forEach((e,i)=>e.classList.toggle('hi',i===hi));if(!pickF)return;const e=$('po'+hi);if(e){$(pickF).setAttribute('aria-activedescendant',e.id);if(sc)e.scrollIntoView({block:'nearest'})}}
function choose(s){const k=pickF,o=k==='from'?'to':'from';if(!s||PF[o]===s)return;PF[k]=s;setPick(PF[o]?null:o)}
$('pl').onmousedown=e=>e.preventDefault();$('pl').onclick=e=>{const l=e.target.closest('[data-i]');if(l)choose(rows[+l.dataset.i])};
$('ptabs').onmousedown=e=>e.preventDefault();$('ptabs').onclick=e=>{const b=e.target.closest('button');if(!b)return;pickL=+b.dataset.l;hi=-1;listP('')};
for(const k of['from','to']){const e=$(k);e.onfocus=()=>{if(pickF!==k)setPick(k,true)};e.onclick=()=>{if(pickF!==k)setPick(k,true)};e.oninput=()=>{if(pickF!==k)pickF=k;hi=-1;listP(e.value)};
 e.onkeydown=v=>{if(v.key==='ArrowDown'||v.key==='ArrowUp'){v.preventDefault();const n=rows.length,o=PF[k==='from'?'to':'from'],d=v.key==='ArrowDown'?1:-1;if(!n)return;if(hi<0&&d<0)hi=0;do hi=(hi+d+n)%n;while(rows[hi]===o&&n>1);mark(true)}
  else if(v.key==='Enter'){v.preventDefault();if(hi>=0)choose(rows[hi])}else if(v.key==='Escape'){v.preventDefault();v.stopPropagation();PF.from&&PF.to?setPick(null):$('pback').click()}
  else if(v.key==='Tab'&&PF.from&&PF.to&&!v.shiftKey&&k==='to')setPick(null)}}
$('swap').onclick=()=>{[PF.from,PF.to]=[PF.to,PF.from];setPick(PF.from&&PF.to?null:PF.from?'to':'from')};
$('pback').onclick=()=>{const s=planO;planOff();s?toStation(s):overview(-1)};
// відрізки без пересадок
function segs(w){const o=[];w.forEach((s,i)=>{const p=w[i-1],g=o[o.length-1];if(!i||p.l!==s.l)o.push([s]);else if(g.length>1&&(g[g.length-2].br&&s.n==='Варшавська'||s.br&&g[g.length-2].n==='Варшавська'))o.push([p,s]);else g.push(s)});return o.filter(g=>g.length>1)}
const gap=(a,b)=>Math.abs(POS.get(a)-POS.get(b));
function result(){const a=PF.from,b=PF.to;if(!a||!b)return;const w=wayTo(a,b),G=segs(w);let km=0,n=0,t=0;G.forEach(g=>g.forEach((s,i)=>{if(i){const d=gap(s,g[i-1]);km+=d;n++;t+=kin(d).T+(i<g.length-1?25:0)}}));const c=G.length-1;t+=c*240;
 $('sum').innerHTML=`<b>≈ ${Math.max(1,Math.round(t/60))} хв</b><span>${n} ${plural(n,'перегін','перегони','перегонів')}, ${num((km/1000).toFixed(1))} км, ${c?`${c} ${plural(c,'пересадка','пересадки','пересадок')}`:'без пересадок'}</span>`;
 $('itin').innerHTML=G.map((g,j)=>{const f=g[0],e=g[g.length-1],L=f.br||e.br?LV:LS(f.l),fw=L.indexOf(e)>L.indexOf(f),fu=g.some(s=>s.fu),T0=L.filter(s=>fu||!s.fu),end=fw?T0[T0.length-1]:T0[0],m=g.slice(1,-1),k=g.reduce((q,s,i)=>q+(i?gap(s,g[i-1]):0),0),d=`${num((k/1000).toFixed(1))} км`,p=G[j-1]&&G[j-1][G[j-1].length-1];
  return(p?`<div class="chg"><svg viewBox="0 0 24 24"><circle cx="13" cy="4.5" r="1.8"/><path d="m9 21 3-6 3 2v4M7 12l3-4 4 1 2 3h3M12 9l-1 6"/></svg><span>${p===f?'Пересадка на іншу платформу':'Пересадка пішки, близько 4 хв'}</span></div>`:'')+
  `<div class="seg" style="--c:var(--l${f.l})"><div class="st">${f.n}<span class="bdg l${f.l}">M${f.l+1}</span></div><div class="mid">Напрямок «${end.n}»${m.length?'':`, 1 перегін, ${d}`}</div>${m.length?`<details><summary>${g.length-1} ${plural(g.length-1,'перегін','перегони','перегонів')}, ${d}<svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg></summary><ul>${m.map(s=>`<li>${s.n}</li>`).join('')}</ul></details>`:''}<div class="st">${e.n}</div></div>`}).join('')+(w.some(s=>s.fu)?`<p class="note">Частина маршруту ще ${w.some(s=>s.br)?'в проєкті':'будується'}: у моделі нею можна проїхатися, у метро поки ні.</p>`:'');
 $('res').scrollTop=0;
 // маршрут на карті
 clearRt();planS=new Set(w);for(const g of G){const v=g.some(s=>s.br),r=v?TV[0]:TR[g[0].l][0],q=v&&runs.find(x=>x.r===r),at=s=>v?q.tl[2*LV.indexOf(s)][1]:POS.get(s),x=at(g[0]),y=at(g[g.length-1]),lo=Math.min(x,y),hh=Math.max(x,y),P=[along(r,lo,V(0,0,0)),...r.p.filter((_,i)=>r.d[i]>lo+1&&r.d[i]<hh-1),along(r,hh,V(0,0,0))],m=mkT(P.flatMap(p=>[p.x,p.z,p.y+BASE]),5+g[0].l,0).m;m.renderOrder=2;rtG.add(m)}
 const xs=w.map(s=>s.x),zs=w.map(s=>s.z),x0=Math.min(...xs),x1=Math.max(...xs),z0=Math.min(...zs),z1=Math.max(...zs),R=Math.max(x1-x0,(z1-z0)*1.35);go((x0+x1)/2,20,(z0+z1)/2+R*.03,Math.min(48000,Math.max(5200,R*2.1+2600)),V(-.1,1,.62))}
$('plan').onsubmit=e=>{e.preventDefault();if(!pickF&&PF.from&&PF.to)startTrip(PF.from,PF.to)};
function startTrip(a,b){planOff();trip={w:wayTo(a,b),i:0};leg(false)}
// i — станція, з якої починається наступний відрізок
function leg(cont){const T=trip,a=T.w[T.i],b=T.w[T.i+1];if(!b){trip=null;toStation(a);return}
 if(a.l===b.l){startRide(a,b,cont);return}
 endRide(true);cur=null;line=-1;select(a);const j=routesOf(a).findIndex(q=>q.to===b);if(j<0){T.i++;leg(false);return}
 pickRoute(j);$('wname').textContent=`Пересадка: ${a.n} → ${b.n}`;$('play').onclick()}
const nextLeg=()=>{const T=trip,same=T.w[T.i+2]&&!(T.w[T.i].br&&T.w[T.i+2].n==='Варшавська'||T.w[T.i+2].br&&T.w[T.i].n==='Варшавська')&&T.w[T.i].l===T.w[T.i+1].l&&T.w[T.i+1].l===T.w[T.i+2].l;T.i++;leg(!!same)};

// ---------- поїздка потягом, вигляд збоку
const VM=18,AC=1,DWELL=3;let speed=2;
$('speeds').innerHTML=[1,2,5,10].map(v=>`<button data-v="${v}" aria-pressed="${v===speed}">×${v}</button>`).join('');
$('speeds').onclick=e=>{const b=e.target.closest('button');if(!b)return;speed=+b.dataset.v;document.querySelectorAll('#speeds button').forEach(q=>q.setAttribute('aria-pressed',q===b))};
const kin=D=>{const v=Math.min(VM,Math.sqrt(D*AC)),ta=v/AC,da=v*v/2/AC,tc=(D-2*da)/v;return{T:2*ta+tc,at(t){t=Math.min(Math.max(t,0),2*ta+tc);return t<ta?[AC*t*t/2,AC*t]:t<ta+tc?[da+v*(t-ta),v]:[D-AC*(2*ta+tc-t)**2/2,AC*(2*ta+tc-t)]}}};
// Потяг: п'ять вагонів із вікнами, дверима й візками
const train=new T.Group(),cars=[];train.visible=false;world.add(train);
for(let i=0;i<5;i++){const g=new T.Group(),b=new Bld(),w=glow(0xffedbe),blue=mat(0x1f55b0,1,.32,.25),door=mat(0x194893,1,.35,.25),dk=mat(0x1b1a1c),yl=mat(0xf7c51e),gr=mat(0x9ba3a8);
 // чотирикутник на боці вагона: точки [z,y]
 const quad=(x,q,m)=>{const o=b.k(m),n=o.p.length/3;q.forEach(([z,y])=>o.p.push(x,y,z));o.i.push(n,n+1,n+2,n,n+2,n+3)};
 b.box(V(0,2.1,0),2.7,2.3,18.8,0,1,blue);b.sweep([V(0,3.2,-9.4),V(0,3.2,9.4)],arc(1.35,0,0,0,180,.5,10),gr);b.sweep([V(0,3.2,-9.4),V(0,3.2,-9.39)],arc(1.35,0,0,0,180,.5,10),gr);
 for(const e of[-9.4,9.4]){const o=b.k(gr),n=o.p.length/3;arc(1.35,0,0,0,180,.5,10).forEach(([u,v])=>o.p.push(u,3.2+v,e));for(let k=1;k<10;k++)o.i.push(n,n+k,n+k+1)}
 b.box(V(0,.85,0),2.3,.35,18.2,0,1,dk);
 for(const sd of[-1,1]){const D=[-6.9,-2.3,2.3,6.9],x=1.36*sd,x2=1.395*sd,x3=1.42*sd;
  D.forEach((z,k)=>{b.box(V(x,2.08,z),.04,2.05,1.3,0,1,door);for(const u of[-.33,.33])b.box(V(x2,2.6,z+u),.03,.8,.46,0,1,w);b.box(V(x2,2.08,z),.04,2.05,.04,0,1,dk);
   // смуга перехрещується на дверях
   for(const f of[1,-1])quad(x3,[[z-.8,1.75-f*.42-.07],[z-.8,1.75-f*.42+.07],[z+.8,1.75+f*.42+.07],[z+.8,1.75+f*.42-.07]],yl);
   if(k<3)for(const u of[-.82,.82])b.box(V(x2,2.6,z+2.3+u),.03,.8,1.35,0,1,w)});
  for(const [a,c] of[[-9.4,-7.7],[-6.1,-3.1],[-1.5,1.5],[3.1,6.1],[7.7,9.4]]){quad(x3,[[a,1.68],[a,1.82],[c,1.82],[c,1.68]],yl)}
  for(let k=0;k<6;k++)b.box(V(1.41*sd,2.45+(k%2)*.08,[-5.2,-3.9,-.7,.9,4,5.3][k]),.03,.5,.36,0,1,dk)}
 for(const z of[-6.3,6.3]){b.box(V(0,.45,z),2.1,.55,3.4,0,1,dk);for(const u of[-1.05,1.05])for(const x of[-1,1])b.box(V(x,.42,z+u),.25,.8,.8,0,1,mat(0x55565a))}
 const face=(e,head)=>{for(const x of[-.88,0,.88])b.box(V(x,2.62,e*9.42),x?.78:.62,.95,.05,0,1,dk);b.box(V(0,1.75,e*9.43),2.7,.14,.05,0,1,yl);for(const x of[-.85,.85])b.box(V(x,1.3,e*9.45),.36,.26,.06,0,1,glow(head?0xffffff:0xff2a1c))};
 if(i===4)face(1,true);if(i===0)face(-1,false);
 b.done(g,true);train.add(g);cars.push(g)}
{const c=new T.Mesh(new T.ConeGeometry(2.3,22,18,1,true),new T.MeshBasicMaterial({color:lin(0xfff2b8),transparent:true,opacity:.3,depthWrite:false,side:T.DoubleSide}));c.rotation.x=-Math.PI/2;c.position.set(0,1.5,20.4);cars[4].add(c)}
const placeTrain=(r,s)=>cars.forEach((g,i)=>{const c=s+(i-2)*19.2;along(r,c-6.3,v1);along(r,c+6.3,v2);g.position.copy(v1).add(v2).multiplyScalar(.5);g.lookAt(v2.x,v2.y*uK.value,v2.z);g.position.y+=.05;if(uK.value===1)g.lookAt(v2)});
function startRide(a,b,cont){
 const vy=a.br||b.br,RW=vy?TV:TR[a.l],L=vy?LV:LS(a.l),i=L.indexOf(a),j=L.indexOf(b),fw=j>i,q=runs.find(x=>x.r===RW[fw?0:1]),stop=n=>q.tl[2*(fw?n:L.length-1-n)][1],s0=stop(i),s1=stop(j);
 if(ride)world.remove(ride.g),ride.g.traverse(o=>o.geometry&&o.geometry.dispose());
 endWalk();
 for(const x of[a,a.hub,b,b.hub])if(x&&!x.g3)build(x);
 const g=new T.Group(),D0=s1-s0,pts=[],h=V(0,0,0),h2=V(0,0,0);
 for(let k=0;k<=160;k++){along(q.r,s0+D0*k/160,h);pts.push([h.x,h.y,h.z,ground(h.x,h.z)])}
 // кільця тунелю та шпали, щоб було видно рух
 const ring=[],tie=[],oth=RW[fw?1:0],near2=p=>{let bd=1e9,b0=0;for(let s=0;s<oth.L;s+=3){along(oth,s,v1);const d=(v1.x-p.x)**2+(v1.z-p.z)**2;if(d<bd){bd=d;b0=s}}return b0},e0=near2(pts[0].length?V(pts[0][0],0,pts[0][2]):h),e1=near2(V(pts[160][0],0,pts[160][2]));
 for(const [rr,f,t] of[[q.r,s0-90,s1+90],[oth,Math.min(e0,e1)-90,Math.max(e0,e1)+90]]){let n=0;for(let s=f;s<t;s+=1.5){if(s<0||s>rr.L-2)continue;along(rr,s,h);along(rr,s+2,h2);if(ground(h.x,h.z)-h.y<=6.4||a.l===2&&h.x>3585&&h.x<5417&&h.z>5600)continue;tie.push([h.clone(),h2.clone()]);if(++n%6===0&&!(a.l===2&&h.z<-5250&&h.z>(vy?-5560:-6000)&&h.x<-6850&&h.x>-7110)&&S.every(x=>x.l!==a.l||Math.hypot(x.x-h.x,x.z-h.z)>x.L/2+6))ring.push([h.clone(),h2.clone()])}}
 const inst=(geo,m,list,dy)=>{const im=new T.InstancedMesh(geo,m,list.length);list.forEach(([p,n],k)=>{dum.scale.set(1,1,1);dum.position.copy(p);dum.lookAt(n);dum.position.y+=dy;dum.updateMatrix();im.setMatrixAt(k,dum.matrix)});im.frustumCulled=false;g.add(im)};
 if(ring.length){inst(new T.TorusGeometry(2.95,.13,6,28),mat(0xa9a39a),ring,1.6);const lp=ring.filter((_,i)=>i%2===0);const gl=new T.BoxGeometry(.18,.14,1.3);gl.translate(-2.35,1.75,0);inst(gl,glow(0xffe9c0),lp,1.6);const g2=new T.BoxGeometry(.18,.14,1.3);g2.translate(2.35,1.75,0);inst(g2,glow(0xffe9c0),lp,1.6)}if(tie.length)inst(new T.BoxGeometry(2.5,.16,.28),mat(0x8d887d),tie,.02);
 // смуга землі над колією
 {const n=Math.ceil(D0/30),M=9,pos=[],idx=[];for(let k=-6;k<=n+6;k++){const s=s0+D0*k/n;along(q.r,s,h);along(q.r,s-15,v1);along(q.r,s+15,v2);v2.sub(v1).setY(0).normalize();const e=pos.length/3;for(let m=0;m<M;m++){const o=(m/(M-1)-.5)*260,x=h.x-v2.z*o,z=h.z+v2.x*o;pos.push(x,ground(x,z),z);if(m&&k>-6)idx.push(e+m-1,e+m,e+m-1-M,e+m,e+m-M,e+m-1-M)}}
  const w=new T.BufferGeometry();w.setAttribute('position',new T.Float32BufferAttribute(pos,3));w.setIndex(idx);w.computeVertexNormals();const m=new T.Mesh(w,rideLand);m.renderOrder=-2;g.add(m)}
 world.add(g);train.visible=true;
 ride={a,b,q,s0,s1,D:D0,K:kin(D0),t:0,go:true,g,pts,L,j,fw,yaw:null,c:V(0,0,0),said:''};
 $('ride').hidden=false;busy();$('rname').textContent=`${a.n} → ${b.n}`;{const n=trip?trip.w.length-2-trip.i:0,e=trip&&trip.w[trip.w.length-1];ride.more=n>0?` · до станції ${e.n} ще ${n} ${plural(n,'відрізок','відрізки','відрізків')}`:'';$('onl').hidden=!!trip}$('go').textContent='Пауза';$('rpos').value=0;drawProf();
 if(cur!==a){cur=null;select(a)}
 rideAt();if(!cont){along(q.r,s0-20,v1);along(q.r,s0+20,v2);const hx=v2.x-v1.x,hz=v2.z-v1.z,l=Math.hypot(hx,hz);const c=ride.c;go(c.x,c.y+11,c.z,cam.aspect<.9?84:112,V(-hz/l+hx/l*.12,.3,hx/l+hz/l*.12))}}
const rideLand=new T.MeshLambertMaterial({color:lin(0x8d8a80),side:T.DoubleSide,transparent:true,opacity:.2,depthWrite:false});
const yawAt=(r,s)=>{along(r,s-25,v1);along(r,s+25,v2);return Math.atan2(v2.x-v1.x,v2.z-v1.z)};
const openAir=(l,c)=>l===2&&c.z>5600&&c.x>3623&&c.x<5379||l===0&&c.x>2352&&c.x<2700,bump=(a,b,c,d,x)=>sm(a,b,x)*(1-sm(c,d,x)),liftAt=(l,c)=>l===2&&c.z>5500?Math.max(bump(3520,3630,3760,3860,c.x),bump(5235,5320,5380,5480,c.x),.72*bump(3630,3760,5320,5450,c.x)):l===0&&c.x>2200&&c.x<3600?Math.max(bump(2290,2345,2380,2430,c.x)*.6,.72*bump(2430,2560,3250,3450,c.x)):0;
function rideAt(){const R=ride,[d,v]=R.K.at(R.t-DWELL),s=R.s0+d;placeTrain(R.q.r,s);along(R.q.r,s,R.c);R.d=d;R.y=yawAt(R.q.r,s);
 along(R.q.r,s-10,v1);along(R.q.r,s+10,v2);const gr=(v2.y-v1.y)/Math.max(1,Math.hypot(v2.x-v1.x,v2.z-v1.z))*1000,cov=ground(R.c.x,R.c.z)-R.c.y,g=Math.round(Math.abs(gr));
 const at=R.t<DWELL?`<b>Відправлення</b>`:d>=R.D-.5?`<b>Прибули на станцію «${R.b.n}»</b>`:d>R.D-190?`<b>Прибуває на станцію</b>`:R.a.l===2&&onPB(R.c)?'<b>На Південному мосту</b>':R.a.l===0&&onMB(R.c)?'<b>На мосту Метро</b>':openAir(R.a.l,R.c)&&cov>-2?'<b>У виїмці біля порталу</b>':cov>4?'<b>У тунелі</b>':cov<-3?'<b>На мосту або естакаді</b>':'<b>Просто неба</b>';
 const ov=R.a.l===2&&onPB(R.c)||R.a.l===0&&onMB(R.c),txt=`<span><b>${Math.round(v*3.6)} км/год</b>швидкість</span><span><b>${ov?Math.round(R.c.y-WL)+' м':cov>4||cov>1&&openAir(R.a.l,R.c)?Math.round(cov)+' м':cov<-3?Math.round(-cov)+' м':'0 м'}</b>${ov?'над водою':cov>1&&openAir(R.a.l,R.c)?'нижче землі':cov>4?'під землею':cov<-3?'над землею':'рівень землі'}</span><span><b>${g<3?'0':g} ‰</b>${g<3?'рівна колія':gr>0?'підйом':'спуск'}</span><span><b>${num((Math.max(0,R.D-d)/1000).toFixed(1))} км</b>до зупинки</span>`;$('dest').innerHTML=at.replace(/<\/?b>/g,'')+(R.a.fu||R.b.fu?R.a.br||R.b.br?' · ділянка в проєкті':' · ділянка будується':'')+(R.more||'');
 if(txt!==R.said){R.said=txt;$('read').innerHTML=txt}
 const m=$('mark');if(m&&R.px){m.setAttribute('transform',`translate(${R.px(d).toFixed(1)} ${R.py(R.c.y).toFixed(1)}) rotate(${(-Math.atan2(R.py(v1.y)-R.py(v2.y),R.px(20)-R.px(0))*180/Math.PI).toFixed(1)})`)}}
function drawProf(){const R=ride;if(!R)return;const e=$('prof'),w=e.clientWidth,h=e.clientHeight||92;if(!w)return;const ys=R.pts.flatMap(p=>[p[1],p[3]]),lo=Math.min(...ys)-6,hi=Math.max(...ys)+4,px=d=>14+(w-28)*d/R.D,py=y=>h-22-(h-30)*(y-lo)/(hi-lo);R.px=px;R.py=py;
 const n=R.pts.length-1,P=k=>R.pts.map((p,i)=>`${px(R.D*i/n).toFixed(1)} ${py(p[k]).toFixed(1)}`).join('L'),el=x=>Math.round(x.y+BASE);
 e.innerHTML=`<path d="M0 ${h}L0 ${py(R.pts[0][3])}L${P(3)}L${w} ${py(R.pts[n][3])}L${w} ${h}Z" fill="var(--fill2)"/><path d="M${P(3)}" fill="none" stroke="var(--soft)" stroke-width="1.5"/><path d="M${P(1)}" fill="none" stroke="var(--l${R.a.l})" stroke-width="4" stroke-linecap="round"/><circle cx="${px(0)}" cy="${py(R.pts[0][1])}" r="6" fill="var(--bg)" stroke="var(--l${R.a.l})" stroke-width="3"/><circle cx="${px(R.D)}" cy="${py(R.pts[n][1])}" r="6" fill="var(--bg)" stroke="var(--l${R.a.l})" stroke-width="3"/><text x="14" y="${h-6}">${w<520?'':R.a.n+', '}${el(R.a)} м над рівнем моря</text><text x="${w-14}" y="${h-6}" text-anchor="end">${w<520?'':R.b.n+', '}${el(R.b)} м</text><g id="mark"><rect x="-13" y="-5" width="26" height="10" rx="3" fill="#1f55b0" stroke="var(--bg)" stroke-width="1.5"/><path d="M-12 1.5H12" stroke="#f7c51e" stroke-width="2"/></g>`;R.said=''}
const po=new ResizeObserver(()=>{drawProf();if(ride)rideAt()});po.observe($('prof'));
function endRide(quiet){if(!ride)return;const s=ride.d>ride.D/2?ride.b:ride.a;world.remove(ride.g);ride.g.traverse(o=>o.geometry&&o.geometry.dispose());ride=null;train.visible=false;$('ride').hidden=true;busy();cur=null;if(!quiet)toStation(s)}
$('stop').onclick=()=>{trip=null;endRide()};
$('skip').onclick=()=>{const R=ride,T1=R.K.T+DWELL;if(R.t<T1-12){R.t=T1-12;R.go=true;$('go').textContent='Пауза';rideMove()}};
const nextOf=R=>R.L[R.j+(R.fw?1:-1)];
$('go').onclick=()=>{const R=ride,end=R.t>=R.K.T+DWELL;if(end){if(trip&&trip.i<trip.w.length-2){nextLeg();return}trip=null;const n=nextOf(R);n?startRide(R.b,n,true):startRide(R.b,R.a);return}R.go=!R.go;$('go').textContent=R.go?'Пауза':'Їхати'};
$('rpos').oninput=e=>{ride.go=false;ride.t=e.target.value/1000*(ride.K.T+DWELL);$('go').textContent='Їхати';rideMove();};
function rideMove(){const R=ride,o=R.c.clone();rideAt();if(!fly){const y=R.y,dy=R.yaw===null?0:Math.atan2(Math.sin(y-R.yaw),Math.cos(y-R.yaw));v1.copy(R.c).sub(o);v1.y*=uK.value;ctl.target.add(v1);cam.position.add(v1);if(dy){v2.copy(cam.position).sub(ctl.target).applyAxisAngle(UP3,dy);cam.position.copy(ctl.target).add(v2)}{const n=liftAt(R.a.l,R.c),dl=n-(R.lift||0);if(Math.abs(dl)>1e-4){v2.copy(cam.position).sub(ctl.target);const m=v2.length(),e=Math.asin(v2.y/m),e2=Math.min(1.35,Math.max(.02,e+dl*.85)),h=Math.hypot(v2.x,v2.z)||1;v2.set(v2.x/h*Math.cos(e2)*m,Math.sin(e2)*m,v2.z/h*Math.cos(e2)*m);cam.position.copy(ctl.target).add(v2)}R.lift=n}}R.yaw=R.y;
 if(R.d>R.D/2&&cur!==R.b){cur=R.b;crowd(R.b)}}
const UP3=V(0,1,0);
function tick(dt){const R=ride;if(!R.go||fly)return;const T1=R.K.T+DWELL;R.t+=dt*speed;rideMove();$('rpos').value=Math.min(1000,R.t/T1*1000);
 if(R.t>=T1&&trip&&trip.i<trip.w.length-2){if(R.t>=T1+4)nextLeg();return}
 if(R.t>=T1){const n=nextOf(R);if($('on').checked&&n){if(R.t>=T1+4)startRide(R.b,n,true)}else{R.go=false;R.t=T1;$('go').textContent=n?'Далі':'Назад'}}}
// пошук
let on=0;const norm=s=>s.toLowerCase().replace(/[’'ʼ«»]/g,'');
function hits(){const q=norm($('q').value.trim());return q?S.filter(s=>norm(s.n+(s.n==='Мостицька'?' рогозів яр':s.n==='Варшавська'?' проспект правди':'')).includes(q)).sort((a,b)=>norm(a.n).indexOf(q)-norm(b.n).indexOf(q)).slice(0,8):[]}
function draw(){const h=hits();$('list').innerHTML=h.map((s,i)=>`<li><button data-s="${s.i}" class="${i===on?'on':''}"><span class="bdg l${s.l}">M${s.l+1}</span>${s.n}</button></li>`).join('')||($('q').value.trim()?'<li style="padding:10px">Такої станції немає</li>':'')}
$('q').oninput=()=>{on=0;draw()};$('q').onkeydown=e=>{const h=hits();if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();on=(on+(e.key==='ArrowDown'?1:-1)+h.length)%(h.length||1);draw()}else if(e.key==='Enter'&&h[on])pick(h[on]);else if(e.key==='Escape'){$('q').value='';draw()}};
$('list').onclick=e=>{const b=e.target.closest('button');if(b)pick(S[+b.dataset.s])};
function pick(s){$('q').value='';draw();$('q').blur();toStation(s)}

// ---------- усередині станції, на рівні очей
function goIn(s){if(route)endWalk();trip=null;planOff();setUp(false);if(ride)endRide(true);if(cur!==s)select(s);if(!s.g3)build(s);fly=null;const o=s.in,r=TR[s.l],L=s.br?LV:LS(s.l),side=s.k==='c'&&s.side||s.k==='b'&&s.side,stops=(s.br?TV:r).map((q,k)=>{const x=runs.find(a=>a.r===q),i=L.indexOf(s);return x.tl[2*(k?L.length-1-i:i)][1]});
 ins={s,z:-s.L/2+9,zt:-s.L/2+12,t:0,tt:0,yaw:0,yt:0,pitch:-.02,mid:(o||s.sf||{}).mid||0,lane:o?o.lane:side?5.4:s.W/2-1.6,side,open:o&&o.open,trk:s.br?TV:r,stops,t0:performance.now()/1000+2.5,k:0,w:null,d:0,dt:0,ex:s.k==='s'||s.k==='b'?[null,null]:[exitAt(s,-1),exitAt(s,1)]};setV(KMH.WU,hallV(s));setH([s]);if(side){ins.t=ins.tt=ins.lane;ins.ln=1}else{ins.ln=0;ins.t=ins.tt=ins.mid}
 ctl.enabled=false;document.body.classList.add('inside');$('ins').hidden=false;busy();$('iname').textContent=s.n;$('ilane').innerHTML=(side?[[1,'Платформа 1'],[-1,'Платформа 2']]:[[-1,'Ліворуч'],[0,'Центр'],[1,'Праворуч']]).map(([v,t])=>`<button type="button" data-v="${v}" aria-pressed="${v===ins.ln}">${t}</button>`).join('');cam.fov=narrow()?74:62;cam.updateProjectionMatrix();inBar()}
function leaveIn(){if(!ins)return;endCorr();KMH.WU.uVn.value=0;KMH.HU.uHn.value=0;ins=null;ctl.enabled=true;train.visible=false;document.body.classList.remove('inside');$('ins').hidden=true;busy();cam.fov=34;cam.updateProjectionMatrix();mat(GL,.12).opacity=.12;mat(0xe8cf9c,.12).opacity=.12}
const zLim=k=>{const o=ins.s.in,m=ins.s.L/2-2.5;return o&&!ins.ln?Math.min(m,(k?o.cE[1]:o.cE[0])-1):m};
const inZ=d=>{if(!ins)return;if(ins.w){const c=Math.cos(ins.yaw)<0?-1:1;ins.auto=false;ins.dt+=d*c;if(ins.dt<0){inHall();return}ins.dt=Math.min(ins.w.L,ins.dt);inBar();return}const c=Math.cos(ins.yaw)<0?-1:1,z=ins.zt+d*c,a=-zLim(0),b=zLim(1);if(z<a||z>b){const k=z>b?1:0,x=ins.ex[k];if(x&&x.p&&(!ins.side||x.t*ins.t>0)&&Math.abs(ins.z-(k?b:a))<1.2){inWay(k);return}}ins.zt=Math.max(a,Math.min(b,z));inBar()},inBar=()=>{const I=ins;$('ipos').value=I.w?I.dt/I.w.L*1000:(I.zt/(I.s.L-5)+.5)*1000;$('iup').hidden=!I.w&&!I.ex.some(x=>x&&x.p);$('iup').textContent=I.w?'Назад у залу':'До виходу';$('ilane').hidden=!!I.w;$('iname').textContent=I.w?I.ex[I.k].to?`Перехід на «${I.ex[I.k].to}»`:`${I.s.n}: до вулиці`:I.s.n};
// шлях від торця залу до вулиці проходами, сходами й ескалаторами
// ---- суцільний коридор уздовж шляху: одна оболонка із заокругленими поворотами замість окремих труб
const setV=(U,L)=>{const n=Math.min(16,L.length);for(let i=0;i<n;i++){const [a,b,w,h,r,m=.07]=L[i];U.uVa.value[i].set(a.x,a.y,a.z,w/2);U.uVb.value[i].set(b.x,b.y,b.z,h);U.uVr.value[i].set(r,m)}U.uVn.value=n};
const setH=L=>{const q=L.filter(s=>s&&s.in);q.slice(0,2).forEach((s,i)=>{const h=s.in.sh;KMH.HU.uHa.value[i].set(s.x,s.y,s.z,h.k);KMH.HU.uHb.value[i].set(s.ux,s.uz,h.z[0],h.z[1]);KMH.HU.uHc.value[i].set(h.out,h.PI_,h.PO_,h.SP);KMH.HU.uHd.value[i].set(h.rc,h.Lh,h.Lh,0)});KMH.HU.uHn.value=Math.min(2,q.length)};
const secW=e=>e.k===2?[e.ln*1.7+.7,1.9,1.75]:e.k===1?[3,1.75,1.35]:[3.6,1.75,1.35],inHallE=e=>e.v||own.has(e.a)&&own.get(e.a)===own.get(e.b);
// сходи, що спускаються просто в залу: у склепінні для них отвір
function hallV(s){const L=[];E.forEach(e=>{if(inHallE(e)||e.k===0&&N[e.a].y===N[e.b].y&&0)return;for(const n of[e.a,e.b])if(own.get(n)===s.i){const a=N[e.a],b=N[e.b],w=secW(e);L.push([a,b,...w,e.k?-.2:.07]);break}});return L}
function endCorr(){const I=ins;if(!I||!I.cg)return;world.remove(I.cg);I.cg.traverse(o=>o.geometry&&o.geometry.dispose());for(let i=escL.length-1;i>=I.ce;i--)escL.splice(i,1);I.cg=null;I.hb=null;for(const z of zones)z[1].hideB([]);XV.uVn.value=0;setV(KMH.WU,hallV(I.s));setH([I.s])}
// шлях, що перетинає сам себе, залу або надто крутий, замінюємо простими сходами вперед
function bad(p,e,s){const h=s.in.sh,sg=[];for(let i=0;i<e.length;i++)if(e[i]){const a=p[i],b=p[i+1],l=Math.hypot(b.x-a.x,b.z-a.z);if(l>.6)sg.push([a,b,secW(e[i])[0]/2,e[i],l])}
 for(const [a,b,w,x,l] of sg)if(x.k!==2&&b.y-a.y>2&&(b.y-a.y)/l>1)return 1;
 if(!h.k||h.k===2)for(const [a,b,,x] of sg)for(let j=0;j<=12;j++){const v=v1.copy(a).lerp(b,j/12),z=Math.abs((v.x-s.x)*s.ux+(v.z-s.z)*s.uz),t=Math.abs(-(v.x-s.x)*s.uz+(v.z-s.z)*s.ux);if(z<h.Lh-.9&&t<h.out&&v.y<s.y+h.SP+1.2)return 1}
 for(let i=0;i<sg.length;i++)for(let j=i+1;j<sg.length;j++){const A=sg[i],B=sg[j];for(let a=0;a<=10;a++)for(let b=0;b<=10;b++){const P=v1.copy(A[0]).lerp(A[1],a/10),Q=v2.copy(B[0]).lerp(B[1],b/10);let path=(1-a/10)*A[4]+b/10*B[4];for(let k=i+1;k<j;k++)path+=sg[k][4];if(path>9&&Math.hypot(P.x-Q.x,P.z-Q.z)<A[2]+B[2]-.3&&Math.abs(P.y-Q.y)<3.1)return 1}}return 0}
function plain(p,e,s,f){let i=e.length-1;while(i>=0&&!(e[i]&&e[i].k===2))i--;let c,dx,dz;if(i>=0){c=p[i+1];dx=c.x-p[i].x;dz=c.z-p[i].z;const l=Math.hypot(dx,dz);dx/=l;dz/=l;c.y=Math.min(c.y,meshY(c.x,c.z)-3.7);p.length=i+2;e.length=i+1}else{const a=s.at(f*(s.in.sh.Lh-.3),0);c=V(a.x,s.y,a.z);dx=s.ux*f;dz=s.uz*f;p.length=1;p.push(c);e.length=0;e.push(null)}
 const add=(l,y,k)=>{c=V(c.x+dx*l,y,c.z+dz*l);p.push(c);e.push({k,a:-1,b:-1,ln:1})};let H=meshY(c.x,c.z);if(i<0&&H-c.y<=5.6)add(1,c.y,0);else{if(H-c.y>5.6){const y=Math.min(H,meshY(c.x+dx*16,c.z+dz*16))-3.8;add((y-c.y)*1.85,y,1)}add(6,c.y,0)}
 const zc=(zones.find(z=>z[0]===s)||[])[1];for(const g of[0,.79,-.79,1.57,-1.57]){const C=Math.cos(g),S=Math.sin(g),u=dx*C-dz*S,v=dx*S+dz*C,L=(H-c.y)*1.85;if(!zc||[L-3,L,L+3,L+6,L+10].every(k=>zc.free(c.x+u*k,c.z+v*k,.5))){dx=u;dz=v;break}}
 const y0=c.y;let l=(meshY(c.x,c.z)-y0)*1.85;for(let k=0;k<4;k++)l=(meshY(c.x+dx*l,c.z+dz*l)-y0)*1.85;add(l,meshY(c.x+dx*l,c.z+dz*l)+.06,1)}
function corridor(r){const I=ins,s=I.s,es=r.e,P=r.p,g=new T.Group(),o=V(s.x,s.y,s.z),b=new Bld(),bw=new Bld();I.ce=escL.length;
 const same=n=>P[n-1].distanceTo(P[n])<.05,p=[P[0].clone()],e=[];for(let i=1;i<P.length;i++)if(!same(i)){p.push(P[i].clone());e.push(es[i-1]&&!inHallE(es[i-1])?es[i-1]:null)}
 if(X.has(I.xn)&&!s.side&&bad(p,e,s))plain(p,e,s,I.k?1:-1);
 if(s.side&&e.length>1&&e[1]&&p.length>2){const f=I.k?1:-1;const w=V(p[1].x+s.ux*f*3.2,p[1].y,p[1].z+s.uz*f*3.2);p.splice(2,0,w);e.splice(1,0,{k:0,a:-1,b:-1,ln:1});const q=p[3];if(q){q.x+=s.ux*f*3.2;q.z+=s.uz*f*3.2}if(p[1].y<s.y+.5)for(let i=3;i<p.length-1;i++)if(e[i-1]&&e[i]&&p[i].y>s.y+1.5)p[i].up=1}
 // розворот сходів: проміжний майданчик збоку, щоб верхній марш не йшов крізь нижній
 for(let i=1;i<p.length-1;i++){const a=p[i-1],c=p[i],n=p[i+1],E1=e[i];if(!E1||E1.k===2)continue;const l0=Math.hypot(c.x-a.x,c.z-a.z),l1=Math.hypot(n.x-c.x,n.z-c.z);if(l0<1.5||l1<1.5)continue;const ux=(c.x-a.x)/l0,uz=(c.z-a.z)/l0,dt=(ux*(n.x-c.x)+uz*(n.z-c.z))/l1;if(dt>-.55)continue;const cr=ux*(n.z-c.z)-uz*(n.x-c.x),g=cr>=0?1:-1,of=e[i-1]?(secW(e[i-1])[0]+secW(E1)[0])/2+.5:3.4,w=V(c.x-uz*of*g,c.y,c.z+ux*of*g);if(e[i-1]){p.splice(i+1,0,w);e.splice(i,0,{k:0,a:-1,b:-1,ln:1});i++}else{const m=V(c.x+uz*3.4*g,c.y,c.z-ux*3.4*g);m.x+=ux*.6;m.z+=uz*.6;p.splice(i,0,m);e.splice(i,0,null);i++}}
 // перехід під самою землею опустити, щоб стеля не стирчала з асфальту
 for(let i=1;i<p.length-1;i++)if(e[i-1]&&e[i])p[i].y=p[i].up?Math.max(p[i].y,Math.min(s.y+3.75,meshY(p[i].x,p[i].z)-3.2)):Math.min(p[i].y,meshY(p[i].x,p[i].z)-3.7);
 // вихід на вулицю: довести сходи до рівня землі
 const out=X.has(I.xn);let G=1e6,nx=null;
 if(out){{const m=p.length-1,q=p[m],a=p[m-1],le=e[m-1];if(le&&le.k===0){const D=Math.hypot(q.x-a.x,q.z-a.z),gy=meshY(q.x,q.z)+.06,dh=gy-a.y,nd=dh*1.85;if(dh>.4){if(D>nd+1.5){const w=V(q.x-(q.x-a.x)/D*nd,a.y,q.z-(q.z-a.z)/D*nd);p.splice(m,0,w);e.splice(m,0,{k:1,a:-1,b:-1,ln:1})}else if(dh/D<.9){e[m-1]={...le,k:1,src:le};q.y=gy}}}}
 const m=p.length-1,q=p[m],a=p[m-1];let dx=q.x-a.x,dz=q.z-a.z,l=Math.hypot(dx,dz);if(l<.3&&m>1){dx=q.x-p[m-2].x;dz=q.z-p[m-2].z;l=Math.hypot(dx,dz)}dx/=l||1;dz/=l||1;const gy=meshY(q.x,q.z)+.06,le=e[m-1],sl=Math.abs(gy-a.y)/(Math.hypot(q.x-a.x,q.z-a.z)||1);
  if(Math.abs(gy-q.y)>.03){if(le&&le.k===1&&sl<.92||Math.abs(gy-q.y)<.35)q.y=gy;else{const k=Math.abs(gy-q.y)*1.85+.5,w=V(q.x+dx*k,0,q.z+dz*k);w.y=meshY(w.x,w.z)+.06;p.push(w);e.push({k:1,a:-1,b:-1,ln:1})}}
  nx=p[p.length-1];G=nx.y;let zc=(zones.find(z=>z[0]===s)||[])[1],best=[dx,dz];if(zc)for(const f of[0,.5,-.5,1,-1,1.57,-1.57,2.2,-2.2]){const c=Math.cos(f),S=Math.sin(f),u=dx*c-dz*S,v=dx*S+dz*c;if([2,4,6,8,10,12,14,17,20].every(k=>zc.free(nx.x+u*k,nx.z+v*k,-3))){best=[u,v];break}}
  for(const k of[2,5,9]){const w=V(nx.x+dx*2+best[0]*(k-2),0,nx.z+dz*2+best[1]*(k-2));w.y=meshY(w.x,w.z)+.1;p.push(w);e.push(null)}}
 // заокруглити повороти
 const q=[p[0]],qe=[];for(let i=1;i<p.length;i++){const a=p[i-1],c=p[i],n=p[i+1],E0=e[i-1],E1=e[i];if(n&&E0&&E1){const l0=Math.hypot(c.x-a.x,c.z-a.z),l1=Math.hypot(n.x-c.x,n.z-c.z),dot=((c.x-a.x)*(n.x-c.x)+(c.z-a.z)*(n.z-c.z))/((l0*l1)||1);if(dot<.985&&l0>.4&&l1>.4){const L0=Math.min(E0.k===2?.5:3,l0*.45),L1=Math.min(E1.k===2?.5:3,l1*.45),A=c.clone().lerp(a,L0/l0),B=c.clone().lerp(n,L1/l1);q.push(A);qe.push(E0);for(let j=1;j<=8;j++){const t=j/8,u=A.clone().multiplyScalar((1-t)**2).addScaledVector(c,2*t*(1-t)).addScaledVector(B,t*t);q.push(u);qe.push({...((t<=.5)?E0:E1),bend:1,src:(t<=.5)?E0:E1})}continue}}q.push(c);qe.push(E0)}
 I.dbgp=p.map((v,i)=>{const f=e[i];return[((v.x-s.x)*s.ux+(v.z-s.z)*s.uz).toFixed(1),(-(v.x-s.x)*s.uz+(v.z-s.z)*s.ux).toFixed(1),(v.y-s.y).toFixed(1),f?f.k:'-',(meshY(v.x,v.z)-s.y).toFixed(1)].join(' ')});r.p=q;r.e=qe;r.d=[0];for(let i=1;i<q.length;i++)r.d.push(r.d[i-1]+q[i].distanceTo(q[i-1]));r.L=r.d[r.d.length-1];
 const vol=[],vx=[],hdir=(a,c)=>{const l=Math.hypot(c.x-a.x,c.z-a.z);return l>.02?[(c.x-a.x)/l,(c.z-a.z)/l]:null};
 const dirs=qe.map((_,i)=>hdir(q[i],q[i+1]));for(let i=0;i<dirs.length;i++)if(!dirs[i])dirs[i]=dirs[i-1]||dirs[i+1]||[1,0];
 const nrm=i=>{const a=dirs[Math.max(0,i-1)],c=dirs[Math.min(dirs.length-1,i)],A=qe[i-1]?a:c,C=qe[i]?c:a;let x=A[0]+C[0],z=A[1]+C[1];const l=Math.hypot(x,z)||1;x/=l;z/=l;const k=1/Math.max(.6,x*A[0]+z*A[1]);return[-z*k,x*k]};
 const lastF=qe.reduce((m,x,i)=>x&&x.k!==1?i:m,-1),mk=(c,t,sz,sd)=>({a:KMH.pass(T,lin,c,t,sz,1e6,sd),t:KMH.pass(T,lin,c,t,sz,G-.02,sd)}),M0=mk(0xd8d0be,1,[.9,.6]),M1=mk(0xe2ddd0,14,[1.5,1]),M2=mk(0xe6c98e,1,[.9,.6]),fl=mat(0xa39c8d,1,.8),st=mat(0xa9a397,1,.8),st2=mat(0x8f897d,1,.85),rail=mat(0xb9bec2,1,.35,.7),par=mat(0xb8b2a5,1,.85);
 for(let i=0;i<qe.length;i++){const e=qe[i];if(!e)continue;const a=q[i],c=q[i+1],[w,h,rr]=secW(e),na=nrm(i),nc=nrm(i+1),tp=!!nx&&i>lastF,M=(e.k===2?M1:TRF.has(E.indexOf(e.src||e))?M2:M0)[tp?'t':'a'],pr=[[-w/2,-.05],[-w/2,h],...arc(w/2,0,h,180,0,rr,14).slice(1,-1),[w/2,h],[w/2,-.05]],k=b.k(M),n=k.p.length/3;
  vol.push([a,c,w,h,rr,e.k?-.2:.07]);if(tp)vx.push([a,c,w,h+3,rr,.02]);
  for(const [v,m] of[[a,na],[c,nc]])for(const [u,y] of pr)k.p.push(v.x-o.x+m[0]*u,v.y-o.y+y,v.z-o.z+m[1]*u);for(let j=1;j<pr.length;j++){const x=n+j-1,y=n+pr.length+j-1;k.i.push(x,x+1,y,x+1,y+1,y)}
  // торцева стінка там, де змінюється ширина або коридор починається
  const pv=qe[i-1],nxe=qe[i+1];for(const [v,m,z,sg] of[[a,na,pv,1],[c,nc,nxe,-1]]){if(!z||i===0&&sg>0)continue;const [w2,h2,r2]=secW(z);if(w2>=w-.05)continue;const p2=[[-w2/2,-.05],[-w2/2,h2],...arc(w2/2,0,h2,180,0,r2,14).slice(1,-1),[w2/2,h2],[w2/2,-.05]],kk=b.k(KD(M)),n=kk.p.length/3;pr.forEach(([u,y],j)=>{kk.p.push(v.x-o.x+m[0]*u,v.y-o.y+y,v.z-o.z+m[1]*u,v.x-o.x+m[0]*p2[j][0],v.y-o.y+p2[j][1],v.z-o.z+m[1]*p2[j][0]);if(j)kk.i.push(n+j*2-2,n+j*2-1,n+j*2,n+j*2-1,n+j*2+1,n+j*2)})}
  const Q=(m,pt)=>{const k=bw.k(m),n=k.p.length/3;for(const v of pt)k.p.push(...v);k.i.push(n,n+1,n+2,n,n+2,n+3)},at=(f,u,y)=>{const mx=na[0]+(nc[0]-na[0])*f,mz=na[1]+(nc[1]-na[1])*f;return[a.x+(c.x-a.x)*f+mx*u,y,a.z+(c.z-a.z)*f+mz*u]},dy=c.y-a.y,Y=f=>a.y+dy*f;
  if(e.k===2&&!e.bend){const up=dy>=0,lo=up?a:c,hi=up?c:a;escB(bw,[lo,hi],w-.1,e,lo,hi,g);const l=a.distanceTo(c);for(let z=3;z<l-2;z+=5.5)bw.box(a.clone().lerp(c,z/l).add(V(0,3.5,0)),1.3,.06,.35,dirs[i][0],dirs[i][1],glow(0xfff2d4))}
  else if(Math.abs(dy)>.12&&e.k){const m=Math.max(1,Math.round(Math.abs(dy)/.155)),up=dy>0;for(let j=0;j<m;j++){const f0=j/m,f1=(j+1)/m,y0=Y(up?f0:f1),y1=Y(up?f1:f0),yt=up?y1:Y(f0);const T0=up?y1-0:Y(f1);Q(st,[at(f0,-w/2,T0),at(f0,w/2,T0),at(f1,w/2,T0),at(f1,-w/2,T0)]);const fr=up?f0:f0;Q(st2,[at(fr,-w/2,Y(f0)),at(fr,w/2,Y(f0)),at(fr,w/2,Y(f1)),at(fr,-w/2,Y(f1))])}
   for(const e of[-1,1]){Q(st2,[at(0,e*w/2,Y(0)-.5),at(1,e*w/2,Y(1)-.5),at(1,e*w/2,Y(1)+.16),at(0,e*w/2,Y(0)+.16)]);bw.sweep([V(...at(0,e*(w/2-.12),Y(0)+.95)),V(...at(1,e*(w/2-.12),Y(1)+.95))],[[-.03,-.03],[-.03,.03],[.03,.03],[.03,-.03],[-.03,-.03]],rail)}Q(st2,[at(0,-w/2,Y(0)-.5),at(0,w/2,Y(0)-.5),at(1,w/2,Y(1)-.5),at(1,-w/2,Y(1)-.5)])}
  else Q(fl,[at(0,-w/2,Y(0)),at(0,w/2,Y(0)),at(1,w/2,Y(1)),at(1,-w/2,Y(1))]);
  if(e.k!==2&&!e.bend){const l=a.distanceTo(c);for(let z=Math.min(2.5,l/2);z<l;z+=6){const v=a.clone().lerp(c,z/l);if(v.y+3.3<G||!tp)bw.box(v.add(V(0,h+rr-.07,0)),1.1,.06,.3,dirs[i][0],dirs[i][1],glow(0xfff2d4))}}
  // парапет довкола сходів на вулиці
  if(tp&&e.k!==2){const lo=Math.min(a.y,c.y),l=Math.hypot(c.x-a.x,c.z-a.z);if(Math.max(a.y,c.y)>G-3.3){const m=Math.max(1,Math.ceil(l));let f0=null,f1=null;for(let j=0;j<=m;j++){const y=Y(j/m);if(y>G-3.3&&y<=G+.1){if(f0===null)f0=j/m;f1=j/m}}if(f0!==null&&f1>f0){for(const e of[-1,1])bw.sweep([V(...at(f0,e*(w/2+.14),G)),V(...at(f1,e*(w/2+.14),G))],[[-.14,-.4],[-.14,.95],[.14,.95],[.14,-.4]],par);const back=Y(f0)<Y(f1)?f0:f1;if(Math.min(a.y,c.y)<G-3.3||i===lastF+1&&Math.min(a.y,c.y)<G-2)bw.sweep([V(...at(back,-w/2-.28,G)),V(...at(back,w/2+.28,G))],[[-.14,-.4],[-.14,.95],[.14,.95],[.14,-.4]],par)}}}}
 if(nx){const i=qe.length-1-[...qe].reverse().findIndex(e=>e),d=dirs[i],fw=p[p.length-1],sd=(d[0]*(fw.z-nx.z)-d[1]*(fw.x-nx.x))>0?-1:1,v=V(nx.x-d[1]*2.3*sd-d[0]*.8,0,nx.z+d[0]*2.3*sd-d[1]*.8);v.y=meshY(v.x,v.z);bw.box(v.clone().add(V(0,2.2,0)),.24,4.4,.24,d[0],d[1],mat(0x9aa1a8));const m=new T.Mesh(SG.clone(),SM);m.position.set(v.x,v.y+4.8,v.z);m.rotation.y=Math.atan2(d[0],d[1]);g.add(m)}
 const gs=new T.Group();b.done(gs);gs.position.copy(o);g.add(gs);bw.done(g);world.add(g);I.cg=g;
 // отвори в залах, через які проходить шлях, і в поверхні землі
 const hs=[s,s.hub].filter(Boolean),nearH=(v)=>hs.some(h=>{const z=(v[0].x-h.x)*h.ux+(v[0].z-h.z)*h.uz,z2=(v[1].x-h.x)*h.ux+(v[1].z-h.z)*h.uz,t=-(v[0].x-h.x)*h.uz+(v[0].z-h.z)*h.ux,t2=-(v[1].x-h.x)*h.uz+(v[1].z-h.z)*h.ux;return Math.min(Math.abs(z),Math.abs(z2))<h.L/2+3&&Math.min(Math.abs(t),Math.abs(t2))<14&&Math.min(v[0].y,v[1].y)<h.y+7&&Math.max(v[0].y,v[1].y)>h.y-1});
 for(const h of hs)if(!h.g3)build(h);setV(KMH.WU,vol.filter(nearH));setH(hs);setV(XV,vx);I.hb=[];if(nx)for(let d=0;d<r.L;d+=1.2){along(r,d,v1);if(v1.y>meshY(v1.x,v1.z)-3.4)I.hb.push([v1.x,v1.z])}for(const z of zones)z[1].hideB(I.hb)}
const KDm=new Map(),KD=m=>{if(!KDm.has(m)){const c=m.clone();c.uniforms=m.uniforms;c.side=T.DoubleSide;KDm.set(m,c)}return KDm.get(m)};
function inWay(k,auto){const I=ins,x=I.ex[k],r=poly(x.p.n),p0=I.s.at(I.z,I.t);if(!x)return;I.xn=x.p.n[x.p.n.length-1];r.p=[p0,...r.p];r.d=[0];for(let i=1;i<r.p.length;i++)r.d.push(r.d[i-1]+r.p[i].distanceTo(r.p[i-1]));r.L=r.d[r.d.length-1];r.e=[null,...x.p.e.map(i=>E[i])];I.w=r;I.k=k;I.d=I.dt=0;I.off=0;I.auto=!!auto;const f=Math.cos(I.yaw)*(k?1:-1);corridor(r);along(r,2.5,v1);v2.copy(v1).sub(p0);I.by=Math.atan2(v2.x,v2.z);const h=Math.atan2(I.s.ux,I.s.uz);I.yaw=I.yt=auto?0:Math.atan2(Math.sin(h+I.yaw-I.by),Math.cos(h+I.yaw-I.by));I.pitch=0;inBar()}
function inHall(){endCorr();const I=ins,h=Math.atan2(I.s.ux,I.s.uz);I.yaw=I.yt=I.by+I.yaw-h;I.w=null;I.auto=false;const m=zLim(I.k);I.z=I.zt=(I.k?1:-1)*Math.min(m,Math.abs(I.zt));I.pitch=0;inBar()}
$('iup').onclick=()=>{if(ins.w){const k=ins.k;inHall();ins.zt=0;ins.yt=ins.yaw=k?Math.PI:0;ins.yt=k?Math.PI:0;inBar();return}const a=ins.ex.map(x=>x&&x.p?1:0),k=a[0]&&a[1]?(ins.z>0?1:0):a[1]?1:0,x=ins.ex[k];if(ins.side&&x.t*ins.t<0){ins.ln=-ins.ln;ins.t=ins.tt=ins.ln*ins.lane;$('ilane').querySelectorAll('button').forEach(q=>q.setAttribute('aria-pressed',+q.dataset.v===ins.ln))}if(ins.ln&&!ins.side){ins.ln=0;ins.tt=ins.mid;$('ilane').querySelectorAll('button').forEach(q=>q.setAttribute('aria-pressed',q.dataset.v==='0'))}inWay(k,true)};
$('ipos').oninput=e=>{if(ins.w){ins.auto=false;ins.dt=e.target.value/1000*ins.w.L;return}ins.zt=Math.max(-zLim(0),Math.min(zLim(1),(e.target.value/1000-.5)*(ins.s.L-5)))};$('iout').onclick=()=>{const s=ins.s;leaveIn();toStation(s)};$('iturn').onclick=()=>{ins.yt+=Math.PI};
$('ilane').onclick=e=>{const b=e.target.closest('button');if(!b)return;ins.ln=+b.dataset.v;ins.tt=ins.ln?ins.ln*ins.lane:ins.mid;if(ins.open&&ins.open.length&&!ins.side)ins.zt=ins.open.reduce((a,z)=>Math.abs(z-ins.zt)<Math.abs(a-ins.zt)?z:a);$('ilane').querySelectorAll('button').forEach(q=>q.setAttribute('aria-pressed',q===b));inBar()};
{let p=null;const el=ren.domElement;el.addEventListener('pointerdown',e=>{if(ins){p=[e.clientX,e.clientY];el.setPointerCapture(e.pointerId)}});el.addEventListener('pointermove',e=>{if(!ins||!p)return;const k=.0042;ins.yt+=(e.clientX-p[0])*k;ins.yaw=ins.yt;ins.pitch=Math.max(-1.1,Math.min(1.2,ins.pitch+(e.clientY-p[1])*k));p=[e.clientX,e.clientY]});for(const t of['pointerup','pointercancel'])el.addEventListener(t,()=>p=null)}
const keys=new Set();addEventListener('keydown',e=>{if(!ins||/INPUT|SELECT/.test(e.target.tagName)&&e.target.type!=='range')return;const k={ArrowUp:'f',KeyW:'f',ArrowDown:'b',KeyS:'b',ArrowLeft:'l',KeyA:'l',ArrowRight:'r',KeyD:'r'}[e.code||e.key];if(k){e.preventDefault();keys.add(k)}});addEventListener('keyup',e=>{const k={ArrowUp:'f',KeyW:'f',ArrowDown:'b',KeyS:'b',ArrowLeft:'l',KeyA:'l',ArrowRight:'r',KeyD:'r'}[e.code||e.key];if(k)keys.delete(k)});addEventListener('blur',()=>keys.clear());
function inTick(dt){const I=ins,s=I.s;if(keys.has('f'))inZ(dt*5);if(keys.has('b'))inZ(-dt*5);if(keys.has('l'))I.yt+=dt*1.5;if(keys.has('r'))I.yt-=dt*1.5;const a=calm?1:Math.min(1,dt*5);I.z+=(I.zt-I.z)*a;I.t+=(I.tt-I.t)*(calm?1:Math.min(1,dt*3));I.yaw+=(I.yt-I.yaw)*a;
 if(I.w){const r=I.w;if(I.auto){I.dt=Math.min(r.L,I.dt+dt*6);inBar();if(I.dt>=r.L)I.auto=false}I.d+=(I.dt-I.d)*(calm?1:Math.min(1,dt*6));const d=I.d;along(r,d,v1);along(r,Math.min(r.L,d+2.6),v2);let i=1;while(i<r.d.length-1&&r.d[i]<d)i++;const e=r.e[i-1],of=e&&e.k===2&&e.ln%2===0?.85:0;I.off+=(of-I.off)*Math.min(1,dt*3);if(r.L-d>.4){const y=Math.atan2(v2.x-v1.x,v2.z-v1.z),q=Math.atan2(Math.sin(y-I.by),Math.cos(y-I.by));I.by+=q*(calm?1:Math.min(1,dt*4))}const y=I.by+I.yaw,c=Math.cos(I.pitch);cam.position.set(v1.x-Math.cos(I.by)*I.off,v1.y+1.7,v1.z+Math.sin(I.by)*I.off);ctl.target.set(cam.position.x+Math.sin(y)*c*20,cam.position.y+Math.sin(I.pitch)*20,cam.position.z+Math.cos(y)*c*20);cam.lookAt(ctl.target)}
 else{const p=s.at(I.z,I.t,1.68),c=Math.cos(I.pitch),f=Math.cos(I.yaw)*c,l=Math.sin(I.yaw)*c;cam.position.copy(p);ctl.target.set(p.x+(s.ux*f+s.uz*l)*20,p.y+Math.sin(I.pitch)*20,p.z+(s.uz*f-s.ux*l)*20);cam.lookAt(ctl.target)}
 // поїзд по черзі прибуває на обидві колії
 if(!s.fu){const T0=performance.now()/1000-I.t0,C=44,k=Math.floor(T0/C),u=T0-k*C,A1=17,W1=11,V1=17;let q=null;if(calm)q=0;else if(T0>=0)q=u<A1?-V1*A1/2*(1-u/A1)**2:u<A1+W1?0:.5*1.1*(u-A1-W1)**2;const w=(k%2+2)%2;if(q!==null&&q<260){train.visible=true;placeTrain(I.trk[w],Math.max(0,Math.min(I.trk[w].L,I.stops[w]+q)))}else train.visible=false}}

// ---------- кнопки камери
const zoomBy=f=>{if(ins){inZ(f<1?6:-6);return}fly=null;const v=cam.position.clone().sub(ctl.target),d=Math.min(75000,Math.max(20,v.length()*f));fly={a:V(ctl.target.x,telev,ctl.target.z),da:v.length(),ra:v.clone().normalize(),g:{t:V(ctl.target.x,telev,ctl.target.z),d,dir:v.clone().normalize()},u:0,T:.35}};
const turn=(az,y)=>{if(ins)return;const v=cam.position.clone().sub(ctl.target),d=v.length(),n=v.clone().normalize(),a=az===null?Math.atan2(n.x,n.z):az,c=Math.sqrt(1-y*y);fly={a:V(ctl.target.x,telev,ctl.target.z),da:d,ra:n,g:{t:V(ctl.target.x,telev,ctl.target.z),d,dir:V(Math.sin(a)*c,y,Math.cos(a)*c)},u:0,T:.7}};
$('zin').onclick=()=>zoomBy(.6);$('zout').onclick=()=>zoomBy(1.65);
$('north').onclick=()=>turn(0,Math.min(.98,Math.max(.1,cam.position.clone().sub(ctl.target).normalize().y)));
$('tilt').onclick=()=>turn(null,cam.position.clone().sub(ctl.target).normalize().y>.9?.42:.995);
if(document.fullscreenEnabled)$('full').onclick=()=>{const p=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();p&&p.catch(()=>{})};else $('full').hidden=true;
addEventListener('keydown',e=>{if(/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)||$('dlg').open)return;if(e.key==='/'){e.preventDefault();$('q').focus()}else if(e.key==='Escape'){if(ins)$('iout').click();else if(ride)$('stop').click();else if(route)$('wstop').click();else if(!$('plan').hidden)$('pback').click();else if(cur||line>=0)overview(-1)}else if(e.key===' '&&e.target.tagName!=='BUTTON'){if(ride){e.preventDefault();$('go').click()}else if(route){e.preventDefault();$('play').click()}}});

// ---------- підписи
const lab=(cls,txt,tag='span')=>{const e=document.createElement(tag);e.className=cls;e.textContent=txt;$('labels').append(e);return e};
const stL=S.map(s=>{const e=lab('l'+s.l,s.n,'button');e.onclick=()=>pickF?choose(s):toStation(s);return{e,s}});
const dyn=[],pbl={e:lab('t','Південний міст'),p:V(4716,WL+141,5832)},tbl=[['Верхня колія: до «Мостицької»',-7038,-5455,68],['Нижня колія: до «Варшавської»',-7038,-5455,50],['Відгалуження на «Виноградар»',-7021,-5570,68]].map(([t,x,z,y])=>({e:lab('t',t),p:V(x,y,z)})),mbl={e:lab('t','Міст Метро'),p:V(2805,30,508)};const water=[['Дніпро',V(3300,2,3700)],['Дніпро',V(450,2,-6700)]].map(([t,p])=>({e:lab('w',t),p}));
function relabel(){dyn.splice(0).forEach(l=>l.e.remove());if(!cur)return;
 for(const s of[cur,cur.hub].filter(Boolean)){(s.exits||[]).forEach(x=>{if(x.r&&!dyn.some(d=>d.x===x.n))dyn.push({x:x.n,e:lab('','Вихід '+x.r),p:N[x.n].clone().add(V(0,8,0)),w:3})});
  if(s.rule){dyn.push({e:lab('d',`−${Math.round(s.g-s.y)} м`),p:s.rule[1].clone().add(V(0,-3,0)),w:5},{e:lab('d','0 м'),p:s.rule[0].clone().add(V(0,3,0)),w:4})}}
 if(!ride)(cur.names||[]).forEach(([n,p])=>dyn.push({e:lab('n',n),p,w:1}));
 if(cur.trf)cur.trf.forEach((t,i,a)=>{const p=poly(t.n),q=V(0,0,0);along(p,p.L*(a.length>1&&i?.45:.5),q);q.y+=5;dyn.push({e:lab('t',a.length>1?(i?'Довгий перехід':'Короткий перехід'):'Перехід'),p:q,w:6})});
 dyn.sort((a,b)=>b.w-a.w)}
let last=null;
function labels(d,k){if(ins)return;const near=d<900*fit(),used=[narrow()?[0,HH-PBt,W,HH]:[0,0,PL,$('panel').offsetHeight+30],[PL-10,HH-PBt,W,HH],[W-72,0,W,290]];
 const put=(l,p,show,force)=>{let ok=show;if(ok){v1.set(p.x,p.y*k,p.z).project(cam);const w=l.w0||(l.w0=l.e.offsetWidth),h=l.h0||(l.h0=l.e.offsetHeight),x=(v1.x+1)/2*W-w/2,y=(1-v1.y)/2*HH-h/2-(l.up||0);ok=v1.z<1&&x>2&&y>2&&x+w<W-2&&y+h<HH-2;const b=[x-3,y-2,x+w+3,y+h+2];if(ok)ok=!used.some(u=>b[0]<u[2]&&b[2]>u[0]&&b[1]<u[3]&&b[3]>u[1]);if(ok){used.push(b);l.e.style.transform=`translate(${x|0}px,${y|0}px)`}}l.e.style.visibility=ok?'visible':'hidden'};
 const LM=line>=0&&!near&&!cur;const pr=l=>(planS&&(l.s===PF.from||l.s===PF.to)?30:planS&&l.s.hub?9:0)+(l.s===cur?9:0)+(l.s===cur?.hub?8:0)+(l.s.hub?3:0)+(line>=0&&l.s.l===line?4:0);
 stL.sort((a,b)=>pr(b)-pr(a)||a.s.i%4-b.s.i%4);
 for(const l of stL){const big=near&&(l.s===cur||l.s===cur?.hub);if(big!==!!l.big){l.big=big;l.e.classList.toggle('big',big);l.w0=l.h0=0}const lm=LM&&l.s.l===line,tx=lm?`${l.s.n} · ${depthT(l.s)}`:l.s.n;if(l.tx!==tx){l.tx=tx;l.e.textContent=tx;l.w0=l.h0=0}
  v2.set(l.s.x,lm?Math.max(ground(l.s.x,l.s.z),l.s.y):l.s.y+(near?9:2),l.s.z);if(lm)for(const u of[18,42,66,90,114]){l.up=u;put(l,v2,true);if(l.e.style.visibility==='visible')break}else{l.up=near?0:16;put(l,v2,!LM&&(!planS||near||planS.has(l.s)))}}
 for(const l of dyn)put(l,l.p,near);for(const l of water)put(l,l.p,!near);put(pbl,pbl.p,PB.visible&&d<3500);for(const l of tbl)put(l,l.p,!ride&&!cur&&d<700);put(mbl,mbl.p,MB.visible&&d<3000)}

// ---------- кадр
function size(){const w=$('scene').clientWidth,h=$('scene').clientHeight;if(!w||!h||w===W&&h===HH)return;const f=!W;W=w;HH=h;ren.setSize(w,h);cam.aspect=w/h;[PL,PBt]=pads();cam.updateProjectionMatrix();if(f)overview(-1,true)}
const ro=new ResizeObserver(size);ro.observe($('scene'));size();if(document.fonts)document.fonts.ready.then(()=>[...stL,...dyn,...water,...tbl].forEach(l=>l.w0=l.h0=0));
let shU=2,shN=0,pf=0,slow=0,cut=0,lt=0,day=1,dkL=-1;const fA=new T.Color(0xcddbe2),fB=new T.Color(0x1b1917),zz=0;
function frame(ms){const dt=Math.min(.05,(ms-lt)/1000);lt=ms;const t=calm?400:400+ms/1000;
 if(fly){fly.u=Math.min(1,fly.u+dt/fly.T);const u=fly.u,k=u*u*(3-2*u),kt=1-(1-k)**(fly.g.d<fly.da?2.2:1);v1.lerpVectors(fly.a,fly.g.t,kt);v2.lerpVectors(fly.ra,fly.g.dir,k).normalize();put(v1.clone(),Math.exp(Math.log(fly.da)*(1-k)+Math.log(fly.g.d)*k),v2.clone());if(u===1)fly=null}
 {const w=line>=0&&!ride?13:7;ex+=(w-ex)*Math.min(1,dt*(calm?99:3))}
 let d=cam.position.distanceTo(ctl.target);const k=exag(d);
 if(!fly&&k!==uK.value){const dy=ctl.target.y/uK.value*k-ctl.target.y;ctl.target.y+=dy;cam.position.y+=dy}
 uK.value=k;world.scale.y=k;telev=ctl.target.y/k;
 if(ride)tick(dt);
 if(route){along(route.r,wp,v1);if(play&&!fly){wp=Math.min(route.r.L,wp+dt*9);along(route.r,wp,v2);v2.sub(v1);v1.add(v2);v2.y*=k;ctl.target.add(v2);cam.position.add(v2);$('pos').value=wp/route.r.L*1000;say();if(wp>=route.r.L){play=false;$('play').textContent='Ще раз';if(trip)go2=true}}me.position.copy(v1)}
 if(go2){go2=false;if(trip)nextLeg()}
 ctl.panSpeed=d>3000?1.3:1;if(ins)inTick(dt);else{if(upOn&&!fly){const q=((ground(ctl.target.x,ctl.target.z)+8)*k-ctl.target.y)*Math.min(1,dt*3);ctl.target.y+=q;cam.position.y+=q}ctl.update()}d=cam.position.distanceTo(ctl.target);
 // при ручному наближенні вибираємо найближчу станцію
 if(!ins&&!fly&&!route&&!ride&&d<1800){let b=null,bd=520;for(const s of S){const q=Math.hypot(s.x-ctl.target.x,s.z-ctl.target.z);if(q<bd){bd=q;b=s}}if(b&&b!==cur&&b!==cur?.hub){line=-1;select(b)}}
 else if(!fly&&!route&&!ride&&cur&&d>4500){line=-1;select(null)}
 if(cur!==last){last=cur;relabel()}
 const FT=fit(),R=Math.max(2.9,d*.0021),near=d<900*FT,nf=1-sm(1500,3000,d);uR.value=R;uN.value=near?1:0;
 // день над землею, темрява під землею
 {let u=1;if(d<3000){if(ride)v1.copy(ride.c).setY(openAir(ride.a.l,ride.c)?99:ride.c.y+1.4);else if(route)along(route.r,wp,v1);else v1.set(ctl.target.x,ctl.target.y/k,ctl.target.z);u=upOn?1:ins&&ins.w?sm(-5,.6,cam.position.y-ground(cam.position.x,cam.position.z)):!ride&&!route&&cur&&Math.hypot(cur.x-v1.x,cur.z-v1.z)<230?(cur.k==='s'||cur.k==='b'?1:0):sm(-6,-1,v1.y-ground(v1.x,v1.z))}if(!ride&&!route&&!ins)u=Math.max(u,sm(680*FT,1150*FT,d));day+=(u-day)*Math.min(1,dt*(calm?99:2.6));if(Math.abs(u-day)<.004)day=u}
 const dk=nf*(1-day);if(Math.abs(dk-dkL)>.002){dkL=dk;$('earth').style.opacity=dk;$('vig').style.opacity=dk;$('scene').classList.toggle('dk',dk>.5);fog.color.copy(fA).lerp(fB,dk);hemi.intensity=.62+.05*dk;sun.intensity=1.5-.75*dk;roadM.forEach((m,i)=>m.opacity=[.5,.42,.3][i]*(1-.68*dk));for(const m in mats)if(mats[m].isMeshStandardMaterial)mats[m].envMapIntensity=.9-.4*dk;land.envMapIntensity=.7-.4*dk;wm.envMapIntensity=1.1-.8*dk}
 fog.near=nf>.02?d*(1.35+day*1.4)+(1-nf)*4e4:1e6;fog.far=nf>.02?d*1.35+900+day*9500+(1-nf)*9e4:2e6;
 const lo=(line>=0?.55:1)*(1-nf)+nf*(.1+.9*day);land.opacity=lo;wm.opacity=lo<.95?lo*.8:.96;
 tubeM.forEach((m,l)=>{m.visible=!ins&&(near||ride||line<0||l===line);m.opacity=near?(ride?(l===ride.a.l?.1:.2):cur?.13:.3)*(1-day*.97):line>=0&&l!==line?.12:planS?.2:1;veil[l].visible=!near&&l===line;m.depthWrite=!near;m.depthTest=near||!!ride||d>9000});mat(GL,.13).opacity=ride?.08:.13;
 patchM.opacity=.14*(1-day);rideLand.opacity=.2*(1-day);
 sun.target.position.copy(ctl.target);{const e=ins?230:d<1600?Math.max(230,Math.min(1150,d*.62)):1,c=sun.shadow.camera,q=e>1?Math.max(1,e/330):1;if(e<c.right*.9||e>c.right*1.1){c.left=c.bottom=-e;c.right=c.top=e;c.far=1100*q+600;c.updateProjectionMatrix();sun.shadow.bias=-.0006*q;sun.shadow.normalBias=.35*q;shU=2}sun.position.copy(ctl.target).add(v2.set(-260,430,250).multiplyScalar(q));shN++;if(shU>0||day>.25&&d<1600&&(d<900||shN%3===0)){shU--;ren.shadowMap.needsUpdate=true}}
{const a=ride&&ride.a.l===2&&(ride.c.x<3935||ride.c.x>5190)&&ride.c.x>2950&&ride.c.x<5620?.16:1;RDM.opacity+=(a-RDM.opacity)*Math.min(1,dt*5);RCM.opacity=RDM.opacity;PT.visible=nf>.05&&!(line>=0)}
 trees.visible=nf>.4&&day>.35;if(city){city.G.visible=d<9000&&day>.25&&ctl.target.x>1500-d*.5;city.GF.visible=d<2600;city.uKK.value=k;if(city.G.visible&&d<1500)city.move(t);let q=0;if(ride&&!ins&&d<900){v1.set(ride.c.x,ride.c.y*k,ride.c.z).applyMatrix4(cam.matrixWorldInverse);q=Math.max(0,-v1.z-3)}city.uRD.value=q}zoneTick(d,t);deck.visible=near;rtG.visible=!near;car.visible=near||!planS;dots.visible=rim.visible=!near;if(!near&&Math.abs(R/pd-1)>.02||!pd){pd=R;placeDots(R)}
 for(const s of S)if(s.g3){const v=near&&Math.hypot(s.x-ctl.target.x,s.z-ctl.target.z)<1600;s.g3.visible=v;s.gi.visible=!!ins&&!ins.w;s.ge.visible=s.gz.visible=!(ins&&ins.w);if(s.in)s.in.pl.visible=!!(ins&&ins.w);s.top.visible=v&&!ins&&(s===cur)&&!play&&!ride&&!upOn}
 {const q=Math.hypot(ctl.target.x-4560,ctl.target.z-5820);PB.visible=d<5000&&q<5000&&!(line>=0);if(PB.visible&&q<2200&&d<2200)pbCars(t);const m=Math.hypot(ctl.target.x-2810,ctl.target.z-505);MB.visible=d<4000&&m<4000&&!(line>=0);if(MB.visible&&m<1800&&d<2000)mbCars(t)}
 if(near)for(const q of escL){const f=(t*.75)%.4/.4;q.w.position.copy(q.p).addScaledVector(q.v,q.s>0?f:1-f)}ppl.visible=d<1300;if(ppl.visible)movePeople(t);moveTrains(t*1.6,R/2.9);
 if(ins){car.visible=win.visible=false;const v=ins.s.k==='s'||ins.s.k==='b';mat(GL,.12).opacity=mat(0xe8cf9c,.12).opacity=v?.03:0}cam.near=ins?.08:Math.max(.5,d*.03);cam.far=d*3+30000;{const [l,b]=pads(),a=Math.min(1,dt*7);PL+=(l-PL)*a;PBt+=(b-PBt)*a;cam.setViewOffset(W,HH,-PL/2,PBt/2,W,HH)}
 $('needle').setAttribute('transform',`rotate(${(ctl.getAzimuthalAngle()*180/Math.PI).toFixed(1)})`);
 {const h=k>1.15?`Висоту розтягнуто ×${k.toFixed(k<3?1:0).replace('.',',')}`:'',e=$('hint');if(e.textContent!==h){e.textContent=h;e.hidden=!h}}
 if(!document.hidden&&ms>4000){slow+=((performance.now()-pf>42?1:0)-slow)*.02;if(slow>.7&&cut<2){cut++;slow=0;if(cut===1){ren.setPixelRatio(1);ren.setSize(W,HH)}else ren.shadowMap.enabled=false}}pf=performance.now();
 ren.render(scene,cam);labels(d,k);requestAnimationFrame(frame)}
$('wait').remove();requestAnimationFrame(frame);
})();
