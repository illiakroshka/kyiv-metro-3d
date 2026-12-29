// Оздоблення станцій: кольори й деталі підібрано за описами та фото у Вікіпедії, художні панно умовні.
window.KMH=(()=>{
// fl/f2/fp — підлога; co/c2/cp/cs — колони чи пілони; wa/w2/wp — колійна стіна; ce/ct — стеля; li — світло; lc — колір світла
const W=0xfff0d2,C=0xf3f6ff,TH={
'Академмістечко':{fl:0x9d998e,co:0xd9d5ca,cs:'q',cw:1.1,st:6,wa:0x8d9298,w2:0xd0d0cc,ce:0xe2e0d8,ct:'beam',li:'globe',lc:W},
'Житомирська':{fl:0xb9a27c,co:0,wa:0xe9e0d0,w2:0x8a4930,ce:0xe0cf9f,ct:'rib',li:'two',lc:W},
'Святошин':{fl:0xa99b86,co:0xe6dfd2,cs:'r',cw:.62,st:4,wa:0xf0eee6,wp:2,w2:0x24262a,wz:1,ce:0xd4cdc0,ct:'beam',li:'panel',lc:C},
'Нивки':{fl:0xb3a691,co:0x1f5054,cp:2,cs:'r',cw:.74,st:4,wa:0xe9dfc9,wp:2,w2:0x5d7350,w3:9,ce:0xd8d3c8,ct:'beam',li:'panel',lc:C},
'Берестейська':{fl:0xb48b78,co:0x9a8578,cs:'q',cw:.8,cm:1,st:4,wa:0xb9623f,wp:2,w2:0x4a2c21,ce:0xe0d8cf,li:'ring',lc:W},
'Шулявська':{fl:0x5f5d5b,co:0xe2dccb,cp:13,cs:'p',wa:0xeae4d2,wp:2,w2:0xb8923a,ce:0xe9e8e4,li:'corn',lc:C,art:[0x8c2f28,0xb9c0c4]},
'Політехнічний інститут':{fl:0x9c8b72,co:0xc79f6e,c2:0xefe9dc,cs:'t',wa:0xebe1ca,wp:2,w2:0xa9532c,ce:0xefe6d4,li:'corn',lc:W,art:[0xb78f4a,0x5b4326]},
'Вокзальна':{fl:0x605e5c,co:0xdfdad0,cs:'a',med:0x5a4630,wa:0xe9e6dc,wp:2,w2:0xcfc7b6,ce:0xf0efec,li:'tubes',lc:C},
'Університет':{fl:0x74604e,f2:0xb09a80,fp:4,co:0xa65d33,cs:'a',med:0xf4f0e6,wa:0xeadfc4,wp:2,w2:0xb98a5a,ce:0xf0e6cf,li:'corn',lc:W},
'Театральна':{fl:0x8b857d,co:0x5c3527,cs:'p',po:.62,wa:0xdccfb8,w2:0x5c3527,ce:0xf1ece2,li:'corn',lc:W,art:[0x5c3527,0x7d5a3c]},
'Хрещатик':{fl:0x6d695f,f2:0xa79f90,fp:4,co:0xdccdb1,cs:'p',ins:1,wa:0xcfb285,w2:0xa8843c,ce:0xf0e9da,li:'tubes',lc:W},
'Арсенальна':{fl:0x343231,f2:0x8c4238,fp:4,co:0xdfd7c8,cs:'p',wa:0xe7e1d4,wp:2,w2:0xa66a60,ce:0xf1ede4,li:'panel',lc:W},
'Героїв Дніпра':{fl:0x9c7b54,co:0x7c4426,cs:'x',cw:.95,st:6,cap:1,wa:0xc9b89d,w2:0x3a2c22,ce:0xe6dfd2,ct:'beam',li:'cap',lc:W},
'Мінська':{fl:0x5e6063,wa:0xa0622f,w2:0xe8e4da,ce:0xf0f0ee,ct:'orn',or:[0x9a6a44,0x5f7788],li:'trans',lc:C},
'Оболонь':{fl:0x918c84,co:0xa1978a,cs:'x',cw:.85,st:4,wa:0xccac76,w2:0xe4dcc8,ce:0xe6e3da,ct:'beam',li:'side',lc:C},
'Почайна':{fl:0x8e8476,co:0x9f927c,cs:'q',cw:.85,st:4,wa:0xcaa76c,wp:14,w2:0x8a6a3c,ce:0x453529,ct:'slat',li:'panel',lc:W},
'Тараса Шевченка':{fl:0x8c7c60,f2:0xd8a63c,fp:12,co:0x65594c,cs:'q',cw:1,st:6,cap:2,wa:0x9e4c29,w2:0xd9c6a0,w3:9,ce:0xe3cfa4,li:'cluster',lc:W,art:[0xe0cda6,0xa9793f]},
'Контрактова площа':{fl:0x929290,co:0x8d6140,cs:'r',cw:.46,st:6,wa:0xccb07b,w2:0xe4dcc8,ce:0xeceae4,ct:'beam',li:'side',lc:C},
'Поштова площа':{fl:0x8c877e,co:0xebe8e1,c2:0x20308a,cp:15,cs:'q',cw:.75,st:4,wa:0xe9dcaa,wp:2,w2:0x20308a,ce:0xe2e0da,ct:'cof',li:'panel',lc:C,art:[0x1f4fa8,0xe0a52a]},
'Майдан Незалежності':{fl:0x9e5d35,co:0xdac6a4,cs:'o',cw:1.1,wa:0xbd8d5a,w2:0xe2cfa8,ce:0xecdfc6,li:'corn',lc:W},
'Площа Українських Героїв':{fl:0x9c7b50,co:0xd4c8a8,cs:'a',wa:0xd1bd8e,w2:0xe6dcc0,ce:0xeee6d0,li:'globe',lc:W},
'Олімпійська':{fl:0x706d69,co:0x7b7973,cs:'p',po:.62,wa:0x7d7564,w2:0xa39a86,ce:0xefece4,li:'globe',lc:W,art:[0x9a2a22,0x2b5d92]},
'Палац «Україна»':{fl:0x8f9292,co:0xa01e1b,c2:0x82150f,cp:9,cs:'p',po:.66,wa:0xdad2c0,w2:0x4a4c4e,ce:0xf0f0ee,li:'ring',lc:C},
'Либідська':{fl:0x8e7b5a,f2:0xd6c69e,fp:5,co:0xe0d3b6,cs:'a',po:.74,wa:0xcc9268,w2:0xe2d3b0,ce:0xefe5cc,li:'star',lc:W,art:[0xa8803c,0x6b4a22]},
'Деміївська':{fl:0xcfbf9e,f2:0x9a4a34,fp:5,co:0x92412d,cs:'r',cw:.9,st:6,cap:3,wa:0xdcc7a4,w2:0x5f6f86,ce:0xe8dcc0,li:'cap',lc:W},
'Голосіївська':{fl:0xe4e1d8,co:0x2f5c41,cs:'r',cw:.8,st:6,cap:3,wa:0x959a9e,w2:0xeeeeea,ce:0xf2f2f0,li:'panel',lc:C},
'Васильківська':{fl:0xbb9d77,f2:0x8a9a86,fp:5,wa:0xd9c7a0,w2:0x2a3f8c,w3:9,ce:0xeeeae2,ct:'rib',li:'torch',lc:W},
'Виставковий центр':{fl:0x5e5855,wa:0xd2cab8,w2:0xf0ece2,ce:0xddd3bf,ct:'rib',li:'big',lc:W},
'Іподром':{fl:0x7a766f,co:0xdcd5c8,cs:'q',cw:.9,st:6,wa:0xd2cab8,w2:0x4c4a48,ce:0xeae4d8,ct:'cof',li:'panel',lc:C},
'Теремки':{fl:0x6f6d69,wa:0xd0bc98,w2:0x8a5a34,w3:9,ce:0xe4d9bf,c2:0xc4a273,ct:'mos',li:'torch',lc:W},
'Мостицька':{fl:0xa3a5a4,wa:0x4f8d5e,w2:0xf1f2f0,ce:0xf3f4f2,ct:'rib',li:'two',lc:C},
'Варшавська':{fl:0xa5a6a6,co:0xc9cccd,cs:'q',cw:.9,st:6,wa:0xd3d6d6,w2:0x5f7f98,ce:0xeef0f0,li:'side',lc:C},
'Виноградар':{fl:0xa3a5a4,wa:0xd3d6d6,w2:0x5d9a6c,ce:0xf3f4f2,ct:'rib',li:'two',lc:C},
'Сирець':{fl:0x2e2e2f,f2:0xbdbbb4,fp:4,co:0xece9e2,c2:0xb5261e,cp:6,cs:'p',bs:0x202122,wa:0xece9e2,w2:0xb5261e,ce:0xf0f0ec,ct:'rib',li:'two',lc:C,art:[0xb5261e,0xe8e2d4]},
'Дорогожичі':{fl:0x928772,co:0xe6e1d3,cs:'a',po:.66,wa:0xd9d0ba,w2:0x3a3632,ce:0xf0eee6,ct:'rib',li:'two',lc:C},
'Лук’янівська':{fl:0x8d8a83,co:0x4c7c5e,c2:0xe8e6de,cp:15,cs:'p',wa:0xe4e0d4,w2:0x4c7c5e,ce:0xf0f0ec,li:'two',lc:C},
'Золоті ворота':{fl:0x5c5854,co:0xe0d5bb,cs:'o',cw:1.35,mo:[0xb98a2e,0x7c2f22],wa:0xd8c69f,w2:0xa3742c,w3:9,ce:0xe8d7aa,li:'candle',lc:0xffd99a,art:[0xb98a2e,0x8c2f22]},
'Палац спорту':{fl:0x8b8475,co:0x5e4433,c2:0x3f5c4b,cs:'m',po:.52,wa:0xc9b48f,w2:0x35251b,ce:0xd8cfb8,ce2:0x4a3324,ct:'fold',li:'slot',lc:C},
'Кловська':{fl:0x7d7a74,f2:0xa8553f,fp:12,co:0xd2c9b3,cs:'p',po:.62,wa:0xcdbe97,w2:0x3b3a37,ce:0x4a4843,ct:'slat',li:'cross',lc:C},
'Печерська':{fl:0x7d7568,co:0xdbd3bf,c2:0x4a4340,cs:'a',po:.7,wa:0xb9994c,wp:14,w2:0x6b5426,ce:0xc2a252,ct:'slat',li:'spots',lc:W},
'Звіринецька':{fl:0x6c6b5a,f2:0xd8d2b4,fp:12,co:0x9c8b62,cp:8,cs:'p',po:.62,wa:0xddd6a8,wp:14,w2:0x5d4b2b,ce:0xe0d9ac,ct:'rib',li:'line',lc:W},
'Видубичі':{fl:0xb37c49,co:0xd4bf96,cs:'r4',cw:.4,st:6,wa:0xdbc28d,w2:0xa87a35,ce:0xc0902f,ct:'pyr',li:'side',lc:W},
'Славутич':{fl:0x3d342e,co:0xb4aea4,cs:'r4',cw:.4,cm:1,st:6,wa:0xd0bc9d,w2:0x2a72a6,ce:0x131518,li:'stars',lc:W},
'Осокорки':{fl:0x7a736c,wa:0x8e413c,w2:0xe6dcc6,wq:1,ce:0xf2f0ec,ct:'rib',li:'line',lc:C},
'Позняки':{fl:0x726f69,co:0xb9b3a6,cs:'q',cw:.9,st:6,one:1,wa:0xdfd5bd,w2:0x8c5b31,wz:1,ce:0x3c3a38,li:'trans',lc:C},
'Харківська':{fl:0x918c68,wa:0x726e54,w2:0xd6d1a8,ce:0xd5d0a2,li:'drops',lc:W},
'Вирлиця':{fl:0x8d9c8f,f2:0x4c6a58,fp:5,co:0xb0b3b0,cs:'q',cw:.8,st:6,wa:0xdcd2b3,wp:11,wc:0x1f3b31,w2:0xb9bdb6,ce:0x86a08d,ct:'slat',li:'side',lc:C,fence:0x24457c},
'Бориспільська':{fl:0xb24b31,f2:0xbdb8ae,fp:10,wa:0xd8c398,w2:0x24418e,w3:9,ce:0xddcfaf,ct:'rib',li:'two',tor:1,lc:W},
'Червоний Хутір':{fl:0xc09a78,f2:0xe2d8c2,fp:4,co:0xdccba0,cs:'q',cw:.8,st:6,wa:0xdbcaa2,w2:0xc2ab7a,ce:0xf0ead9,li:'side',lc:W}
};
const WV=`uniform vec4 uVa[16];uniform vec4 uVb[16];uniform vec2 uVr[16];uniform float uVn;bool inV(vec3 p){if(uVn<.5)return false;for(int i=0;i<16;i++){if(float(i)>=uVn)break;vec2 a=uVa[i].xz,b=uVb[i].xz-a,q=p.xz-a;float l=max(dot(b,b),.01),h=dot(q,b)/l;if(h<-.004||h>1.004)continue;float d=length(q-b*h)/uVa[i].w,y=p.y-mix(uVa[i].y,uVb[i].y,h);if(d<1.&&y>uVr[i].y&&y<uVb[i].w+uVr[i].x*sqrt(1.-d*d))return true;}return false;}`,WU={uVa:{value:null},uVb:{value:null},uVr:{value:null},uVn:{value:0}};
const VS=`varying vec3 vP,vN,vE,vW;void main(){vP=position;vW=(modelMatrix*vec4(position,1.)).xyz;vN=normal;vE=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const FS=`precision highp float;varying vec3 vP,vN,vE,vW;${WV}uniform vec4 uHa[2],uHb[2],uHc[2];uniform vec4 uHd[2];uniform float uGy,uHn;
bool inH(vec3 p){for(int i=0;i<2;i++){if(float(i)>=uHn)break;vec3 d=p-uHa[i].xyz;vec2 u=uHb[i].xy;float z=dot(d.xz,u),a=abs(d.x*u.y-d.z*u.x),o=uHc[i].x,P=uHc[i].y,O=uHc[i].z,S=uHc[i].w,k=uHa[i].w,t=S;if(a>o||d.y<-.02)continue;if(k>1.5)t=2.5+3.15*sqrt(max(0.,1.-a*a/o/o));else if(k>.5){if(a<P)t=S+uHd[i].x*sqrt(1.-a*a/P/P);else if(a>O){float m=(O+o)/2.,h=(o-O)/2.;t=S+1.9*sqrt(max(0.,1.-(a-m)*(a-m)/h/h));}}if(d.y>t)continue;vec2 e=a<P||k<.5||k>1.5?uHb[i].zw:uHd[i].yz;if(z>-e.x&&z<e.y)return true;}return false;}
uniform vec3 cA,cB,uLc,uCe;uniform vec4 uL[6];uniform vec2 uS;uniform float uT,uG,uF,uH,uA,uPer;
float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*43.7);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return n2(p)*.5+n2(p*2.1+7.)*.28+n2(p*4.7+3.)*.22;}
float ln(float x,float per,float w){float f=fwidth(x)+1e-5,d=abs(fract(x/per+.5)-.5)*per;return (1.-smoothstep(w,w+f,d))*clamp(w*2./f,0.,1.);}
void main(){if(uHn<-.5){if(inV(vW))discard;}else{if(vW.y>uGy)discard;if(inH(vW))discard;}vec3 n=uF>.5?normalize(cross(dFdx(vP),dFdy(vP))):normalize(vN),v=normalize(vE-vP);if(dot(n,v)<0.)n=-n;
 vec3 a=abs(n);vec2 q=a.y>.62?vP.xz:a.x>a.z?vec2(vP.z,vP.y):vP.xy;float px=length(fwidth(q)),nr=1.-smoothstep(.02,.16,px);vec3 c=cA;float gl=uG;
 if(uT<.5)c*=.97+.06*fb(q*3.);
 else if(uT<1.5||(uT>14.5&&uT<15.5)){vec2 t=q/uS,i=floor(t);float r=h(i+3.),m=fb(q*1.7+i*5.3),e=pow(1.-abs(fb(q*2.3+i*9.1)*2.-1.),9.);if(uT>14.5&&abs(fract(q.x/.5)-.5)<.16)c=cB;c*=.86+.16*r+.18*(m-.5)*nr*1.4;c=mix(c,c*.72,e*.4*nr);c*=1.-.32*max(ln(q.x,uS.x,.006),ln(q.y,uS.y,.006));}
 else if(uT<2.5){vec2 i=floor(q/uS);c*=.9+.16*h(i);c*=1.-.42*max(ln(q.x,uS.x,.008),ln(q.y,uS.y,.008));}
 else if(uT<3.5){vec2 i=floor(q/uS);c*=.93+.1*h(i)+.16*(n2(q*38.)-.5)*nr;c*=1.-.28*max(ln(q.x,uS.x,.007),ln(q.y,uS.y,.007));}
 else if(uT<4.5){vec2 i=floor(q/uS);float k=mod(i.x+i.y,2.);c=mix(cA,cB,mix(k,.5,smoothstep(.3,.9,px/uS.x)));c*=.94+.08*h(i)+.16*(n2(q*38.)-.5)*nr;}
 else if(uT<5.5){float k=abs(fract(q.x/uS.x+.5)-.5)*uS.x;c=mix(cB,cA,smoothstep(uS.y,uS.y+fwidth(k)+.004,k));c*=.95+.16*(n2(q*38.)-.5)*nr;c*=1.-.2*ln(q.y,1.,.007);}
 else if(uT<6.5){c*=.92+.12*fb(q*1.7);if(vP.y>uS.x&&vP.y<uS.y)c=cB;c*=1.-.25*max(ln(q.x,.7,.006),ln(vP.y,.62,.006));}
 else if(uT<7.5){float k=length(vP.xy);c*=.9+.16*step(.5,fract(q.x/uS.x))*nr;}
 else if(uT<8.5){vec2 t=q/vec2(.29,.095);t.x+=.5*mod(floor(t.y),2.);c*=.74+.42*h(floor(t));c*=1.-.45*max(ln(t.x,1.,.03),ln(t.y,1.,.08))*nr;}
 else if(uT<9.5){vec2 i=floor(q/.07),j=floor(q/.42);float o=step(.5,fract(sin(dot(abs(fract(q/1.7)-.5),vec2(9.,13.)))*1.7+.3*h(j)));c=mix(cA,cB,o);c*=mix(1.,.72+.5*h(i),nr);}
 else if(uT<10.5){float k=sin(q.x*1.15+1.6*sin(q.y*.42));c=mix(cA,cB,smoothstep(-.05,.05,k-.15)*(1.-smoothstep(.75,.85,k)));c*=.95+.16*(n2(q*38.)-.5)*nr;}
 else if(uT<11.5){float k=fract((q.x+q.y*.75)/uS.x);c=k<uS.y?cB:cA;c*=.92+.12*fb(q*1.7);c*=1.-.2*ln(q.y,.6,.006);}
 else if(uT<12.5){float k=max(ln(q.x,uS.x,.09),ln(q.y,uS.x,.09));c=mix(c,cB,k);c*=.93+.1*h(floor(q/.8))+.16*(n2(q*38.)-.5)*nr;}
 else if(uT<13.5){float b=floor(vP.y/.27),k=mod(b,6.);c=k<1.?cA:k<2.?vec3(.60,.36,.05):k<3.?vec3(.26,.045,.025):k<4.?cA*.9:k<5.?vec3(.085,.15,.075):vec3(.19,.18,.17);c*=.88+.2*h(floor(q/vec2(.16,.09)));c*=1.-.3*max(ln(q.x,.16,.006),ln(q.y,.09,.005))*nr;}
 else {c*=.9+.14*h(vec2(floor(q.x/uS.x),2.));c*=1.-.45*ln(q.x,uS.x,.02);}
 vec3 e=vec3(0.),sp=vec3(0.);float nv=max(dot(n,v),0.),fr=.04+.96*pow(1.-nv,5.);vec3 r=reflect(-v,n);
 for(int i=0;i<6;i++){vec4 l=uL[i];if(l.z<=0.)continue;vec2 d=l.xy-vP.xy;float D=length(d)+.35,k=max(dot(n.xy,d)/D,0.)*.8+.2;e+=l.z*k*1.9/(.9+D*.62);
  if(gl>0.){float m=dot(r.xy,r.xy)+1e-4,t=dot(d,r.xy)/m;if(t>0.){float w=length(d-r.xy*t),z=vP.z+r.z*t,s=exp(-pow(w/(.10+.035*t),2.))*step(abs(z),uH);if(uPer>0.){float w2=abs(fract(z/uPer+.5)-.5)*uPer/(.45+.09*t);s*=.12+.88*exp(-w2*w2);}sp+=s*l.z;}}}
 vec3 o=c*(uLc*e*.42+uA*(vec3(.62)+.38*n.y*vec3(-.25,-.2,-.1)));o+=uLc*sp*gl*(fr*2.6+.12)+uCe*fr*gl*.55*uA*2.;
 gl_FragColor=vec4(o,1.);
 #include <tonemapping_fragment>
 #include <encodings_fragment>
}`;
// наземні платформи: навіс-метелик, колони, лави, назви
const SF={'Гідропарк':[0x456b62,1],'Лівобережна':[0xe9e0c8,1],'Дарниця':[0x6a2a1c,1],'Чернігівська':[0xeceae4,2],'Лісова':[0xefece4,3],'Дніпро':[0xc9c5ba,0]};
const surf=(s,X)=>{const{T,V,Bld,mat,glow}=X,[c,tp]=SF[s.n]||[0xddd8cc,1],g=new T.Group(),b=new Bld(),H=s.L/2,W2=s.W/2,L=(z,t=0,y=0)=>V(-t,y,z),run=(p,m,z0=-H,z1=H)=>b.sweep([L(z0),L(z1)],p,m),box=(z,t,y,sx,sy,sz,m)=>b.box(L(z,t,y),sx,sy,sz,0,1,m);
 const fl=mat(0x67635c,1,.85),con=mat(0x86827a,1,.85),co=mat(c,1,.45),wh=mat(0xe9e7e1,1,.6),un=mat(0xd6d2c8,1,.8),yl=mat(0xe0b02e,1,.6),wd=mat(0x7a5532,1,.7),st=mat(0x70767b,1,.4,.6),lamp=glow(0xfff2d4),side=!!s.side;
 const plat=(t,w,out)=>{run([[t-w/2,-1.5],[t-w/2,0],[t+w/2,0],[t+w/2,-1.5]],con);run([[t-w/2+.05,.01],[t+w/2-.05,.01]],fl);for(const e of out){run([[t+e*(w/2-.7)-.14,.03],[t+e*(w/2-.7)+.14,.03]],yl);run([[t+e*(w/2-.2)-.18,.025],[t+e*(w/2-.2)+.18,.025]],wh)}for(let z=-H+3;z<H;z+=3)box(z,t,.015,w-.1,.012,.04,con)};
 const bench=(z,t)=>{box(z,t,.45,.5,.09,2,wd);for(const d of[-.7,.7])box(z+d,t,.22,.4,.42,.1,st)};
 if(side){const w=4,o=5.45;for(const e of[-1,1]){plat(e*o,w,[-e]);
   const x=e*(o+w/2-.12),bl=mat(0x2c6da8,1,.5,.2);for(const y of[.45,.8,1.15])run([[x-.03,y],[x-.03,y+.06],[x+.03,y+.06],[x+.03,y]],bl);for(let z=-H+1;z<H;z+=2)box(z,x,.58,.07,1.16,.07,bl);
   for(let z=-H+8;z<H;z+=16){box(z,x,2.6,.14,5.2,.14,st);box(z,x-e*.7,5.2,1.5,.1,.16,st);box(z,x-e*1.3,5.12,.5,.1,.3,lamp)}
   run([[e*(o-1.9),3.7],[e*(o+1.9),3.95]],wh,-22,22);run([[e*(o-1.9),3.5],[e*(o+1.9),3.75]],un,-22,22);for(const q of[-1.9,1.9])run([[e*(o+q),q<0?3.5:3.75],[e*(o+q),q<0?3.7:3.95]],wh,-22,22);for(let z=-20;z<=20;z+=8)box(z,x-e*.35,1.85,.2,3.7,.2,co);for(let z=-H+14;z<H;z+=18)bench(z,x-e*.6)}}
 else{plat(0,s.W,[-1,1]);const R=W2+.9,ht=tp===1?[4.35,3.55]:[4.2,3.9],E=H-2;
  run([[-R,ht[0]],[0,ht[1]+.35],[R,ht[0]]],mat(0xc7c9c8,1,.7),-E,E);run([[-R,ht[0]-.32],[0,ht[1]],[R,ht[0]-.32]],un,-E,E);for(const e of[-1,1])run([[e*R,ht[0]-.32],[e*R,ht[0]+.04]],wh,-E,E);
  for(const e of[-1,1]){const o=b.k(wh),n=o.p.length/3;for(const [t,y] of[[-R,ht[0]-.32],[-R,ht[0]],[0,ht[1]],[0,ht[1]+.35],[R,ht[0]-.32],[R,ht[0]]]){const v=L(e*E,t,y);o.p.push(v.x,v.y,v.z)}o.i.push(n,n+1,n+2,n+1,n+3,n+2,n+2,n+3,n+4,n+3,n+5,n+4)}
  for(let z=-E+1.5;z<E;z+=3)for(const e of[-1,1]){const o=b.k(wh),n=o.p.length/3;for(const [t,y] of[[.2,ht[1]],[R-.1,ht[0]-.32],[R-.1,ht[0]-.5],[.2,ht[1]-.32]])for(const d of[-.07,.07]){const v=L(z+d,e*t,y);o.p.push(v.x,v.y,v.z)}o.i.push(n,n+2,n+4,n,n+4,n+6,n+1,n+3,n+5,n+1,n+5,n+7,n+4,n+5,n+6,n+5,n+7,n+6)}
  if(tp===1)for(let z=-E+4;z<E;z+=9){box(z,0,ht[1]/2,.75,ht[1],.95,co);box(z,0,.12,.85,.24,1.05,mat(0x3c3a38,1,.6));box(z,0,ht[1]-.22,1.7,.3,1.1,un)}
  else for(let z=-E+3;z<E;z+=6)for(const e of[-1,1]){if(tp===2)box(z,e*W2*.5,2,.55,4,.7,co);else{for(const d of[-1.05,1.05])box(z+d,e*W2*.5,2,.5,4,.32,co);box(z,e*W2*.5,3.55,.5,.5,2.4,co);
    // умовний вітраж у рамі
    const pal=[0x16284a,0x1d3f63,0x24506e,0x123038,0x7d5a1c,0x2f6070,0x5a1f1c,0x1a2136,0x33688a];for(let j=0,y=.35;y<3.2;j++){const h=.16+((j*7+(z|0)*3)&3)*.09;for(let i=0,x=-.86;x<.85;i++){const w=Math.min(.14+((i*5+j*3+(z|0)*7)&3)*.1,.87-x);box(z+x+w/2,e*W2*.5,y+h/2,.06,h-.025,w-.025,mat(pal[Math.abs(i*7+j*5+(z|0)*11+i*j)%9],1,.2));x+=w}y+=h}box(z,e*W2*.5,1.8,.035,3,1.74,mat(0x15181c,1,.6))}}
  for(const e of[-1,1])for(let z=-E+2;z<E-2;z+=4.5)box(z,e*W2*.62,ht[1]+(ht[0]-.32-ht[1])*(W2*.62/R)-.09,.16,.09,2.6,lamp);
  for(let z=-E+8.5;z<E-3;z+=18)bench(z,tp===1?0:0)}
 const cv=document.createElement('canvas');cv.width=1024;cv.height=128;const x=cv.getContext('2d');x.fillStyle='#174a94';x.fillRect(0,0,1024,128);x.fillStyle='#fff';x.font='700 76px Onest,Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(s.n,512,68);const tx=new T.CanvasTexture(cv);tx.encoding=T.sRGBEncoding;tx.anisotropy=8;const m=new T.MeshBasicMaterial({map:tx}),pg=new T.PlaneGeometry(3.6,.45);
 for(const z of[-32,0,32])for(const t of side?[-6.6,6.6]:[W2*.72,-W2*.72])for(const f of side?[t>0?Math.PI/2:-Math.PI/2]:[Math.PI/2,-Math.PI/2]){const q=new T.Mesh(pg,m);q.position.copy(L(z,t+(f>0?-.03:.03),side?2.35:2.95));q.rotation.y=f;g.add(q)}
 if(!side)for(const z of[-32,0,32])for(const t of[W2*.72,-W2*.72])for(const d of[-1.5,1.5])box(z+d,t,3.5,.04,.7,.04,st);
 b.done(g,true);g.position.set(s.x,s.y,s.z);g.rotation.y=Math.atan2(s.ux,s.uz);return{g,mid:tp===1?1.35:0}};
// облицювання переходів і ескалаторних тунелів, видно лише зсередини
const HU={uHa:{value:null},uHb:{value:null},uHc:{value:null},uHd:{value:null},uHn:{value:0}},init=T=>{const v=n=>Array.from({length:n},()=>new T.Vector4());WU.uVa.value=v(16);WU.uVb.value=v(16);WU.uVr.value=Array.from({length:16},()=>new T.Vector2());for(const k of['uHa','uHb','uHc','uHd'])HU[k].value=v(2)};
const pass=(T,lin,c,p,sz,gy=1e6,sd=T.BackSide)=>new T.ShaderMaterial({vertexShader:VS,fragmentShader:FS,side:sd,extensions:{derivatives:true},uniforms:{...WU,...HU,uGy:{value:gy},uL:{value:Array.from({length:6},()=>new T.Vector4())},uLc:{value:lin(0xffffff)},uCe:{value:lin(c)},uH:{value:1},uPer:{value:0},uA:{value:1.15},cA:{value:lin(c)},cB:{value:lin(c)},uS:{value:new T.Vector2(...sz)},uT:{value:p},uG:{value:0},uF:{value:0}}});
return{TH,surf,pass,init,WV,WU,HU,build(s,X){const{T,V,Bld,glow,lin,ends}=X,th=TH[s.n]||TH['Варшавська'],g=new T.Group(),b=new Bld(),Lh=s.L/2,HW=s.W/2,mc={},lights=Array.from({length:6},()=>new T.Vector4());
 let nl=0;const light=(t,y,i)=>{if(nl<6)lights[nl++].set(-t,y,i,0)};
 const deep=s.k==='p'||s.k==='l'||s.k==='d',cE=ends.map(e=>deep&&e&&e.esc?e.zc:Lh),cut=ends.map(e=>!deep&&e&&e.z<Lh+1?Math.max(Lh-26,e.z):Lh),lcol=lin(th.lc||W),U={...WU,uHa:HU.uHa,uHb:HU.uHb,uHc:HU.uHc,uHd:HU.uHd,uHn:{value:-1},uGy:{value:0},uL:{value:lights},uLc:{value:lcol},uCe:{value:lin(th.ce)},uH:{value:Lh},uPer:{value:0},uA:{value:.34}};
 // матеріал: колір, візерунок, другий колір, розмір, блиск, side (0 двобічний, 1 видно лише зсередини), гладкі нормалі
 const M=(c,p=0,c2=c,sz=[.6,.6],gl=.15,sh=0,smooth=0)=>{const k=[c,p,c2,sz,gl,sh,smooth].join();return mc[k]||(mc[k]=new T.ShaderMaterial({vertexShader:VS,fragmentShader:FS,extensions:{derivatives:true},side:sh?T.BackSide:T.DoubleSide,uniforms:{...U,cA:{value:lin(c)},cB:{value:lin(c2)},uS:{value:new T.Vector2(...sz)},uT:{value:p},uG:{value:gl},uF:{value:smooth?0:1}}}))};
 const L=(z,t=0,y=0)=>V(-t,y,z),run=(pr,m,z0=-Lh,z1=Lh)=>b.sweep([L(z0),L(z1)],pr,m),box=(z,t,y,sx,sy,sz,m)=>b.box(L(z,t,y),sx,sy,sz,0,1,m);
 const quad=(m,p)=>{const o=b.k(m),n=o.p.length/3;p.forEach(v=>o.p.push(v.x,v.y,v.z));o.i.push(n,n+1,n+2,n,n+2,n+3)};
 const prism=(z,t,r,n,y0,y1,m,r2=r,ph=0)=>{const o=b.k(m),q=o.p.length/3;for(let i=0;i<=n;i++){const a=(i+ph)/n*Math.PI*2;for(const [y,R] of[[y0,r],[y1,r2]])o.p.push(-t+R*Math.cos(a),y,z+R*Math.sin(a));if(i){const k=q+i*2;o.i.push(k-2,k-1,k,k-1,k+1,k)}}};
 const ball=(z,t,y,r,m)=>{const o=b.k(m),q=o.p.length/3,A=8,B=5;for(let j=0;j<=B;j++)for(let i=0;i<=A;i++){const e=j/B*Math.PI,a=i/A*Math.PI*2;o.p.push(-t+r*Math.sin(e)*Math.cos(a),y+r*Math.cos(e),z+r*Math.sin(e)*Math.sin(a));if(i&&j){const k=q+j*(A+1)+i;o.i.push(k,k-1,k-A-2,k,k-A-2,k-A-1)}}};
 const ringG=(z,t,y,R,r,m,n=20)=>{const o=b.k(m),q=o.p.length/3;for(let i=0;i<=n;i++){const a=i/n*Math.PI*2;[[R-r,0],[R,-r],[R+r,0],[R,r],[R-r,0]].forEach(([d,e])=>o.p.push(-t+d*Math.cos(a),y+e,z+d*Math.sin(a)));if(i)for(let j=0;j<4;j++){const k=q+i*5+j;o.i.push(k,k+1,k-5,k+1,k-4,k-5)}}};
 const lamp=glow(th.lc||W),dkm=glow(0x0a0a0b),metal=M(0x8a8f94,0,0x8a8f94,[1,1],.8),brass=M(0x8c6a34,0,0x8c6a34,[1,1],.8),steel=M(0xaeb3b7,0,0xaeb3b7,[1,1],.9);
 // ---- підлога й край платформи
 const fp=th.fp||3,fs={3:[.8,.8],4:[1.2,1.2],5:[s.k==='v'?3:1.9,.28],10:[1,1],12:[3.7,1]}[fp],flM=M(th.fl,fp,th.f2||th.fl,fs,.36),side=!!s.side,PW=4;
 const plat=(t,w,out)=>{run([[t-w/2,-1.45],[t-w/2,-.02]],M(0x6d6a65,3));run([[t+w/2,-.02],[t+w/2,-1.45]],M(0x6d6a65,3));run([[t-w/2,0],[t+w/2,0]],flM);for(const e of out){run([[t+e*(w/2-.62)-.17,.012],[t+e*(w/2-.62)+.17,.012]],M(0xd9ac33,2,0xd9ac33,[.17,.17],.1));run([[t+e*(w/2-.17)-.17,.012],[t+e*(w/2-.17)+.17,.012]],M(0xb9b5ab,3,0,[.8,.34],.15))}};
 if(side){const o=2+1.45+PW/2;plat(-o,PW,[1]);plat(o,PW,[-1]);run([[-3.45,-1.5],[3.45,-1.5]],M(0x3a3733,0))}else{plat(0,s.W,[-1,1]);for(const e of[-1,1])run([[e*HW,-1.5],[e*(HW+3.2),-1.5]],M(0x3a3733,0))}
 // ---- форма перерізу
 const out=side?2+1.45+PW+.05:HW+3.15,arcP=(x0,x1,y,rise,n=18)=>Array.from({length:n+1},(_,i)=>{const a=Math.PI*(1-i/n);return[(x0+x1)/2+(x1-x0)/2*Math.cos(a),y+rise*Math.sin(a)]});
 const po=th.po||.56,PI_=deep?(s.k==='d'?3.25:Math.max(2.7,HW*.34)):0,PO_=deep?(s.k==='d'?4.35:PI_+(th.po>.6?1.7:2.2)):0,SP=deep?3.45:s.k==='v'?2.5:4.35,rc=s.k==='d'?2:1.9,rs=1.9;
 const fold=th.ct==='fold',topf=t=>{const a=Math.abs(t);if(s.k==='v')return 2.5+3.15*Math.sqrt(Math.max(0,1-(t/out)**2));if(!deep)return SP;if(a<PI_)return fold?SP+rc*(a<.8?1.2:(1-(a-.8)/(PI_-.8))**.8):SP+rc*Math.sqrt(1-(a/PI_)**2);if(a<PO_)return SP;const m=(PO_+out)/2,h=(out-PO_)/2;return SP+rs*Math.sqrt(Math.max(0,1-((a-m)/h)**2))};
 // ---- стеля
 const ct=th.ct,cM=ct==='rib'?M(th.ce,14,th.ce,[1.6,1],.05,1,1):ct==='slat'?M(th.ce,14,th.ce,[.8,1],.35,1,1):ct==='mos'?M(th.ce,9,th.c2,[1,1],.1,1,1):M(th.ce,0,th.ce,[1,1],.04,1,1);
 if(deep){if(fold){const fm=M(th.ce,0,th.ce,[1,1],.3,1,1),jm=M(0x8f8672,0,0,[1,1],.1),P=[];for(let i=0;i<=12;i++){const t=-PI_+(PI_-.8)*i/12;P.push([t,topf(t===-.8?-.801:t)])}P[12]=[-.8,SP+rc];for(const e of[-1,1]){const Q=e<0?P:P.map(([t,y])=>[-t,y]).reverse();run(Q,fm,-cE[0],cE[1]);run(e<0?[[-.8,SP+rc],[-.8,SP+rc*1.2]]:[[.8,SP+rc*1.2],[.8,SP+rc]],M(0x57544c,0,0,[1,1],.3),-cE[0],cE[1]);for(let z=-cE[0]+1.5;z<cE[1];z+=3)for(let i=1;i<Q.length;i++){const a=Q[i-1],c=Q[i];quad(jm,[L(z-.02,a[0],a[1]-.015),L(z-.02,c[0],c[1]-.015),L(z+.02,c[0],c[1]-.015),L(z+.02,a[0],a[1]-.015)])}}run([[-.8,SP+rc*1.2],[.8,SP+rc*1.2]],M(0x6a675e,0),-cE[0],cE[1])}else run(arcP(-PI_,PI_,SP,rc),cM,-cE[0],cE[1]);const pM=th.ce2?M(th.ce2,14,th.ce2,[.22,1],.35,1,1):cM;run(arcP(PO_,out,SP,rs),pM);run(arcP(-out,-PO_,SP,rs),pM)}
 else if(s.k==='v'){run(arcP(-out,out,2.5,3.15,28),cM);if(ct==='orn'){const pr=arcP(-out,out,2.5,3.09,28).slice(12,17);run(pr,M(th.or[0],9,th.or[1],[1,1],.1,1,1))}}
 else{const fM=ct==='slat'?M(th.ce,14,th.ce,[.8,1],.35,1):M(th.ce,ct==='pyr'?0:0,th.ce,[1,1],.05,1);run([[-out,SP],[out,SP]],fM,-cut[0],cut[1]);for(const [a,c] of[[-Lh,-cut[0]],[cut[1],Lh]])if(c-a>.1)for(const e of[-1,1])run(e<0?[[-out,SP],[-2.4,SP]]:[[2.4,SP],[out,SP]],fM,a,c);
  if(ct==='beam')for(let z=-Lh+2;z<Lh;z+=(th.st||4))if(z>-cut[0]&&z<cut[1])for(const [t0,t1] of side?[[-out,out]]:[[-out,out]])b.box(L(z,0,SP-.14),out*2,.28,.5,0,1,M(th.ce,0,th.ce,[1,1],.05));
  if(ct==='cof'){for(let z=-Lh+3;z<Lh-2;z+=3)if(z>-cut[0]&&z<cut[1])box(z,0,SP-.1,HW*1.1,.2,.35,M(th.ce,0));for(const t of[-HW*.55,0,HW*.55])box(0,t,SP-.1,.35,.2,s.L-2,M(th.ce,0))}
  if(ct==='pyr'){const pm=M(th.ce,0,th.ce,[1,1],.9);for(let z=-Lh+2.5;z<Lh-1;z+=2)if(z>-cut[0]&&z<cut[1])for(let t=-HW*.45;t<=HW*.45+.01;t+=HW*.3){const c=L(z,t,SP-.04),k=.85,a=V(-t,SP-.75,z),p=[[-k,-k],[k,-k],[k,k],[-k,k]].map(([x,w])=>V(c.x+x,c.y,c.z+w)),o=b.k(pm);for(let i=0;i<4;i++){const n=o.p.length/3;for(const v of[p[i],p[(i+1)%4],a])o.p.push(v.x,v.y,v.z);o.i.push(n,n+1,n+2)}}}}
 // ---- колійні стіни
 const wp=th.wp===undefined?1:th.wp,wM=M(th.wa,wp,wp===11?th.wc:th.wa,wp===2?[.15,.15]:wp===11?[2.6,.42]:wp===14?[.9,1]:[.95,.6],.3,1),wT=deep?SP:s.k==='v'?2.5:SP-(ct==='beam'?.28:0),w2=M(th.w2,th.w3||1,th.w3?th.wa:th.w2,[.9,.4],.3,1),bas=M(th.bs||0x232324,3,0,[.9,.6],.35,1),y0=.15,y1=wT-.5;
 for(const e of[-1,1]){const S=(a,c,m)=>run(e>0?[[out,c],[out,a]]:[[-out,a],[-out,c]],m);S(-1.5,y0,bas);S(y0,y1,wM);S(y1,wT+.01,w2);
  if(th.wz)for(let z=-Lh+1;z<Lh;z+=1.1)box(z,e*(out-.03),.45,.04,.5,.5,M(th.w2,0,th.w2,[1,1],.2));
  if(th.wq)for(let z=-Lh+4;z<Lh;z+=8)box(z,e*(out-.05),1.25,.1,2.3,.7,M(th.w2,1,th.w2,[.7,.6],.2));
  // дверцята шаф
  for(let z=-Lh+9;z<Lh-6;z+=26)box(z,e*(out-.04),.95,.06,1.7,.8,brass)}
 if(th.fence)for(const t of[-.25,.25])run([[t,-1.4],[t,.35]],M(th.fence,14,th.fence,[.25,1],.4));
 // ---- пілони й аркади
 const cp=th.cp===undefined?1:th.cp,coM=M(th.co||0xcccccc,cp,th.c2||th.co,cp===6?[2.35,2.75]:[1.1,.62],.38),st=deep?(s.k==='d'?4.9:7.4):th.st||6;
 const arcade=(t0,t1,bay,a,sy,r,top,m,n=14,mr=m)=>{const N=Math.floor((s.L-4)/bay),zz=[];for(let i=0;i<N;i++)zz.push((i-(N-1)/2)*bay);for(const t of[t0,t1]){for(const z of zz){const k=[[z-bay/2,0]];for(let i=0;i<=n;i++){const x=-Math.cos(i/n*Math.PI)*a;k.push([z+x,r?sy+r*Math.sin(i/n*Math.PI):sy])}
    quad(m,[L(z-bay/2,t,0),L(z-a,t,0),L(z-a,t,top),L(z-bay/2,t,top)]);quad(m,[L(z+a,t,0),L(z+bay/2,t,0),L(z+bay/2,t,top),L(z+a,t,top)]);for(let i=1;i<=n;i++)quad(m,[L(k[i][0],t,k[i][1]),L(k[i+1][0],t,k[i+1][1]),L(k[i+1][0],t,top),L(k[i][0],t,top)])}
   for(const e of[-1,1]){const z=e*N*bay/2;quad(m,[L(z,t,0),L(e*Lh,t,0),L(e*Lh,t,top),L(z,t,top)])}}
  for(const z of zz){quad(mr,[L(z-a,t0,0),L(z-a,t1,0),L(z-a,t1,sy),L(z-a,t0,sy)]);quad(mr,[L(z+a,t0,0),L(z+a,t1,0),L(z+a,t1,sy),L(z+a,t0,sy)]);for(let i=0;i<n;i++){const f=j=>[z-Math.cos(j/n*Math.PI)*a,r?sy+r*Math.sin(j/n*Math.PI):sy],p=f(i),q=f(i+1);quad(mr,[L(p[0],t0,p[1]),L(p[0],t1,p[1]),L(q[0],t1,q[1]),L(q[0],t0,q[1])])}}return zz};
 let open=[0];
 if(s.k==='l'){for(const e of[-1,1]){const m=coM,O=[-9,9],a=1.6;let z0=-Lh;for(const o of[...O,null]){const z1=o===null?Lh:o-a;for(const t of[PI_,PO_])quad(m,[L(z0,e*t,0),L(z1,e*t,0),L(z1,e*t,SP),L(z0,e*t,SP)]);if(o!==null){for(const z of[o-a,o+a])quad(m,[L(z,e*PI_,0),L(z,e*PO_,0),L(z,e*PO_,2.7),L(z,e*PI_,2.7)]);quad(m,[L(o-a,e*PI_,2.7),L(o+a,e*PI_,2.7),L(o+a,e*PO_,2.7),L(o-a,e*PO_,2.7)]);for(const t of[PI_,PO_])quad(m,[L(o-a,e*t,2.7),L(o+a,e*t,2.7),L(o+a,e*t,SP),L(o-a,e*t,SP)]);z0=o+a}}}open=[-9,9];
  for(const e of[-1,1])quad(coM,[L(e*15,-PI_,0),L(e*15,PI_,0),L(e*15,PI_,SP+rc),L(e*15,-PI_,SP+rc)])}
 else if(deep){const ar=th.cs==='a'||th.cs==='o',a=st*(s.k==='d'?.5:po)/ (s.k==='d'?1:1)*(s.k==='d'?.72:.5);
  for(const e of[-1,1]){if(s.k==='d'){// аркада на колонах
     const R=(th.cw||1.1)*.5,m=(PI_+PO_)/2,N=Math.floor((s.L-4)/st);open=arcade(e*PI_,e*PO_,st,st/2-R*.72,2.05,1.15,SP,M(th.co,-1+1,th.co,[1,1],.1));
     // нижню частину прибираємо візуально круглою колоною
     for(let i=0;i<=N;i++){const z=(i-N/2)*st;prism(z,e*m,R*1.55,20,0,.3,coM);prism(z,e*m,R*1.12,20,.3,1.5,coM,R*1.05);prism(z,e*m,R*1.05,20,1.5,2.05,M(th.mo?th.mo[0]:th.co,th.mo?9:1,th.mo?th.mo[1]:th.co,[.4,.3],.3),R*1.5)}
     if(th.mo)for(const z of open)for(const t of[PI_-.012,PO_+.012])for(let i=0;i<14;i++){const f=(j,d)=>[z-Math.cos(j/14*Math.PI)*(st/2-R*.72+d),2.05+(1.15+d*.7)*Math.sin(j/14*Math.PI)],p=f(i,.02),q=f(i+1,.02),u=f(i,.26),w=f(i+1,.26);quad(M(th.mo[0],9,th.mo[1],[1,1],.4),[L(p[0],e*t,p[1]),L(q[0],e*t,q[1]),L(w[0],e*t,w[1]),L(u[0],e*t,u[1])])}}
   else{open=th.cs==='m'?arcade(e*PI_,e*PO_,st,st*po/2,2.1,.8,SP,M(th.co,14,th.co,[.13,1],.16),3,M(th.c2,1,th.c2,[.55,.4],.4)):arcade(e*PI_,e*PO_,st,st*po/2,ar?1.75:2.7,ar?1.05:0,SP,coM);const N=open.length;
     for(let i=0;i<=N;i++){const z=(i-N/2)*st,w=st*(1-po);
      if(th.cs==='t')for(const t of[PI_-.06,PO_+.06])quad(M(th.c2,1,th.c2,[.5,.6],.4),[L(z-w*.18,e*t,.02),L(z+w*.18,e*t,.02),L(z+w*.42,e*t,2.95),L(z-w*.42,e*t,2.95)]);
      if(th.med&&i&&i<N){const mm=M(th.med,0,th.med,[1,1],.5),mr=M(th.med===0x5a4630?0xb9ad94:0xffffff,0,0,[1,1],.4);prism(z,0,0,3,0,0,mm);const R=Math.min(.78,w*.36);for(const [rr,d] of[[R,.03],[R*.72,.12]]){const o=b.k(d<.05?mr:mm),k=o.p.length/3;o.p.push(-e*(PI_-d),1.75,z);for(let j=0;j<=24;j++){const A=j/24*Math.PI*2;o.p.push(-e*(PI_-d),1.75+rr*Math.sin(A),z+rr*Math.cos(A));if(j)o.i.push(k,k+j,k+j+1)}}}
      if(th.ins&&i&&i<N)for(const [y,c] of[[.9,0x3f7d5c],[1.35,0xb5642a],[1.8,0x2c5f8a]])box(z,e*(PI_-.03),y,.05,.36,w*.5,M(c,9,0xd9a53a,[1,1],.4));
      if(i<N){const c=(i-(N-1)/2)*st;if(i%2)for(const zz of[z]){box(zz,e*(PO_+.32),.42,.5,.09,1.7,M(0x6b4a2e,14,0,[.12,1],.3));for(const d of[-.65,.65])box(zz+d,e*(PO_+.32),.2,.42,.4,.09,metal)}}}
     if(th.bs)for(const t of[PI_-.02,PO_+.02])for(let i=0;i<=N;i++){const z=(i-N/2)*st,w=st*(1-po);quad(M(th.bs,3,0,[.8,.5],.5),[L(z-w/2,e*t,0),L(z+w/2,e*t,0),L(z+w/2,e*t,.55),L(z-w/2,e*t,.55)])}
     // за ескалатором середнього залу немає: прорізи закрито
     for(const z of open){const k=z<0?0:1;if(cE[k]<Lh&&Math.abs(z)+st*po/2>cE[k])quad(coM,[L(z-st*po/2,e*(PO_-.05),0),L(z+st*po/2,e*(PO_-.05),0),L(z+st*po/2,e*(PO_-.05),SP),L(z-st*po/2,e*(PO_-.05),SP)])}
     // карниз
     const cz=M(th.cp===13||th.cs==='t'?0xe9e2d2:th.w2===undefined?th.co:th.ins?th.w2:th.co===0x5c3527?0x7a4a36:th.co,0,th.co,[1,1],.3);for(const [t,d] of[[PI_,-1],[PO_,1]])run([[e*t,SP-.28],[e*(t+d*.2),SP-.28],[e*(t+d*.26),SP],[e*t,SP]],cz,d<0?-cE[0]:-Lh,d<0?cE[1]:Lh)}}}
 // ---- колони мілких станцій
 const cols=[];if(!deep&&s.k!=='v'){const cw=th.cw||.8,CT=side||th.one?[0]:[-HW*.55,HW*.55];for(let z=-Lh+3;z<Lh-1;z+=st){open.push(z+st/2);for(const t of CT){cols.push([z,t]);const y=side?-1.5:0,m=th.cm?M(th.co,14,th.co,[.12,1],.9):coM,ms=th.cm?M(th.co,0,th.co,[1,1],1,0,1):M(th.co,cp,th.c2||th.co,[.7,.62],.4);
   if(th.cs==='q')box(z,t,(SP+y)/2,cw,SP-y,cw,m);else if(th.cs==='r')prism(z,t,cw/2,20,y,SP,ms);else if(th.cs==='x')prism(z,t,cw/2,6,y,SP,m);else if(th.cs==='r4')for(const a of[-.32,.32])for(const c of[-.32,.32])prism(z+a,t+c,cw/2,14,y,SP,ms);
   if(y===0)box(z,t,.09,cw*(th.cs==='r4'?2.9:1.18),.18,cw*(th.cs==='r4'?2.9:1.18),M(0x3a3836,3,0,[1,1],.4));
   if(th.cap===1){prism(z,t,cw*.55,6,SP-1.25,SP-.35,lamp,cw*.72);prism(z,t,cw*.6,6,SP-1.35,SP-1.22,brass,cw*.66)}
   if(th.cap===2)prism(z,t,cw*.7,4,SP-1.1,SP,coM,cw*1.35,.5);
   if(th.cap===3){prism(z,t,cw*.52,20,SP-1.15,SP-.05,M(0xf2efe6,0,0,[1,1],.2),cw*1.25);for(let i=0;i<8;i++){const a=i/8*6.283;box(z+Math.sin(a)*cw*.92,t+Math.cos(a)*cw*.92,SP-.55,.07,.8,.07,lamp)}}}
   }if(CT.length>1)for(const t of CT)run([[t-cw*.45,SP],[t-cw*.45,SP-.38],[t+cw*.45,SP-.38],[t+cw*.45,SP]],M(th.ce===0x131518?0x1d4d80:th.ce,0,th.ce,[1,1],.1));open=open.slice(1)}
 // ---- світло
 const li=th.li,cy=deep?SP+rc:topf(0),every=(d,f,m=4)=>{const n=Math.floor((s.L-m*2)/d);for(let i=0;i<=n;i++){const z=(i-n/2)*d;if(z>-Math.min(cE[0],cut[0])+1.5&&z<Math.min(cE[1],cut[1])-1.5||m===3)f(z,i)}},tl=(t,y,w,m=lamp,z0=-Lh+2,z1=Lh-2)=>run([[t-w/2,y],[t+w/2,y]],m,z0,z1);
 const seg=(t,y,w,len,gap)=>every(len+gap,z=>{if(Math.abs(t)<2.4&&(deep||!side)&&(z<-Math.min(cE[0],cut[0])+1||z>Math.min(cE[1],cut[1])-1))return;box(z,t,y,w,.07,len,lamp)},3);
 const hang=(z,t,y0,y1,m=brass)=>box(z,t,(y0+y1)/2,.05,y1-y0,.05,m);
 if(deep)for(const e of[-1,1]){const t=e*(PO_+1.7);seg(t,topf(t)-.12,.32,2.6,.8);light(t,topf(t)-.5,.85)}
 else if(!side&&s.k!=='v'&&!['stars'].includes(li)){const t=HW+.35;for(const e of[-1,1]){seg(e*t,SP-(ct==='beam'?.32:.06),.26,2.4,1.4);light(e*t,SP-.6,.6)}}
 if(side)for(const e of[-1,1]){seg(e*4.4,SP-.06,.4,4.6,.9);light(e*4.4,SP-.5,1)}
 if(li==='corn'){for(const e of[-1,1]){tl(e*(PI_-.12),SP+.06,.16);light(e*(PI_-.35),SP+.12,.62)}}
 if(li==='line'){seg(0,cy-.1,.5,3.6,.4);light(0,cy-.5,1.25)}
 if(li==='wide'){seg(0,cy-.12,1.7,2.2,.25);light(0,cy-.6,1.5)}
 if(li==='slot'){for(let z=-cE[0]+1;z<cE[1]-1;z+=.62)box(z,0,SP+rc*1.2-.08,1.3,.05,.5,lamp);for(let z=-cE[0]+3;z<cE[1]-2;z+=6)box(z,0,SP+rc+.05,1.6,.1,.09,M(0x5a574f,0));light(0,SP+rc-.1,1.7)}
 if(li==='two'){const t=deep?1.35:2.3;for(const e of[-1,1]){seg(e*t,topf(t)-.08,.3,2.4,1);light(e*t,topf(t)-.5,.8)}}
 if(li==='side'&&!side){for(const e of[-1,1]){const t=HW*.55-.85;seg(e*t,SP-.06,.2,2.6,1.4)}light(0,SP-.5,.75)}
 if(li==='panel'){const t=deep?0:HW*.24;every(deep?6:4,z=>{for(const e of deep?[0]:[-1,1])box(z+(deep?0:2),e*t,cy-.1,deep?.9:.7,.08,deep?1.4:1.5,lamp)});light(0,cy-.5,1.05)}
 if(li==='trans'){every(3.1,z=>{const y=t=>topf(t)-.07;const w=s.k==='v'?out*.94:HW*.95;let p=null;for(let i=0;i<=10;i++){const t=-w+2*w*i/10,q=L(z,t,y(t));if(p&&!(ct==='orn'&&Math.abs(t-w/10)<1.7))quad(lamp,[p,q,V(q.x,q.y,q.z+.5),V(p.x,p.y,p.z+.5)]);p=q}},2);light(-3,cy-.6,.85);light(3,cy-.6,.85)}
 if(li==='ring'){every(deep?9:7,z=>{ringG(z,0,cy-(deep?.75:.35),deep?1.05:1.35,.13,lamp);ringG(z,0,cy-(deep?.62:.22),deep?1.05:1.35,.16,steel);if(deep)hang(z,0,cy-.7,cy)});light(0,cy-.8,1.15);U.uPer.value=deep?9:7}
 if(li==='globe'){every(deep?st*2:10,z=>{const y=cy-1.05;hang(z,0,y,cy);ringG(z,0,y,.8,.05,brass);for(let i=0;i<8;i++){const a=i/8*6.283;ball(z+Math.sin(a)*.8,Math.cos(a)*.8,y+.16,.17,lamp)}ball(z,0,y-.15,.24,lamp)});light(0,cy-1,1.15);U.uPer.value=deep?st*2:10}
 if(li==='cluster'){every(12,z=>{const y=cy-.35;for(let r=0;r<3;r++)for(let i=0;i<5+r*5;i++){const a=i/(5+r*5)*6.283;prism(z+Math.sin(a)*(.2+r*.34),Math.cos(a)*(.2+r*.34),.07,6,y-.5+r*.13,y+.25,lamp)}});light(0,cy-.7,1.1);U.uPer.value=12}
 if(li==='tubes'){every(st,z=>{for(const e of[-1,0,1])for(const q of[-.34,.34])prism(z+q,e*.26,.055,6,cy-1.05,cy-.25,lamp);box(z,0,cy-.18,.9,.1,1,brass)});light(0,cy-.8,1.15);U.uPer.value=st}
 if(li==='candle'){every(st*2,z=>{const y=cy-1.35;hang(z,0,y,cy);ringG(z,0,y,.95,.09,brass);ringG(z,0,y+.45,.5,.06,brass);for(let i=0;i<14;i++){const a=i/14*6.283;prism(z+Math.sin(a)*.95,Math.cos(a)*.95,.045,6,y+.05,y+.34,lamp)}});light(0,cy-1.1,1.2);U.uPer.value=st*2}
 if(li==='star'){every(st*1.5,z=>{const y=cy-.9;hang(z,0,y,cy);for(let i=0;i<9;i++){const a=i*2.4,e=.35+i%3*.28,yy=y+((i*7)%5-2)*.12;box(z+Math.sin(a)*e*.5,Math.cos(a)*e*.5,yy,.035,.035,e,brass);ball(z+Math.sin(a)*e,Math.cos(a)*e,yy,.075,lamp)}});light(0,cy-.8,1.15);U.uPer.value=st*1.5}
 if(li==='cross'){every(3.2,z=>{for(const e of[-1,1]){const t=1.55,y=topf(t)-.1;b.box(L(z,e*t,y),.42,.07,2.5,e*.5,.86,lamp)}});light(-1.5,cy-.8,.75);light(1.5,cy-.8,.75)}
 if(li==='spots'){every(1.7,z=>{ball(z,0,cy-.22,.2,lamp);prism(z,0,.27,12,cy-.2,cy,brass)});light(0,cy-.4,1.2)}
 if(li==='stars'){let r=5;const rn=()=>(r=(r*16807)%2147483647)/2147483647;for(let i=0;i<420;i++)box((rn()-.5)*(s.L-4),(rn()-.5)*out*1.9,SP-.05,.07,.05,.07,lamp);for(const e of[-1,1])for(let z=-Lh+2;z<Lh;z+=2.2)box(z,e*HW*.55,SP-.42,.16,.07,.16,lamp);light(0,SP-.5,.5);for(const e of[-1,1])light(e*(HW-.4),SP-.5,.5)}
 if(li==='cap')light(0,SP-.7,1.15);
 if(li==='big'){every(9,z=>{ringG(z,0,cy-.55,1.25,.16,M(0xf4f1ea,0,0,[1,1],.2));for(let i=0;i<7;i++){const a=i/7*6.283;ball(z+Math.sin(a)*.75,Math.cos(a)*.75,cy-.62,.24,lamp)}ball(z,0,cy-.7,.32,lamp)});light(0,cy-.8,1.3);U.uPer.value=9}
 if(li==='drops'){every(12,z=>{ringG(z,0,cy-.12,1.15,.12,brass);for(let i=0;i<11;i++){const a=i*2.4,e=.18+.07*i;const y=cy-.45-((i*5)%4)*.28;hang(z+Math.sin(a)*e,Math.cos(a)*e,y,cy-.1);ball(z+Math.sin(a)*e,Math.cos(a)*e,y,.12,lamp)}});light(0,cy-1,1.35);U.uPer.value=12}
 if(li==='torch'||th.tor){every(11,z=>{prism(z,0,.28,14,0,.12,metal);prism(z,0,.05,8,.1,3,metal);for(let i=0;i<4;i++){const a=i*1.571;ball(z+Math.sin(a)*.32,Math.cos(a)*.32,3,.19,lamp)}for(const e of[-1,1])box(z,e*.75,.44,.45,.08,1.8,M(0x2f4f8a,0,0,[1,1],.4))});light(0,3.3,1);if(li==='torch')light(0,cy-.7,.55)}
 if(s.k==='v'&&li!=='torch'&&!th.tor)every(17,z=>{box(z,0,.44,.95,.09,2.4,M(0x6b4a2e,14,0,[.12,1],.3));for(const d of[-.9,.9])box(z+d,0,.2,.7,.4,.1,metal)});
 if(!deep&&cols.length&&!side)cols.forEach(([z,t],i)=>{if(i%6===2)box(z+st/2,t,.44,.5,.09,1.8,M(0x6b4a2e,14,0,[.12,1],.3)),box(z+st/2,t,.2,.35,.4,1.3,metal)});
 const bp=new Bld(); // заглушки отворів, якими під час прогулянки не йдуть
 // ---- торці
 for(const e of[-1,1]){const ex=ends[e>0?1:0],zc=e*cE[e>0?1:0],z=e*Lh,m=M(th.wa,wp===2||wp===11?1:wp,th.wa,[.95,.6],.25,0),oh=deep?2.9:Math.min(3.1,cy-.6),ow=deep?(s.k==='d'?2.4:PI_-.25):2.3,wh=(t0,t1,z,hs,up)=>{for(const h of hs){const o=bp.k(m),n=o.p.length/3,zz=z+e*.07;for(const [t,y] of[[h.t-h.w/2-.05,h.y],[h.t+h.w/2+.05,h.y],[h.t+h.w/2+.05,Math.min(h.y+h.h+h.r+.05,topf(h.t)+.05)],[h.t-h.w/2-.05,Math.min(h.y+h.h+h.r+.05,topf(h.t)+.05)]]){const v=L(zz,t,y);o.p.push(v.x,v.y,v.z)}o.i.push(n,n+1,n+2,n,n+2,n+3)}const n=Math.ceil((t1-t0)/.14);for(let i=0;i<n;i++){const a=t0+(t1-t0)*i/n,c=t0+(t1-t0)*(i+1)/n,m0=(a+c)/2,T1=up&&Math.abs(m0)<2.4?SP+4.1:topf(m0)+.06,h=hs.find(o=>Math.abs(m0-o.t)<o.w/2);const q=(y0,y1)=>{if(y1-y0>.02)quad(m,[L(z,a,y0),L(z,c,y0),L(z,c,y1),L(z,a,y1)])};if(!h)q(0,T1);else{q(0,h.y);const Y=t=>h.y+h.h+h.r*Math.sqrt(Math.max(0,1-((t-h.t)/(h.w/2))**2))-.05,ya=Y(a),yc=Y(c);if(T1>Math.min(ya,yc))quad(m,[L(z,a,Math.min(ya,T1)),L(z,c,Math.min(yc,T1)),L(z,c,T1),L(z,a,T1)])}}},wal=(t0,t1,y0f,z=e*Lh)=>{const n=Math.max(1,Math.ceil((t1-t0)/.3));for(let i=0;i<n;i++){const a=t0+(t1-t0)*i/n,c=t0+(t1-t0)*(i+1)/n;quad(m,[L(z,a,y0f),L(z,c,y0f),L(z,c,topf(c*.9999)+.07),L(z,a,topf(a*.9999)+.07)])}};
  if(side){for(const k of[-1,1])wh(Math.min(k*3.45,k*out),Math.max(k*3.45,k*out),z,ex?ex.holes:[]);wal(-3.45,3.45,3.5)}
  else{const I=HW+.01;if(ex&&deep){wal(-I,-PI_,0);wal(PI_,I,0);wh(-PI_,PI_,zc,ex.holes);if(cE[e>0?1:0]>Lh)for(const k of[-1,1])quad(m,[L(z,k*PI_,0),L(zc,k*PI_,0),L(zc,k*PI_,SP+.05),L(z,k*PI_,SP+.05)]);if(cE[e>0?1:0]>Lh)run([[-PI_,0],[PI_,0]],flM,Math.min(z,zc),Math.max(z,zc))}else if(ex){const ct2=!deep&&s.k!=='v'&&cut[e>0?1:0]<Lh-.3;wh(-I,I,z,ex.holes,ct2);if(ct2){const c0=e*cut[e>0?1:0],mm=M(th.ce,0,th.ce,[1,1],.05);for(const k of[-2.4,2.4])quad(mm,[L(c0,k,SP),L(z,k,SP),L(z,k,SP+4.1),L(c0,k,SP+4.1)]);quad(mm,[L(c0,-2.4,SP),L(c0,2.4,SP),L(c0,2.4,SP+4.1),L(c0,-2.4,SP+4.1)]);quad(mm,[L(c0,-2.4,SP+4.1),L(c0,2.4,SP+4.1),L(z,2.4,SP+4.1),L(z,-2.4,SP+4.1)]);}}else{wal(-I,I,0);const A=th.art||[th.w2,th.wa],pw=deep?PI_*1.5:4.6;for(const [d,w,h,mm] of[[.05,pw+.3,2.5,M(0x4a4038,0,0,[1,1],.4)],[.1,pw,2.2,M(A[0],9,A[1],[1,1],.4)]])box(z-e*d,0,1.6,w,h,.08,mm)}wal(-out,-HW,3.4);wal(HW,out,3.4)}
  // тунелі далі від станції
  const tu=M(0x57534d,14,0,[1.4,1],0,1,1);for(const k of[-1,1]){const c=k*(side?2:HW+1.45),pr=Array.from({length:17},(_,i)=>{const a=(215-250*i/16)*Math.PI/180;return[c+2.75*Math.cos(a),.55+2.75*Math.sin(a)]});run(pr,tu,e>0?Lh:-Lh-46,e>0?Lh+46:-Lh);const zc=e*(Lh+45.8);quad(dkm,[L(zc,c-2.9,-2),L(zc,c+2.9,-2),L(zc,c+2.9,3.6),L(zc,c-2.9,3.6)]);for(let q=6;q<44;q+=8)box(e*(Lh+q),c-k*2.35,1.6,.1,.14,.9,glow(0xb89a6a))}}
 // ---- назва на колійних стінах і покажчики
 const txt=(t,w,h,f,bg,fg,al='center')=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');if(bg){x.fillStyle=bg;x.fillRect(0,0,w,h)}x.fillStyle=fg;x.font=f;x.textAlign=al;x.textBaseline='middle';const q=x.measureText(t).width;if(q>w*.94){x.translate(w/2,0);x.scale(w*.94/q,1);x.translate(-w/2,0)}x.fillText(t,al==='center'?w/2:w*.04,h*.54);const T1=new T.CanvasTexture(c);T1.encoding=T.sRGBEncoding;T1.anisotropy=8;return T1};
 {const lum=lin(th.wa),dark=lum.r*.3+lum.g*.6+lum.b*.1>.16,t=txt(s.n.toUpperCase().split('').join('\u200a'),1024,128,'700 92px Onest,Arial,sans-serif',null,dark?'#2a2320':'#efe6d2'),ln=Math.min(13,2.2+s.n.length*.62),mt=new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,color:0xcfcfcf}),pg=new T.PlaneGeometry(ln,ln/8);
  for(const e of[-1,1])for(const z of s.L>90?[-30,0,30]:[0]){const q=new T.Mesh(pg,mt);q.position.copy(L(z,e*(out-.07),Math.min(1.75,(y0+y1)/2+.35)));q.rotation.y=e>0?Math.PI/2:-Math.PI/2;g.add(q)}
  const nx=X.dirs;if(nx)for(const e of[-1,1]){const tt=nx[e>0?0:1];if(!tt)continue;const c=txt('До станції '+tt,1024,96,'600 54px Onest,Arial,sans-serif','#174a94','#ffffff'),m=new T.MeshBasicMaterial({map:c}),pt=side?e*4.6:deep?e*(PO_+1.5):e*(HW-1.3),y=side||!deep&&s.k!=='v'?SP-.75:3.05;for(const z of[-22,22])for(const f of[0,Math.PI]){const q=new T.Mesh(new T.PlaneGeometry(2.9,.27),m);q.position.copy(L(z+(f?-.03:.03),pt,y));q.rotation.y=f;g.add(q)}for(const z of[-22,22])for(const d of[-1.2,1.2])hang(z,pt+d,y+.13,Math.min(topf(pt+d),y+2.4),metal)}}
 const pl=new T.Group();bp.done(pl);pl.visible=false;g.add(pl);b.done(g);g.traverse(o=>{if(o.isMesh)o.frustumCulled=true});
 g.position.set(s.x,s.y,s.z);g.rotation.y=Math.atan2(s.ux,s.uz);
 return{g,sh:{k:s.k==='v'?2:deep?1:0,out,PI_,PO_,SP,rc,z:deep?cE:[Lh,Lh],Lh},pl,cE,cut,open:open.filter(z=>z>-cE[0]+2&&z<cE[1]-2),lane:side?5.4:deep?(PO_+HW)/2-.15:HW-1.7,mid:th.one?HW*.45:li==='torch'||th.tor?1.5:0}}}})();
