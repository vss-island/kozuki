/* The picture of the home page: the symbol of a project in a landscape. It comes apart and locks back together. */
{
const calm = matchMedia('(prefers-reduced-motion:reduce)');

/* Every symbol says where it floats (at), how big it gets (reach, squared), its shape (map) and its surface (skin).
   One that has work to do once for every pixel does it in pre.
   T is the time, and O goes from 0 (whole) to about .5 (apart). The ground is at y = -1.95. */
const symbols={
stone:`
const float H=.46;
vec3 at(){return vec3(0,.42+sin(T*.6)*.07,0);}
float reach(){return 6.6+O*7.;}
float S(){return H*2.+.035+O*.5;}
vec3 turn(vec3 p){p.xz*=rot(.62+T*.09+M.x*.35);p.yz*=rot(.0+M.y*.12);return p;}
float lay(float y){return clamp(floor(y/S()+.5),-1.,1.);}
vec3 loc(vec3 p,out vec3 id){float L=lay(p.y);p.xz*=rot(L*O*.75);id=clamp(floor(p/S()+.5),-1.,1.);return p-id*S();}
float map(vec3 p){vec3 id,q;q=loc(turn(p),id);q=abs(q)-H+.03;float s=length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-.03;float y=turn(p).y,e=S()*.5-abs(y-id.y*S());return O>.001&&abs(y)<S()*1.5?min(s,max(e,0.)+.02+O*.14):s;}
vec3 skin(vec3 p,vec3 d,float t){vec3 n=nor(p),id,q=turn(p);vec3 l=loc(q,id);vec3 a=abs(l);vec2 u;vec3 s=id;
if(a.x>a.y&&a.x>a.z){u=l.zy;s+=vec3(sign(l.x)*3.,0,0);}else if(a.y>a.z){u=l.xz;s+=vec3(0,sign(l.y)*3.,0);}else{u=l.xy;s+=vec3(0,0,sign(l.z)*3.);}
u/=H*1.12;float g=carve(u*.5*1.18,s);
return etch(rock(p,d,n,h1(floor(l*70.)+id*9.)),g,t,.75+1.7*sweep(p.y)+.5*(1.-O)*step(.5,h1(s+id)));}`,

/* Ohara: the Tree of Knowledge. Its crown is made of carved blocks, and light climbs from the roots. */
tree:`
const float A=.31;
vec3 at(){return vec3(0,.12,0);}
float reach(){return 7.4+O*7.;}
float S(){return A*(1.+O*.62);}
vec3 leaf(vec3 p,out vec3 id){p.y-=.95+O*.25;p.xz*=rot(.4+T*.05+M.x*.3);float L=floor(p.y/S()+.5);p.xz*=rot(L*O*.5);id=floor(p/S()+.5);return p-id*S();}
float crown(vec3 id){vec3 e=id*A/vec3(2.1,1.,1.8);e.y+=.2;e.y*=e.y<0.?1.9:1.;return length(e)+h1(id+3.)*.24;}
float trunk(vec3 p){float a=atan(p.z,p.x),y=p.y+2.07,r=.3+.62*exp(-y*2.3)+.34*smoothstep(1.5,3.1,y)+.022*sin(a*9.+y*2.)+.03*sin(a*5.-y*1.3)*exp(-y);return max((length(p.xz)-r)*.62,p.y-.95);}
float isle(vec3 p){p.y+=2.2;vec3 r=vec3(1.75,.36,1.5);float k=length(p/r);return k*(k-1.)/length(p/(r*r));}
float map(vec3 p){float s=max(min(trunk(p),isle(p)*.8),-p.y-2.08);vec3 id,b=vec3(p.x/2.5,(p.y-.95-O*.25)/1.2,p.z/2.2)/(1.+O*.62);float far=(length(b)-1.)*1.1;if(far>.25)return min(s,far);
vec3 q=abs(leaf(p,id));float w=S()*.5-max(q.x,max(q.y,q.z));if(crown(id)<1.){q-=A*(.36+.11*h1(id))-.02;s=min(s,length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-.02);}return min(s,max(w,0.)+.025);}
vec3 skin(vec3 p,vec3 d,float t){vec3 n=nor(p),id,l=leaf(p,id);float tr=trunk(p),is=isle(p)*.8,g=9.;
float f=mod(T*.9,7.)-1.;float gl=.7;vec3 q=abs(l);
if(min(tr,is)<.012&&tr<is){float a=atan(p.z,p.x)*8./3.14159,y=p.y*4.2;vec2 c=vec2(a,y),k=floor(c+.5);g=one((c-k)*1.25,vec3(k,1.),vec3(2.))*.8+.004;gl=.55+2.2*exp(-sq((p.y+2.-f)*1.7));}
else if(is<.012){g=abs(fract(length(p.xz)*3.2-T*.25)-.5)*.3-.006;gl=.35;}
else{vec2 u;vec3 s=id;if(q.x>q.y&&q.x>q.z){u=l.zy;s.x+=sign(l.x)*30.;}else if(q.y>q.z){u=l.xz;s.y+=sign(l.y)*30.;}else{u=l.xy;s.z+=sign(l.z)*30.;}
g=one(u/A*1.5,s*.7,s)*1.;gl=.6+.5*step(.7,h1(id+7.))+2.*exp(-sq((length(p-vec3(0,.3,0))+2.1-f)*1.5));}
return etch(rock(p,d,n,h1(floor(p*60.))),g,t,gl);}`,

/* Tortoise: branches grow out of the shell, and are merged back into it. */
tortoise:`
const vec3 E=vec3(1.42,1.1,1.2);
vec3 at(){return vec3(-.12,-.98+sin(T*1.6)*.015,0);}
float reach(){return 6.4+O*8.;}
float grow(){return smoothstep(.03,.5,O);}
vec3 turn(vec3 p){p.xz*=rot(.42+sin(T*.21)*.3+M.x*.3);return p;}
float ell(vec3 p,vec3 r){float k=length(p/r);return k*(k-1.)/max(length(p/(r*r)),.001);}
float cap(vec3 p,vec3 a,vec3 b,float r){p-=a;b-=a;return length(p-b*clamp(dot(p,b)/dot(b,b),0.,1.))-r;}
const vec2 HX=vec2(1.,1.7320508);
vec2 hex(vec2 p,out vec2 c){p/=.56;vec2 a=floor(p/HX+.5)*HX,b=(floor((p-HX*.5)/HX+.5)+.5)*HX;c=dot(p-a,p-a)<dot(p-b,p-b)?a:b;p=abs(p-c);float e=.5-max(p.x,dot(p,HX*.5));c*=.56;return vec2(e*.56,0);}
float wide(){return 1.+O*.42;}
float plate(vec3 p,out vec2 c,out float e){float k=wide();vec2 h=hex(p.xz/k,c);e=h.x*k;vec3 q=p;q.xz-=c*(k-1.);q.y-=O*(.35+.5*h1(vec3(c*9.,2.)));vec2 z;float i=.28-max(abs(q.x-c.x),dot(abs(q.xz-c),HX*.5));float s=ell(q,E);return max(max(s,-s-.13),max(.018-i,-q.y));}
float twig(vec3 p,out float up){float g=grow(),d=9.;up=0.;if(p.y<.7||g<.02)return max(.9-p.y,.15)+(g<.02?9.:0.);p.y-=.95;float l=.74*g;for(int i=0;i<4;i++){float y=clamp(p.y,0.,l),r=.042-.005*float(i);float e=length(p-vec3(0,y,0))-r*g;if(e<d){d=e;up=(float(i)+y/max(l,.01))/4.;}
p.y-=l;e=length(p)-.08*g;if(e<d){d=e;up=10.+float(i)/4.;}p.x=abs(p.x);p.xy*=rot(.62-.1*float(i));p.xz*=rot(1.15);l*=.78;}return d;}
float body(vec3 p){float s=ell(p,E*vec3(.9,.86,.9));s=max(s,-p.y);vec3 r=p;r.y+=.05;s=min(s,ell(r,vec3(1.6,.17,1.38)));
float w=T*1.6;s=min(s,cap(p,vec3(1.35,-.1,0),vec3(1.85,.24+sin(T*.8)*.04,0),.17));s=min(s,ell(p-vec3(2.02,.36+sin(T*.8)*.05,0),vec3(.33,.25,.24)));s=min(s,cap(p,vec3(-1.5,-.1,0),vec3(-1.95,-.16,.08*sin(T)),.05));
if(p.y>.35)return s;vec3 q=p;q.z=abs(q.z);float f=p.z>0.?0.:3.14159;for(int i=0;i<2;i++){float x=i==0?.88:-.88,h=w+f+(i==0?0.:3.14159);s=min(s,cap(q,vec3(x,-.15,.72),vec3(x+sin(h)*.16,-.78+max(cos(h),0.)*.14,.76),.24));}return s;}
float map(vec3 p){p=turn(p);vec2 c;float e,u,s=body(p)*.85;float b=plate(p,c,e);s=min(s,b);if(abs(p.y-.5)<1.4)s=min(s,max(e,0.)+.02+(O>.01?O*.05:0.));return min(s,twig(p,u)*.9);}
vec3 skin(vec3 p,vec3 d,float t){vec3 n=nor(p),q=turn(p);vec2 c;float e,u,b=plate(q,c,e),w=twig(q,u)*.9,s=body(q)*.85;float g=9.,gl=.7;vec3 k=rock(p,d,n,h1(floor(q*60.)));
if(w<b&&w<s){if(u>9.)return etch(k,-1.,t,1.1+.5*sin(T*3.-u*9.));float f=fract(T*.45);float o=exp(-sq((u*1.2-f*1.5)*5.));return mix(k,G*(.8+1.3*o),clamp(o+(1.-smoothstep(0.,.5,O))*.6+.12,0.,1.));}
if(b<s){if(O>.02&&max(ell(q-vec3(c.x*(wide()-1.),O*(.35+.5*h1(vec3(c*9.,2.))),c.y*(wide()-1.)),E),-9.)<-.012)return k+HALO*.67*(.35+.65*O);float m=wide();vec2 v=(q.xz-c*m)/.56;v*=1.+.35*length(c);vec2 y=v*2.6;g=min(one(y,vec3(c*5.,1.),vec3(c*3.,4.)),abs(e/m-.055)*1.-.006);gl=.75+1.6*sweep(p.y)+.8*O*h1(vec3(c*7.,1.));return etch(k,g,t,gl);}
vec3 h=q-vec3(2.02,.36+sin(T*.8)*.05,0);if(q.x>1.9){float bl=step(.04,fract(T*.23));g=length(vec2(h.x-.13,h.y-.07))-.045*bl-.005;gl=1.5;}
else if(q.y>.02){g=abs(fract(length(q.xz)*4.-T*.6)-.5)*.2-.01;gl=1.;}
else if(q.y>-.2&&abs(q.y+.05)<.17){float a=atan(q.z,q.x)*14./3.14159;float z=floor(a+.5);g=one(vec2((a-z)*1.3,(q.y+.05)*8.5),vec3(z,2.,1.),vec3(1.))*.7+.004;gl=.6;}
return etch(k,g,t,gl);}`,

/* Punk Records: the apple that holds a brain. Facts fly in from everywhere and are kept inside. */
apple:`
vec3 at(){return vec3(0,.36+sin(T*.6)*.07,0);}
float reach(){return 5.6+O*9.;}
vec3 turn(vec3 p){p/=1.2;p.xz*=rot(.3+T*.1+M.x*.35);p.yz*=rot(M.y*.12);return p;}
const float W=1.0471976;
vec3 slice(vec3 p,out float id){float a=atan(p.z,p.x);id=floor(a/W+.5);p.xz*=rot(-id*W);return p;}
float edge(vec3 p){return p.x*.5-abs(p.z)*.8660254;}
float skinof(vec3 p){float r=length(p.xz);return length(vec2(r-.62-.06*p.y,p.y*.93))-.93;}
float box(vec3 q,float r){q=abs(q)-r+.02;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-.02;}
float frame(vec3 q){float r=length(q.xz);return min(min(edge(q)-.1,abs(q.y+.08)-.09),r-.5);}
float shell(vec3 q){float s=skinof(q);return max(max(abs(s+.05)-.05,frame(q)),.012-edge(q));}
vec3 fact(vec3 q,float id,float k){float o=smoothstep(0.,.55,O);float a=T*.8+id*2.+k*3.;return q-vec3(.92+o*(1.1+.25*sin(id*4.+k)),(k<.5?.42:-.5)+.06*sin(a),.0);}
float stem(vec3 p){p.y-=O*.5;vec3 a=p-vec3(0,.5,0);float y=clamp(a.y,0.,.85);float s=length(a-vec3(y*y*.3,y,0))-.055-.03*smoothstep(.6,.85,y);vec3 l=p-vec3(.52,1.28,0);l.xy*=rot(.45);l.y-=l.x*l.x*-.35;vec3 r=vec3(.46,.05,.2);float k=length(l/r);return min(s*.85,k*(k-1.)/max(length(l/(r*r)),.001)*.8);}
float core(vec3 p){return length(p)-.5-.02*sin(T*2.);}
float map(vec3 p){p=turn(p);float id;vec3 q=slice(p,id),v=q;v.x-=O*.75;float s=shell(v)*.9;for(int i=0;i<2;i++){vec3 f=fact(q,id,float(i));f.xz*=rot(T*.7+id);f.xy*=rot(T*.5);s=min(s,box(f,.105));}s=min(s,max(edge(q),0.)+.03);return 1.2*min(s,min(stem(p),core(p)));}
vec3 skin(vec3 p,vec3 d,float t){vec3 n=nor(p),P=turn(p);float id;vec3 q=slice(P,id),v=q;v.x-=O*.75;float g=9.,gl=.8,a=shell(v)*.9,b=core(P),c=stem(P);vec3 k=rock(p,d,n,h1(floor(P*60.)));
if(b<min(a,c)&&b<.02){vec3 e=P;e.xz*=rot(-T*.35);g=facet(e,2.2,vec3(5.));gl=1.+.6*sin(T*2.)+.6*(1.-O);k+=HALO*.48;return etch(k,g,t,gl);}
if(c<a&&c<.02){vec3 l=P-vec3(.52,1.28+O*.5,0);l.xy*=rot(.45);g=P.x>.28?min(abs(l.z)-.008,abs(fract((l.x-abs(l.z)*.8)*6.)-.5)*.16-.008):9.;return etch(k,g,t,.9);}
if(a<.02){float e=edge(v),y=v.y+.08;k+=tint(vec3(.10,.05,.06));if(abs(y)<.1){float z=v.z*5.5,m=floor(z+.5);g=one(vec2((z-m)*1.3,y*7.5),vec3(m,id,1.),vec3(3.))*.7;}else g=abs(e-.055)-.012;gl=.7+1.8*sweep(p.y);return etch(k,g,t,gl);}
float i=q.y>0.?0.:1.;vec3 f=fact(q,id,i);f.xz*=rot(T*.7+id);f.xy*=rot(T*.5);return etch(k,facet(f,1.,vec3(id,i,2.)),t,1.5);}`,

/* Synapse: a neuron. Signals run from its body to every node, and all of them fire when it snaps back. */
neuron:`
vec3 at(){return vec3(0,.42+sin(T*.6)*.07,0);}
float reach(){return 6.4+O*9.;}
vec3 turn(vec3 p){p/=1.18;p.xz*=rot(sin(T*.23)*.75+M.x*.4);p.yz*=rot(M.y*.15);return p;}
vec3 B[6];
vec3 node(int i){vec3 v=i==0?vec3(-1.3,.95,-.3):i==1?vec3(1.25,1.15,.25):i==2?vec3(-1.12,-1.08,.4):i==3?vec3(1.32,-.95,-.35):i==4?vec3(-.25,.35,1.6):vec3(.3,-.3,-1.45);float k=float(i);return v*(.88+O*.62)+.07*vec3(sin(T*.7+k*2.),cos(T*.9+k),sin(T*.5+k*4.));}
void pre(){for(int i=0;i<6;i++)B[i]=node(i);}
float size(int i){return i>3?.21:.27;}
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float link(vec3 p,vec3 b,float w,out float u){u=clamp(dot(p,b)/dot(b,b),0.,1.);float far=length(p-b*u);if(far>.7)return far-.25;vec3 s=vec3(sin(u*9.+T),cos(u*8.-T*.8),sin(u*7.+2.))*.07*sin(u*3.14159);s-=b*dot(s,b)/dot(b,b);return length(p-b*u-s)-w;}
float map(vec3 p){p=turn(p);float s=length(p)-.55,n=9.,u;for(int i=0;i<6;i++){vec3 b=B[i];float l=link(p,b,.035,u);l-=.1*exp(-u*5.);s=smin(s,l,.22);n=min(n,length(p-b)-size(i));}
s=min(s*.85,n);vec3 a=B[0],b=B[1],c=B[2],e=B[3];s=min(s,.85*link(p-a,b-a,.018,u));s=min(s,.85*link(p-b,e-b,.018,u));return 1.18*min(s,.85*link(p-c,e-c,.018,u));}
float fire(float u,float k){float a=fract(T*.42+k*.37);return exp(-sq((u-a*1.25)*7.));}
vec3 skin(vec3 p,vec3 d,float t){vec3 n=nor(p),q=turn(p);vec3 k=rock(p,d,n,h1(floor(q*60.)));float snap=smoothstep(.12,0.,O)*(.5+.5*sin(T*5.));
if(length(q)<.62){float g=facet(q,2.1,vec3(1.));return etch(k,g,t,1.+1.6*snap+.5*sin(T*2.6));}
float best=9.,bu=0.,bk=0.,u;for(int i=0;i<6;i++){vec3 b=B[i];float r=length(q-b);if(r<size(i)+.012){float hit=fire(1.,float(i));return etch(k+hit*HALO*.48,facet(q-b,1.,vec3(float(i),2.,1.)),t,.7+2.*hit+1.5*snap);}
float l=link(q,b,.035,u);if(l<best){best=l;bu=u;bk=float(i);}}
if(best>.12){return G*.77*(.6+.8*snap);}
float f=fire(bu,bk);return mix(k,G*(.8+1.6*f),clamp(.18+bu*.3+f+snap*.6,0.,1.));}`,

/* Kozuki: a hammer and a chisel carve one sign after another into a standing stone, until all of them shine. */
chisel:`
const vec3 HB=vec3(.86,1.3,.26);
float ST,HIT,DONE,AWAY,GONE,PAST;vec3 TIP,TA,TB,TC;
vec3 at(){return vec3(.3,.36+sin(T*.6)*.05,0);}
float reach(){return 15.;}
vec3 cell(float i){return vec3((mod(i,3.)-1.)*.5,.86-floor(i/3.)*.57,-HB.z);}
void pre(){float c=mod(T,11.);ST=min(c*1.45,12.);HIT=ST<12.?fract(ST):0.;PAST=ST<1.?9.:ST<12.?HIT:c*1.45-12.;GONE=smoothstep(9.9,10.8,c);DONE=smoothstep(8.3,8.8,c)*(1.-smoothstep(9.9,10.9,c));
float i=floor(ST);TIP=mix(cell(max(i-1.,0.)),cell(min(i,11.)),i<1.?1.:smoothstep(.2,.5,HIT));TIP=mix(TIP,cell(0.),smoothstep(9.2,10.2,c));
AWAY=smoothstep(8.45,9.2,c)*(1.-smoothstep(10.2,11.,c));TA=normalize(vec3(.1,.42,-1.));TB=normalize(cross(vec3(1,0,0),TA));TC=cross(TA,TB);TIP+=TA*(AWAY*.6+.06*smoothstep(.15,.25,HIT)*(1.-smoothstep(.45,.55,HIT))-.03*(1.-smoothstep(.0,.2,PAST)));}
vec3 turn(vec3 p){p/=1.24;p.xz*=rot(.66+sin(T*.2)*.12+M.x*.25);p.yz*=rot(M.y*.1);return p;}
float box(vec3 q,vec3 b,float r){q=abs(q)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
vec3 tool(vec3 p){p=(p-TIP)/1.2;return vec3(dot(p,TA),dot(p,TB),dot(p,TC));}
float iron(vec3 t){float w=mix(.02,.085,smoothstep(0.,.32,t.x));vec2 q=abs(t.yz);q.x-=0.;float o=max(max(q.x-w,q.y-.085),(q.x+q.y)*.7071-max(w,.06)*1.18);return max(o,abs(t.x-.44)-.44)*.8-.008;}
vec3 maul(vec3 t){float l=HIT<.7?smoothstep(.14,.7,HIT):1.-sq((HIT-.7)/.3);t-=vec3(1.128,-1.15,0);t.xy*=rot(.7*l+.3*AWAY);t.y-=1.15;return t;}
float hammer(vec3 h){float s=box(h,vec3(.24,.17,.17),.035);float y=h.y+.62;return min(s,max(length(h.xz)-.052-.018*smoothstep(-.3,-.6,y),abs(y)-.62));}
float chips(vec3 p){float d=9.;if(PAST>.6)return d;vec3 o=cell(floor(ST)-1.);for(int i=0;i<5;i++){float k=float(i);vec3 v=vec3(sin(k*2.4+floor(ST))*1.1,1.3+sin(k*4.1)*.7,-1.3-.5*cos(k*3.));vec3 q=p-o-v*PAST-vec3(0,-3.2*PAST*PAST,0);q.xy*=rot(PAST*9.+k);q.yz*=rot(PAST*7.);d=min(d,box(q,vec3(.045*(1.-PAST)),.004));}return d;}
float slab(vec3 p){p.x+=.03*sin(p.y*2.3);float r=box(p,HB,.05);float cut=dot(p-vec3(.72,1.2,0),vec3(.62,.78,0));return max(r,cut);}
float map(vec3 p){p=turn(p);float s=slab(p);vec3 t=tool(p);float b=length(t-vec3(.8,-.2,0))-1.6;if(b>.3)return min(s,b)*1.24;return min(min(s,min(iron(t),hammer(maul(t))*.9)),chips(p))*1.24;}
vec3 skin(vec3 p,vec3 d,float t){vec3 n=nor(p),q=turn(p),c=tool(q),h=maul(c);vec3 k=rock(p,d,n,h1(floor(q*60.)));float a=slab(q),b=iron(c),m=hammer(h)*.9,f=chips(q),g=9.,gl=.8;
if(f<min(a,min(b,m)))return G*1.6;
if(a<min(b,m)){if(q.z<-HB.z+.03){vec2 u=vec2(q.x/.5,(.86-q.y)/.57),z=clamp(floor(u+.5),vec2(-1,0),vec2(1,3));float i=z.y*3.+z.x+1.;float age=mod(T,11.)*1.45-i-1.;if(age>=0.){vec2 e=(u-z)*vec2(1.12,-1.27)*1.02;g=one(e,vec3(z,1.),vec3(6.,z.y*2.+3.,4.)-N)*1.3+.004;
g+=max(max(abs(e.x),abs(e.y))-.46,0.)*1.3+.3*GONE;gl=mix(.75+2.2*exp(-age*2.2)+1.3*DONE,.8,GONE);}g=min(g,abs(max(abs(q.x)-.76,abs(q.y)-1.2))-.007);if(g>.2)gl=.6;}
else{g=abs(max(abs(q.z)-.15,abs(q.y)-1.16))-.008;gl=.45+.6*DONE;}
k+=HALO*.5*exp(-length(q-TIP)*5.)*exp(-PAST*5.);return etch(k,g,t,gl);}
k=k*1.25+tint(vec3(.12,.05,.05));
if(b<m){g=abs(c.x-.72)-.02;gl=.8+1.6*exp(-PAST*6.);if(c.x<.1)gl=.5+2.*exp(-PAST*4.),g=c.x-.03-.1*exp(-PAST*4.);return etch(k,g,t,gl);}
if(h.y>-.2){vec2 u=abs(h.z)>.165?h.xy:h.xz;g=one(u*3.1,vec3(1.,2.,1.),vec3(4.,1.,2.))*.5;}else{g=abs(fract(h.y*5.)-.5)*.2-.012;g=h.y<-.75?g:9.;}
return etch(k,g,t,.9);}`,

/* Harald: a king of the giants, and the slightly shorter giants that he leads. They walk behind the woods. */
giants:`
vec3 at(){return vec3(-.05,1.42,0);}
float reach(){return 10.5;}
float UP;vec2 TURN;
void pre(){UP=smoothstep(.35,1.,O/.42);TURN=vec2(cos(.42),sin(.42));}
vec3 turn(vec3 p){p.y+=1.42;p.xz=vec2(p.x*TURN.x-p.z*TURN.y,p.x*TURN.y+p.z*TURN.x);return p;}
float cap(vec3 p,vec3 a,vec3 b,float r,float s){p-=a;b-=a;float h=clamp(dot(p,b)/dot(b,b),0.,1.);return length(p-b*h)-mix(r,s,h);}
float ell(vec3 p,vec3 r){float k=length(p/r);return k*(k-1.)/max(length(p/(r*r)),.001);}
float both(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
/* Where giant i stands, and how tall he is. The king is 0. */
vec4 who(int i){return i==0?vec4(.05,0,-1.15,2.36):i==1?vec4(-1.12,0,-.2,2.):i==2?vec4(1.1,0,-.05,2.04):i==3?vec4(-.1,0,1.15,2.12):i==4?vec4(-1.75,0,1.35,2.02):vec4(1.75,0,1.5,2.06);}
float ME,PART;
vec3 own(vec3 p,int i){vec4 w=who(i);p=(p-w.xyz)/w.w;return p;}
/* What is nearest: 1 cloth and mail, 2 cape and fur, 3 beard, 4 iron, 5 skin, 6 shield. */
float giant(vec3 p,float i){float king=i<.5?1.:0.,ph=T*1.9+i*2.1,sw=sin(ph),bob=abs(cos(ph))*.014;float d=9.,e;PART=1.;
vec3 l=p;float sd=l.x<0.?-1.:1.;float st=sw*sd;vec3 hip=vec3(.066*sd,.46+bob,0),foot=vec3(.075*sd,.045+max(cos(ph)*sd,0.)*.05,-st*.13),knee=mix(hip,foot,.52)+vec3(0,0,-.035-.02*max(cos(ph)*sd,0.));
d=min(cap(l,hip,knee,.066,.05),cap(l,knee,foot,.052,.042));d=min(d,ell(l-foot-vec3(0,-.008,-.04),vec3(.048,.04,.09)));
p.y-=bob;p.xz*=rot(sw*.09);p.x+=.012*sw;
float sk=max(length(p.xz*vec2(1.,1.35))-mix(.185,.135,smoothstep(.32,.56,p.y))-.006*sin(atan(p.z,p.x)*14.),abs(p.y-.44)-.12)*.8;d=both(d,sk,.03);
d=both(d,ell(p-vec3(0,.65,0),vec3(.165,.2,.12)),.05);d=both(d,ell(p-vec3(0,.765,.01),vec3(.215,.075,.105)),.05);
vec3 q=p;float r=p.x<0.?-1.:1.;q.x=abs(q.x);float raise=r<0.?UP:0.;float as=sw*r*.09;
vec3 sh=vec3(.205,.765,0),el=mix(vec3(.265,.62,.03+as),vec3(.33,.8,-.06),raise),ha=mix(vec3(.25,.5,-.1+as*1.6),vec3(.34,.965,-.1),raise);
float arm=min(cap(q,sh,el,.058,.046),cap(q,el,ha,.046,.036));d=both(d,arm,.03);
e=min(length(q-ha)-.043,ell(p-vec3(0,.915,-.012),vec3(.062,.078,.066)));if(e<d){d=e;PART=5.;}
e=ell(q-vec3(.17,.8,.01),vec3(.105,.055,.11))-.006*sin(q.x*90.)*sin(q.z*80.);if(e<d){d=e;PART=2.;}
e=ell(p-vec3(0,.805,-.068),vec3(.07,.1,.05)-vec3(.032,0,.012)*smoothstep(.0,-.09,p.y-.8));e+=.004*sin(p.x*170.+p.y*20.);if(e<d){d=e;PART=3.;}
e=max(ell(p-vec3(0,.945,0),vec3(.078,.092,.082)),.955-p.y-.012*step(abs(p.x),.012)*step(p.z,0.)*3.);
float hn=king>.5?1.25:1.;vec3 h=q-vec3(.066,.985,0);e=min(e,min(cap(h,vec3(0),vec3(.075,.012,-.005)*hn,.024,.02),min(cap(h,vec3(.075,.012,-.005)*hn,vec3(.115,.07,-.015)*hn,.02,.012),cap(h,vec3(.115,.07,-.015)*hn,vec3(.108,.135,-.03)*hn,.012,.002))));
if(king>.5){float a=atan(p.z,p.x);e=min(e,max(abs(length(p.xz)-.084)-.007,abs(p.y-.972)-.018-.022*abs(fract(a*1.114)-.5)*2.)*.7);}
/* The king carries a sword, the others axes, and shields in the other hand. */
if(r<0.){vec3 w=q-ha;w.yz*=rot(mix(1.05,.12,raise)+as);w.xy*=rot((king>.5?.5:.12)*raise);
if(king>.5){float bl=max(abs(w.x)-.034*(1.-smoothstep(.42,.56,w.y)),max(abs(w.z)-.008,abs(w.y-.31)-.25));if(bl*.8<d){d=bl*.8;PART=7.;}e=min(e,min(cap(w,vec3(0,-.07,0),vec3(0,.07,0),.013,.013),cap(w,vec3(-.075,.065,0),vec3(.075,.065,0),.013,.013)));}
else{float sf=cap(w,vec3(0,-.16,0),vec3(0,.32,0),.011,.011);vec2 v=w.yz-vec2(.27,-.075);float bl=max(max(abs(w.x)-.01,length(v)-.095),.055-length(v-vec2(.105,.03)));bl=max(bl,.055-length(v-vec2(-.105,.03)));e=min(e,min(sf,bl*.8));}}
if(e<d){d=e;PART=4.;}
if(king<.5&&r>0.){vec3 w=q-ha-vec3(.045,.03,-.03);w.xz*=rot(.75);float z=w.z+.35*dot(w.xy,w.xy);e=max(length(w.xy)-.165,abs(z)-.012)*.8;e=min(e,length(w-vec3(0,0,-.015))-.035);if(e<d){d=e;PART=6.;}}
if(king>.5||i>2.5){float y=clamp((.8-p.y)/.7,0.,1.);vec3 c=p-vec3(0,0,.105+.15*y*y+.02*sin(p.x*26.+T*1.7)*y+.03*sin(y*6.-T*2.6)*y);e=max(max(abs(c.z+c.x*c.x*.9)-.009,abs(p.x)-.165-.12*y),abs(p.y-.45)-.36)*.6;if(e<d){d=e;PART=2.;}}
return d;}
float map(vec3 p){p=turn(p);float d=9.;for(int i=0;i<6;i++){vec4 w=who(i);vec3 q=(p-w.xyz)/w.w;float b=max(length(q.xz)-.42,abs(q.y-.65)-.72);if(b*w.w>d)continue;if(b>.12){d=min(d,b*w.w);continue;}float e=giant(q,float(i))*w.w;if(e<d){d=e;ME=float(i);}}return d*.85;}
vec3 skin(vec3 p,vec3 d,float t){vec3 n=nor(p),q=turn(p);map(p);float i=ME;vec4 w=who(int(i+.5));q=(q-w.xyz)/w.w;giant(q,i);float m=PART,king=i<.5?1.:0.;
vec3 L=normalize(vec3(-.5,.6,-.65)),S=normalize(vec3(.35,.3,1.));float dif=max(dot(n,L),0.),rim=pow(1.-max(dot(n,-d),0.),2.5),ao=clamp(map(p+n*.12)/.1,0.,1.);
vec3 b=m<1.5?mix(NEAR,MID,.28):m<2.5?(king>.5?mix(BLOOM,MID,.55)*.8:mix(NEAR,FAR,.45)):m<3.5?mix(LOW,SUNC,king*.75)*.85:m<4.5?(king>.5&&q.y>.9?mix(LOW,vec3(.95,.72,.3),.65):mix(FAR,LOW,.45)*.8):m<5.5?mix(LOW,vec3(.62,.42,.34),.6):m<6.5?mix(NEAR,LEAFL,.3):mix(FAR,SUNC,.6);
float g=9.,gl=.9;vec3 k=q;
if(m<1.5){b*=.82+.3*step(.5,fract(q.y*46.+.5*step(.5,fract(q.x*30.))));g=min(abs(q.y-.555)-.011,abs(q.y-.335)-.006);if(king>.5&&q.y>.57)g=min(g,one((q.xy-vec2(0,.665))*7.,vec3(1.,2.,1.),vec3(5.,1.,3.))*.4);if(q.y<.3)g=9.;}
if(m>1.5&&m<2.5&&q.y<.74)g=king>.5?abs(abs(q.x)-.15-.115*clamp((.8-q.y)/.7,0.,1.))-.007:9.;
vec3 c=b*(.24+.95*dif)*(.45+.55*ao);if(m>3.5&&m<4.5)c+=SUNC*pow(max(dot(reflect(d,n),L),0.),14.)*.5;
if(m>5.5&&m<6.5){vec3 o=q-vec3(.0,0,0);float bob=abs(cos(T*1.9+i*2.1))*.014,sw=sin(T*1.9+i*2.1);o.y-=bob;o.xz*=rot(sw*.09);o.x+=.012*sw;o-=vec3(.25,.5,-.1+sw*.144)+vec3(.045,.03,-.03);o.xz*=rot(.75);g=min(one(o.xy*4.6,vec3(i,1.,2.),vec3(3.,i,1.))*.5,abs(length(o.xy)-.145)-.006);}
c+=mix(LOW,SUNC,.4)*rim*(.25+.75*max(dot(n,S),0.)+.2)*.75;
if(m>4.5&&m<5.5&&abs(q.y-.925)<.03&&q.z<0.){float e=length(vec2(abs(q.x+.012*sin(T*1.9+i*2.1))-.024,q.y-.925-abs(cos(T*1.9+i*2.1))*.014))-.007;g=e;gl=1.6;}
if(m>6.5)c=mix(c,G*1.1,.12+.75*UP)+HALO*.3*UP;
c=etch(c,g*2.,t,gl*(.75+.5*UP));return mix(c,mix(LOW,MID,.35),clamp(.05+.055*(t-5.6),0.,.35)+.35*smoothstep(.9,-.1,(p.y+1.42)));}`,
};
const says={
stone:'A carved stone cube floats over a windy field of lilies. It splits into shards, then locks back into one block.',
tree:'A great tree stands in a windy meadow. The carved blocks of its crown drift apart, then close again.',
tortoise:'A tortoise wades through calm water. The plates of its shell lift, a glowing tree of branches grows out, and then both fold back in.',
apple:'A carved apple floats around a glowing core, over a misty lagoon with towers of rock. It opens, sends out small blocks and takes them back in.',
neuron:'A neuron floats over a meadow, among fireflies. Signals run from its body to the nodes around it.',
chisel:'A hammer and a chisel carve signs into a stone that stands in high grass under a full moon. Each sign lights up as it is struck.',
giants:'A king of the giants leads a group of slightly shorter giants through a forest. He raises his sword, and signs light up on their shields.'};

/* The colours of the scene in every theme: what the red turns into, and the light of the carved signs with its halo. White stays white. */
const colors={
blood:[[1,0,0],[.55,.93,1],[.2,.62,.75]],
forest:[[.05,.62,.27],[1,.88,.5],[.7,.55,.2]],
ember:[[.93,.36,.03],[.55,.93,1],[.2,.62,.75]],
lagoon:[[.02,.52,.66],[1,.88,.5],[.7,.55,.2]],
cobalt:[[.13,.3,1],[.55,.93,1],[.2,.62,.75]],
obsidian:[[.27,.29,.36],[1,.8,.38],[.75,.48,.12]],
orchid:[[.6,.16,.95],[.55,.93,1],[.2,.62,.75]]};

/* The landscapes behind the symbols. Each colour is as the eye sees it: sky from the top to the horizon, sun, mountains
   from far to near, grass in shadow and in light, what blooms in it, and leaves in shadow and in light. */
const views={
blood:['2b1233','b8333c','ffb066','fff3d6','b8505a','3a1226','14201f','66753a','ff2f2a','6d0a18','ff4a2a'],
forest:['0d3a3a','3f8a6a','f6dd96','fff7d6','6fa886','123c2c','0c2e1a','7fae3e','fbe9a6','1d5a2a','d9b832'],
ember:['3a1c3c','c4552f','ffc56b','fff3cf','b8674a','43200f','331606','d98a2b','ffe0a0','8a3208','ff9a2a'],
lagoon:['06304a','1f8a9c','ffd9b0','fff6e2','4d9aa6','0a3440','05262c','3fa39a','ffe6c0','0f5a5e','ffab8a'],
cobalt:['050829','1c2b86','8c9cf0','f3f6ff','35459e','0a0f3c','060926','2f4dc0','9fe0ff','141f6c','7cc4ff'],
obsidian:['0a0f1e','26324e','93a0b8','fdf6e0','4a5876','10151f','0a0d13','5d6880','fff1cc','3a2a10','f0b64a'],
orchid:['1c0a3c','7a35a8','ffb3c8','fff0ee','8a56b0','26103e','190a2c','9a58c4','ffd6f0','5a1f7c','f08ad8']};
/* What each landscape has: lilies in the grass instead of plumes, a gate, trees, a forest that the symbol stands behind,
   water with some reeds instead of a meadow, towers of rock instead of the high mountain, fireflies instead of leaves. */
const lands={stone:{lilies:1,trees:1},tree:{trees:1},tortoise:{trees:1,water:1},apple:{water:1,towers:1},neuron:{lilies:1,trees:1,flies:1},chisel:{gate:1,trees:1},giants:{forest:1}};

const ground=`precision highp float;uniform vec2 R,C,M;uniform float T,Z;uniform sampler2D A,B;
float sq(float x){return x*x;}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float no(vec2 p){vec2 i=floor(p),f=p-i;f*=f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float unit(){return Z>.9?min(R.y,R.x*.55):min(R.y*.62,R.x*Z);}
const vec2 SUN=vec2(.17,.25);`;

/* Painted once for every size of the window, so it may take its time. */
const painting=({gate,trees,towers})=>`
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<6;i++){s+=a*no(p);p=p*mat2(1.6,1.2,-1.2,1.6)+7.3;a*=.5;}return s;}
float ridge(float x,float k){float s=0.,a=.5;x=x*(1.3+k*.35)+k*17.3;for(int i=0;i<7;i++){s+=a*(1.-abs(2.*no(vec2(x,k*3.+.5))-1.));x=x*2.03+3.1;a*=.47;}return s;}
/* Dabs of a brush: how bright the nearest one is. */
float dabs(vec2 p){vec2 i=floor(p),f=p-i;float d=9.,v=0.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=vec2(x,y),o=g+vec2(h(i+g),h(i+g+31.))-f;o*=rot(h(i+g+9.)*3.);o.x*=.6;float l=dot(o,o);if(l<d){d=l;v=h(i+g+57.);}}return v;}
/* The crown of a tree at c. x is how much of it covers the pixel, y how much light it gets. */
vec2 crown(vec2 p,vec2 c,float s,float k){vec2 q=(p-c)/s;float d=9.,l=0.;for(int i=0;i<9;i++){float n=float(i)+k*13.;vec2 o=vec2(h(vec2(n,1.))-.5,h(vec2(n,2.))-.5)*vec2(1.5,.75);o.y-=o.x*o.x*.35;float r=.26+.17*h(vec2(n,3.));vec2 e=q-o;e.y*=1.35;float m=length(e)-r;if(m<d){d=m;l=dot(e/r,normalize(SUN-c+vec2(0,.35)))*.5+.5;}}
d+=(fb(q*7.+k)-.5)*.34+(dabs(q*44.)-.5)*.1;return vec2(smoothstep(.012,-.012,d),l);}
void main(){float px=1./unit();vec2 p=(gl_FragCoord.xy-R*C)*px;float y=max(p.y,0.);
vec3 c=mix(LOW,MID,smoothstep(.0,.36,y));c=mix(c,TOP,smoothstep(.26,.95,y+.06*sin(p.x*2.)));
vec2 s=p-SUN;float r=length(s);
c=mix(c,LOW,.75*exp(-r*2.6));c=mix(c,SUNC,smoothstep(.302,.298,r)*.96);c+=(SUNC-c)*.5*exp(-max(r-.3,0.)*7.);
vec2 q=vec2(p.x*1.05+3.,p.y*3.1);vec2 w=vec2(fb(q*1.3),fb(q*1.3+5.2));float n=fb(q*vec2(.9,1.5)+w*1.3),m=fb(q*vec2(.9,1.5)+w*1.3-normalize(s*vec2(1.,2.)+.001)*.09);
float cl=smoothstep(.47,.74,n),li=clamp((n-m)*5.+.45,0.,1.);
vec3 cc=mix(mix(MID,TOP,.55),mix(LOW,SUNC,.45),li*(.35+.65*exp(-r*1.3)));c=mix(c,cc,cl*.82*smoothstep(-.02,.14,p.y)*(r<.3?.55:1.));
if(STARS>.5){vec2 g=floor(gl_FragCoord.xy/2.);c+=step(.9986,h(g))*h(g+3.)*smoothstep(.1,.5,p.y)*(1.-cl)*step(.32,r);}
for(int i=0;i<4;i++){float k=float(i);float hh=(.17-.038*k)+(.25-.05*k)*(ridge(p.x*.8,k)-.62);
${towers?'hh*=.55;':'if(i==0)hh=max(hh,.36-.62*pow(abs(p.x+.62),.82)+.012*no(vec2(p.x*60.,1.)));'}
float dy=hh-p.y;if(dy>-.01){float tx=fb(vec2(p.x*(16.-k*2.)+dy*9.*(p.x>-.62?1.:-1.),dy*(20.-k*2.)+k*9.));float lit=smoothstep(.42,.68,tx);
vec3 b=mix(FAR,NEAR,k/3.);b=mix(b,mix(LOW,SUNC,.2),lit*(.42-.09*k)*exp(-abs(p.x-SUN.x)*.8));if(i==0)b=mix(b,mix(LOW,SUNC,.55),smoothstep(.2,.3,p.y+(tx-.5)*.13)*.8);
b=mix(b,mix(MID,LOW,.7),(.62-.1*k)*smoothstep(.02,.2-.02*k,dy));c=mix(c,b,smoothstep(-px,px,dy));}}
${towers?`for(int i=0;i<3;i++){float k=float(i),W=.34-.02*k;for(int j=-1;j<2;j++){float n=floor(p.x/W+k*.43)+float(j),e=h(vec2(n,k+21.)),H=(.16+.3*e*e+.05*k),x=p.x-(n+.5-k*.43+(h(vec2(n,k+22.))-.5)*.55)*W,u=p.y/H;if(e<.25||u>1.15)continue;
float wd=(.035+.05*h(vec2(n,k+23.)))*(1.+.22*(fb(vec2(p.y*16.,n))-.5)*3.)*sqrt(max(1.-pow(max(u-.0,0.)/1.05,5.),0.));float dx=wd-abs(x+.012*sin(p.y*22.+n));float t=fb(vec2(p.x*34.,p.y*9.+n)),v=dabs(p*vec2(120.,150.));
float side=clamp(x/wd*sign(SUN.x-p.x)*.5+.5,0.,1.);vec3 b=mix(NEAR,FAR,.55-.2*k);b=mix(b,mix(LOW,SUNC,.35),smoothstep(.4,.75,t)*side*.6);float gr=smoothstep(.1,.2,fb(p*22.+n)-.62+.3*smoothstep(.6,1.,u));b=mix(b,mix(LEAFD,GRASSL,v*.6+.4*side),gr);
b=mix(b,mix(MID,LOW,.7),(.5-.16*k)+.45*smoothstep(.35,0.,u));c=mix(c,b,smoothstep(0.,px*2.,dx)*step(0.,p.y));}}`:''}
/* A line of trees at the end of the field. */
{float x=p.x*13.,t=0.;for(int j=-1;j<2;j++){float i=floor(x)+float(j),a=h(vec2(i,8.));float u=(x-i-.5-(a-.5)*.6)/(.7+.5*a);t=max(t,(.018+.05*a*a)*sqrt(max(1.-u*u,0.)));}
t+=.012*(fb(p*60.)-.5);float dy=t-p.y;float v=dabs(p*vec2(150.,190.));vec3 b=mix(LEAFD,LEAFL,v*.55*smoothstep(.06,.0,dy));b=mix(b,mix(MID,LOW,.6),.34+.3*smoothstep(.01,.06,dy));c=mix(c,b,smoothstep(-px,px,dy));}
${gate?`{vec2 g=(p-vec2(-.42,-.03))/.22;float a=abs(g.x);float t=min(max(abs(a-.3-.035*(.8-g.y))-.028,g.y-.86),max(abs(g.y-.66)-.026,a-.42));t=min(t,max(abs(g.y-.9-.16*a*a)-.045,a-.56));t=min(t,max(abs(g.y-.78)-.09,a-.03));t=max(t,-g.y);
vec3 b=mix(NEAR*.7,LEAFL,.16+.5*smoothstep(.02,-.03,a*sign(-g.x)-.1)*.4);c=mix(c,mix(b,LOW,.12),smoothstep(px*4.,-px*4.,t));}`:''}
${trees?`for(int i=0;i<3;i++){float k=float(i);vec3 t=i==0?vec3(-.86,.17,.2):i==1?vec3(.56,.2,.26):vec3(-1.22,.25,.32);vec2 e=p-t.xy;float y0=-.07-.03*k;
float bend=.02*sin(e.y*14.+k);float tr=max(abs(e.x-bend)-.012*(1.+k*.3)-.02*smoothstep(-.1,-.27,e.y),max(e.y,y0-p.y));c=mix(c,NEAR*.6,smoothstep(px,-px,tr));
vec2 u=crown(p,t.xy,t.z,k+1.);float v=mix(dabs(e*vec2(170.,215.)/(1.+.3*k)),fb(e*40.),.35);vec3 b=mix(LEAFD,LEAFL,clamp(u.y*u.y*1.15+(v-.5)*.6,0.,1.));b=mix(b,SUNC,.35*smoothstep(.8,1.1,u.y+(v-.5)*.5));c=mix(c,mix(b,LOW,.1),u.x);}`:''}
if(p.y<0.){float d=-p.y,g=fb(vec2(p.x/(d+.03)*1.2,1./(d+.03)));vec3 b=mix(GRASSD,GRASSL,.35+.65*g);b=mix(b,LOW,.5*exp(-d*9.)+.25*exp(-sq((p.x-SUN.x)*3.)));c=mix(c,b,smoothstep(0.,px*2.,d));}
gl_FragColor=vec4(c+(h(gl_FragCoord.xy)-.5)*.012,1.);}`;

/* Drawn for every frame, over the painting and with the symbol in it: grass, flowers, mist and leaves in the wind. */
const wind=({lilies,forest,water,flies})=>`
vec4 row(vec2 p,float k,float px){float b=.05*pow(1.45,k),H=b*${water?.3:.62},u=(p.y+b)/H;if(u>1.75||u<-1.2${water?'&&k<7.5':''})return vec4(0);
if(u<.1)return vec4(mix(mix(LOW,MID,.3),GRASSD*mix(1.,.7,smoothstep(.55,1.,k*.1)),1.-.62*exp(-b*5.)),1.);
float X=p.x/b,near=k/10.;float gu=no(vec2(X*.32-T*.55,k*1.7+T*.1));gu=gu*gu*1.5;float v=max(u,0.);
float B=H*(.10+.27*gu+.05*sin(T*2.3+X*2.+k)),x=p.x-B*v*v/(1.+.3*v*v);float w=b*.056/(1.+b*1.5),a=0.,sh=0.;
float sun=exp(-abs(p.x-SUN.x)*1.7);
for(int j=-1;j<2;j++){float i=floor(x/w)+float(j),e=h(vec2(i,k)),l=.62+.62*e,s=v/l;if(s>1.)continue;float o=(i+.5+(h(vec2(i,k+40.))-.5)*.9)*w+w*2.2*(e-.5)*s*s;float d=abs(x-o)-w*.62*(1.-s*s);float m=smoothstep(px,-px,d)*smoothstep(1.,.96,s);if(m>a){a=m;sh=s*(.75+.5*h(vec2(i,k+9.)));}}
if(u<.3){a=1.;sh=max(sh,.06);}
vec3 c=mix(GRASSD,GRASSL,clamp(sh*(.35+.75*gu+.35*sun),0.,1.));c=mix(c,SUNC,.3*sun*sh*sh*gu);
float W=w*${lilies?3.4:4.6};if(v>.3)for(int j=-1;j<2;j++){float i=floor(x/W)+float(j),e=h(vec2(i,k+70.));if(e<${flies?.6:lilies?.25:.42})continue;float l=1.02+.55*h(vec2(i,k+80.)),s=v/l,o=(i+.5+(e-.7)*1.3)*W+w*1.5*(e-.7)*s*s;
${lilies?`vec2 f=vec2(p.x-B*l*l/(1.+.3*l*l)-(i+.5+(e-.7)*1.3)*W-w*1.5*(e-.7),(v-l)*H)/(w*2.3);f.y*=1.35;float r=length(f),t=atan(f.y,f.x)+r*.9*(e-.7)*4.;float pe=abs(fract(t*1.432+e*7.)-.5)*2.,th=abs(fract(t*2.228+e*3.)-.5)*2.;float d=min(r-.2-.8*pe*pe*pe,r-1.25*smoothstep(.93,1.,th));d=max(d,-f.y-.55);float m=smoothstep(px/w*.6,-px/w*.6,d);float st=smoothstep(px,-px,abs(x-o)-w*.1)*step(s,1.)*step(.3,s);
if(st>a){c=mix(GRASSD,GRASSL,.5);a=st;}if(m>0.){c=mix(c,mix(BLOOM*(${flies?'1.25-.3':'.68+.45'}*r),SUNC,.45*sun*r*r),m);a=max(a,m);}`
:`if(s>1.)continue;float z=(s-.62)/.38,wd=z>0.?w*1.05*sqrt(z)*(1.-z*z)*(.8+.4*no(vec2(z*14.,i))):0.;float d=abs(x-o)-max(wd,w*.1);float m=smoothstep(px,-px,d)*step(.3,s);
if(m>0.){float fe=no(vec2((x-o)/w*5.+z*3.,z*9.+i));vec3 g=z>0.?mix(mix(GRASSL,BLOOM,.45),BLOOM,clamp(fe*.7+.5*gu+.3*sun,0.,1.)):mix(GRASSD,GRASSL,.6);c=mix(c,g,m);a=max(a,m);}`}}
c=mix(c,GRASSD*.7,smoothstep(.55,1.,near)*(1.-.6*v));c=mix(mix(LOW,MID,.3),c,1.-.62*exp(-b*5.));return vec4(c,a);}
vec2 at(vec2 p){return (p*unit()+R*C)/R;}
/* The painting and the symbol, upside down in the water. */
vec3 sea(vec2 p){float d=-p.y,z=1./(d+.02);vec2 q=vec2(p.x*z*.55,z*1.3);vec2 w=vec2(no(q*vec2(1.6,2.2)+vec2(T*.25,T*.5))-.5,no(q*vec2(2.3,3.1)+vec2(-T*.3,T*.6)+9.)-.5)*(.012+.11*d);
vec3 c=texture2D(A,at(vec2(p.x+w.x*.35,d*.92+w.y*.8+.004))).rgb;float y0=Z>.9?-.4:-.476;vec4 s=texture2D(B,at(vec2(p.x+w.x*.45,2.*y0-p.y+w.y*.5)));c=mix(c,s.rgb*.75+.08*c,s.a*.8*step(p.y,.0));
c=mix(c,mix(TOP,MID,.35),.18+.4*smoothstep(.0,.6,d));float gl=no(vec2(p.x*z*2.6,z*7.+T*1.1))*no(vec2(p.x*z*4.1-T*.4,z*11.));return c+SUNC*smoothstep(.42,.62,gl)*.55*exp(-sq((p.x-SUN.x)/(.1+.45*d)));}
void main(){vec2 uv=gl_FragCoord.xy/R;float px=1./unit();vec2 p=(gl_FragCoord.xy-R*C)*px;vec3 c=vec3(0);float a=0.;bool done=false;
for(int i=10;i>=0;i--){float k=float(i);${forest?'':'if(!done&&k<5.6){done=true;vec4 s=texture2D(B,uv);c+=(1.-a)*s.rgb;a+=(1.-a)*s.a;}'}
if(a>.985)break;if(p.y>.06${water?'||k<5.5||k>8.5':''})continue;vec4 g=row(p,k,px*.7);c+=(1.-a)*g.a*g.rgb;a+=(1.-a)*g.a;}
${forest?`if(a<.985&&p.y<.1)for(int i=0;i<3;i++){float k=float(i),y0=-.075+.022*k,w=.03-.005*k;for(int j=-1;j<2;j++){float n=floor(p.x/w+k*.37)+float(j),e=h(vec2(n,k+90.)),H=(.055+.075*e)*(1.-.17*k),u=(p.y-y0)/H;float x=p.x-(n+.5-k*.37+(e-.5)*.7)*w-.002*sin(T*1.7+n)*max(u,0.);
float d=max(abs(x)-w*.62*(1.-max(u,0.))*(.55+.6*fract(-u*6.+e)),(u-1.)*H);if(u<.12)d=-1.;if(p.y<y0-.02)d=1.;float m=smoothstep(px,-px,d);vec3 b=mix(NEAR*.75,LEAFD,.25+.3*smoothstep(0.,w*.5,-x*sign(p.x-SUN.x)));b=mix(b,mix(LOW,MID,.45),.12+.17*k+.25*smoothstep(.5,-.1,u));c+=(1.-a)*m*b;a+=(1.-a)*m;}}
if(a<.985){vec4 s=texture2D(B,uv);c+=(1.-a)*s.rgb;a+=(1.-a)*s.a;}`:''}
if(a<.985)c+=(1.-a)*${water?'(p.y<0.?sea(p):texture2D(A,uv).rgb)':'texture2D(A,uv).rgb'};
float mi=exp(-sq((p.y-.015)/.05))*(.25+.6*no(vec2(p.x*2.2-T*.09,p.y*9.+T*.03)));c=mix(c,mix(LOW,SUNC,.25),mi*.55*(1.-.75*texture2D(B,uv).a));
${flies?`for(int i=0;i<3;i++){float k=float(i),s=3.4+2.2*k;vec2 q=p*s+vec2(T*.06*(k-1.),-T*.05),g=floor(q);float e=h(g+k*31.);if(e>.62||p.y>.3)continue;vec2 f=q-g-.5-vec2(sin(T*(.5+e)+e*40.),cos(T*(.4+e)+e*70.))*.24;float l=length(f)/s,on=pow(.5+.5*sin(T*(1.1+e*2.)+e*90.),2.)*smoothstep(.3,.05,p.y);c+=mix(BLOOM,vec3(1.,.93,.5),.75)*on*(smoothstep(.0055,.001,l)+.5*exp(-l*70.));}
`:`for(int i=0;i<4;i++){float k=float(i),s=3.2+2.1*k;vec2 q=p*s+vec2(-T*(.55+.13*k)+sin(p.y*2.+T*.4+k)*.25,T*(.22+.05*k)+sin(p.x*2.5-T*.7+k*2.)*.18);vec2 g=floor(q),f=q-g-.5;float e=h(g+k*37.);if(e>(Z>.9?.3:.42))continue;
f-=(vec2(h(g+3.),h(g+5.))-.5)*.6;f*=rot(e*40.+T*(1.+e*3.));f.y/=.32+.6*abs(sin(T*(1.2+e*4.)+e*50.));float r=.075+.05*h(g+11.);f.y*=1.7;f.x+=f.y*f.y*4.;
float d=length(f)-r,bl=px*s*1.5+(i==0?.03:0.);c=mix(c,mix(LEAFD,LEAFL,.45+.55*h(g+17.)),smoothstep(bl,-bl,d)*(i==0?.75:.95));}`}
vec3 dk=mix(TOP,vec3(0),.45);if(Z>.9)c=mix(c,dk,.86*smoothstep(.60,.24,uv.x));else c=mix(c,dk,smoothstep(.64,.42,uv.y)*.8);
gl_FragColor=vec4(c,1.);}`;

const hex=a=>`vec3(${[0,2,4].map(i=>(parseInt(a.slice(i,i+2),16)/255).toFixed(3))})`;

const scene=()=>{
  const cv=document.getElementById('k-stone'),name=symbols[cv.dataset.symbol]?cv.dataset.symbol:'stone';
  cv.setAttribute('aria-label',says[name]);
  const gl=cv.getContext('webgl',{antialias:false,powerPreference:'high-performance'});if(!gl)return;
  const theme=colors[document.documentElement.dataset.palette]?document.documentElement.dataset.palette:'blood',land=lands[name];
  const [tone,glow,halo]=colors[theme],vec=a=>`vec3(${a.map(x=>x.toFixed(3))})`,rest=tone.map(x=>(1-x)/2);
  const paints='TOP MID LOW SUNC FAR NEAR GRASSD GRASSL BLOOM LEAFD LEAFL'.split(' ').map((n,i)=>`const vec3 ${n}=${hex(views[theme][i])};`).join('')+`const float STARS=${+/cobalt|obsidian|orchid/.test(theme)}.;`;
  /* What red, green and blue turn into. */
  const turn=tone===colors.blood[0]?'c':`c.r*${vec(tone)}+(c.g+c.b)*${vec(rest)}`;
  const fs=`precision highp float;uniform vec2 R,C,M;uniform float T,O,Z,N;
const vec3 G=${vec(glow)},HALO=${vec(halo)};${paints}
vec3 tint(vec3 c){return ${turn};}
float h1(vec3 p){p=fract(p*vec3(.1031,.1130,.1370)+.071);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float sq(float x){return x*x;}
float map(vec3 p);
vec3 nor(vec3 p){vec2 e=vec2(.002,-.002);return normalize(e.xyy*map(p+e.xyy)+e.yyx*map(p+e.yyx)+e.yxy*map(p+e.yxy)+e.xxx*map(p+e.xxx));}
float bar(vec2 p,vec2 b){vec2 d=abs(p)-b;return max(d.x,d.y);}
float one(vec2 f,vec3 k,vec3 s){s+=N;float a=h1(k+s*7.),b=h1(k+vec3(0,0,4)+s*5.),w=.07,d=9.;
if(a<.3)d=abs(bar(f,vec2(.31)))-w;else if(a<.55){d=min(bar(f-vec2(0,.31),vec2(.38,w)),bar(f-vec2(-.31,0),vec2(w,.38)));}else if(a<.75){d=min(bar(f,vec2(.38,w)),bar(f,vec2(w,.38)));}else if(a<.9)d=min(bar(f-vec2(0,.3),vec2(.38,w)),bar(f+vec2(0,.3),vec2(.38,w)));
if(b>.55)d=min(d,bar(f,vec2(.13)));if(b<.25)d=min(d,bar(f-vec2(.31,0),vec2(w,.38)));return d/3.36;}
float carve(vec2 u,vec3 s){vec2 g=u*3.,c=clamp(floor(g+.5),-1.,1.);return one((g-c)*1.12,vec3(c,1.),s);}
float facet(vec3 p,float m,vec3 s){vec3 a=abs(p);vec2 u;if(a.x>a.y&&a.x>a.z){u=p.zy/a.x;s+=vec3(sign(p.x)*3.,0,0);}else if(a.y>a.z){u=p.xz/a.y;s+=vec3(0,sign(p.y)*3.,0);}else{u=p.xy/a.z;s+=vec3(0,0,sign(p.z)*3.);}
u=m>1.?atan(u)*1.27324*1.5:u*.47;vec2 c=floor(u+.5);if(m>1.)c=clamp(c,-1.,1.);return one((u-c)*1.12,vec3(c,1.),s)*(m>1.?.6:.4);}
vec3 sky(vec3 d){vec3 s=normalize(vec3(.12,.17,1.));float k=dot(d,s),r=acos(clamp(k,-1.,1.));
vec3 c=mix(vec3(.93,.10,.10),vec3(.20,.008,.04),smoothstep(-.02,.62,d.y));c=mix(c,vec3(1.,.33,.22),exp(-r*3.6)*.9);
c=mix(c,vec3(1.,.80,.70),smoothstep(.335,.330,r)*(.72+.28*smoothstep(-.1,.45,d.y)));
float x=d.x/d.z;float m=.035+.055*sin(x*3.1+1.)+.03*sin(x*7.3)+.012*sin(x*19.);c=mix(c,vec3(.62,.03,.075),smoothstep(.003,-.003,d.y-m*.8));
float m2=.012+.05*sin(x*2.3+4.)+.018*sin(x*11.);return tint(mix(c,vec3(.36,.012,.045),smoothstep(.003,-.003,d.y-m2*.8)));}
float sweep(float y){return exp(-sq((y-mod(T*.55,6.)+2.4)*3.2));}
vec3 rock(vec3 p,vec3 d,vec3 n,float gr){float fr=pow(1.-clamp(dot(n,-d),0.,1.),3.);
vec3 c=vec3(.085,.012,.022)*(.75+.35*gr);c+=vec3(.42,.035,.05)*max(dot(n,normalize(vec3(-.55,.55,-.6))),0.);c+=vec3(.9,.16,.12)*max(dot(n,normalize(vec3(.3,.25,1.))),0.)*.7;
c=tint(c);c+=sky(reflect(d,n))*fr*.65;return c*(.7+.3*smoothstep(-1.6,1.4,p.y));}
vec3 etch(vec3 c,float g,float t,float glow){float w=.0016*t+.002,on=smoothstep(w,-w,g);c=mix(c,G*glow,on);return c+HALO*exp(-max(g,0.)*24.)*.22*glow*(1.-on);}
${symbols[name]}${symbols[name].includes('void pre()')?'':' void pre(){}'}
float hit(vec3 o,vec3 d,int n){float b=dot(o,d),c=dot(o,o)-reach(),q=b*b-c;if(q<0.)return -1.;q=sqrt(q);float t=max(-b-q,0.),e=-b+q;if(e<0.)return -1.;
for(int i=0;i<96;i++){if(i>=n)break;float s=map(o+d*t);if(s<.0015*t+.0005)return t;t+=s*.85;if(t>e)break;}return -1.;}
void main(){pre();vec2 v=(gl_FragCoord.xy-R*C)/(Z>.9?min(R.y,R.x*.55):min(R.y*.62,R.x*Z));vec3 o=vec3(0,.35,Z>.9?-7.6:-6.4),d=normalize(vec3(v*1.02,1.35));
o.y+=.0;vec3 col;vec3 of=at();
float t=hit(o-of,d,96);
if(t>0.)col=skin(o-of+d*t,d,t);gl_FragColor=t>0.?vec4(pow(max(col,0.),vec3(.9)),1.):vec4(0);}`;
  const make=(source,names)=>{const pr=gl.createProgram();for(const [t,s] of [[gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0,1);}'],[gl.FRAGMENT_SHADER,source]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));gl.attachShader(pr,o)}
    gl.bindAttribLocation(pr,0,'p');gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return;const u={};for(const n of names)u[n]=gl.getUniformLocation(pr,n);return{pr,u}};
  const symbol=make(fs,'RCMTOZN'),paint1=make(ground+paints+painting(land),'RCZ'),air=make(ground+paints+wind(land),'RCMTZAB');
  if(!symbol||!paint1||!air){cv.style.display='none';return}
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  /* A picture to draw into, which a later shader reads. */
  const sheet=()=>{const t=gl.createTexture(),f=gl.createFramebuffer();return{f,t,size(w,h){this.w=w;this.h=h;gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);for(const [k,v] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0)}}};
  const back=sheet(),front=sheet();
  const use=({pr,u},to,w,h)=>{const thin=cv.clientWidth<=940;gl.useProgram(pr);gl.bindFramebuffer(gl.FRAMEBUFFER,to);gl.viewport(0,0,w,h);gl.uniform2f(u.R,w,h);thin?gl.uniform2f(u.C,.5,.66):gl.uniform2f(u.C,.74,.46);gl.uniform1f(u.Z,thin?.86:1);return u};
  let q=1,seen=true,raf=0,last=0,slow=0,mx=0,my=0,tx=0,ty=0,T=5.2;
  /* The landscape gets every pixel of the screen, up to 2.6 million. The symbol costs far more, so it gets fewer. */
  let later=0;
  const size=still=>{const w=cv.clientWidth,h=cv.clientHeight;if(!w)return;const fit=(most,dots)=>Math.min(devicePixelRatio||1,most,Math.sqrt(dots/(w*h))),px=s=>[Math.max(1,w*s|0),Math.max(1,h*s|0)],few=fit(1.75,name==='stone'?1.5e6:1.1e6)*q;
    const all=fit(2,2.6e6),[a,b]=px(all);if(back.w!==a||back.h!==b){clearTimeout(later);
      /* While someone drags the window, the old painting is stretched. */
      if(back.w&&!still)later=setTimeout(()=>size(true),200);else{back.size(a,b);use(paint1,back.f,a,b);gl.drawArrays(gl.TRIANGLES,0,3)}}
    front.size(...px(few));[cv.width,cv.height]=px(all*Math.max(q,.5));paint()};
  const ease=x=>x*x*(3-2*x);
  const paint=()=>{const thin=cv.clientWidth<=940,k=T%11;const o=k<4.5?ease(k/4.5):k<6.2?1:k<7.3?1-ease((k-6.2)/1.1):0;
    const u=use(symbol,front.f,front.w,front.h);
    gl.uniform1f(u.N,+cv.dataset.seed);gl.uniform2f(u.M,mx,my);gl.uniform1f(u.T,T);gl.uniform1f(u.O,o*(thin?.42:.55));gl.drawArrays(gl.TRIANGLES,0,3);
    const v=use(air,null,cv.width,cv.height);gl.uniform1f(v.T,T);gl.uniform1i(v.A,0);gl.uniform1i(v.B,1);[back,front].forEach((s,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,s.t)});gl.activeTexture(gl.TEXTURE2);gl.drawArrays(gl.TRIANGLES,0,3)};
  const run=t=>{raf=0;if(!seen||document.hidden||calm.matches){last=0;return}
    if(last){const d=t-last;T+=Math.min(d,60)/1000;slow=d>26?slow+1:Math.max(0,slow-1);if(slow>24&&q>.45){q*=.8;slow=0;size()}}
    last=t;mx+=(tx-mx)*.05;my+=(ty-my)*.05;paint();raf=requestAnimationFrame(run)};
  const go=()=>{if(!raf)raf=requestAnimationFrame(run)};
  const ro=new ResizeObserver(()=>{size();go()});ro.observe(cv);
  const io=new IntersectionObserver(e=>{seen=e[0].isIntersecting;go()});io.observe(cv);
  document.addEventListener('visibilitychange',go);calm.addEventListener('change',go);
  cv.parentElement.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1});
  cv.addEventListener('webglcontextlost',()=>cv.style.display='none')};
scene();
}
