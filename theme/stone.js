/*! Kozuki, MIT License: see license.txt in this folder. */
/* The picture of the home page: the symbol of a project in a landscape. It comes apart and locks back together. */
{
const calm = matchMedia('(prefers-reduced-motion:reduce)');

/* The theme of the site comes before this file, as `look`. Its shader says where the symbol floats (at), how big it gets
   (reach, squared), its shape (map) and its surface (skin). One that has work to do once for every pixel does it in pre.
   T is the time, and O goes from 0 (whole) to about .5 (apart). The ground is at y = -1.95. */
/* h, and h1 further down: Hash without Sine, copyright (c) 2014 David Hoskins, MIT License. */
const ground=`precision highp float;uniform vec2 R,C,M;uniform float T,Z;uniform sampler2D A,B;
float sq(float x){return x*x;}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float no(vec2 p){vec2 i=floor(p),f=p-i;f*=f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float unit(){return Z>.9?min(R.y,R.x*.55):min(R.y*.62,R.x*Z);}
const vec2 SUN=vec2(.17,.25);`;

/* Painted once for every size of the window, so it may take its time. */
const painting=({gate,trees,towers},scenery)=>`
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<6;i++){s+=a*no(p);p=p*mat2(1.6,1.2,-1.2,1.6)+7.3;a*=.5;}return s;}
float ridge(float x,float k){float s=0.,a=.5;x=x*(1.3+k*.35)+k*17.3;for(int i=0;i<7;i++){s+=a*(1.-abs(2.*no(vec2(x,k*3.+.5))-1.));x=x*2.03+3.1;a*=.47;}return s;}
/* Dabs of a brush: how bright the nearest one is. */
float dabs(vec2 p){vec2 i=floor(p),f=p-i;float d=9.,v=0.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=vec2(x,y),o=g+vec2(h(i+g),h(i+g+31.))-f;o*=rot(h(i+g+9.)*3.);o.x*=.6;float l=dot(o,o);if(l<d){d=l;v=h(i+g+57.);}}return v;}
/* The crown of a tree at c. x is how much of it covers the pixel, y how much light it gets. */
vec2 crown(vec2 p,vec2 c,float s,float k){vec2 q=(p-c)/s;float d=9.,l=0.;for(int i=0;i<9;i++){float n=float(i)+k*13.;vec2 o=vec2(h(vec2(n,1.))-.5,h(vec2(n,2.))-.5)*vec2(1.5,.75);o.y-=o.x*o.x*.35;float r=.26+.17*h(vec2(n,3.));vec2 e=q-o;e.y*=1.35;float m=length(e)-r;if(m<d){d=m;l=dot(e/r,normalize(SUN-c+vec2(0,.35)))*.5+.5;}}
d+=(fb(q*7.+k)-.5)*.34+(dabs(q*44.)-.5)*.1;return vec2(smoothstep(.012,-.012,d),l);}
${scenery}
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
${scenery?'c=scenery(p,c,px);':''}
if(p.y<0.){float d=-p.y,g=fb(vec2(p.x/(d+.03)*1.2,1./(d+.03)));vec3 b=mix(GRASSD,GRASSL,.35+.65*g);b=mix(b,LOW,.5*exp(-d*9.)+.25*exp(-sq((p.x-SUN.x)*3.)));c=mix(c,b,smoothstep(0.,px*2.,d));}
gl_FragColor=vec4(c+(h(gl_FragCoord.xy)-.5)*.012,1.);}`;

/* Drawn for every frame, over the painting and with the symbol in it: grass, flowers, mist and leaves in the wind. */
const wind=({lilies,forest,water,fireflies})=>`
vec4 row(vec2 p,float k,float px){float b=.05*pow(1.45,k),H=b*${water?.3:.62},u=(p.y+b)/H;if(u>1.75||u<-1.2${water?'&&k<7.5':''})return vec4(0);
if(u<.1)return vec4(mix(mix(LOW,MID,.3),GRASSD*mix(1.,.7,smoothstep(.55,1.,k*.1)),1.-.62*exp(-b*5.)),1.);
float X=p.x/b,near=k/10.;float gu=no(vec2(X*.32-T*.55,k*1.7+T*.1));gu=gu*gu*1.5;float v=max(u,0.);
float B=H*(.10+.27*gu+.05*sin(T*2.3+X*2.+k)),x=p.x-B*v*v/(1.+.3*v*v);float w=b*.056/(1.+b*1.5),a=0.,sh=0.;
float sun=exp(-abs(p.x-SUN.x)*1.7);
for(int j=-1;j<2;j++){float i=floor(x/w)+float(j),e=h(vec2(i,k)),l=.62+.62*e,s=v/l;if(s>1.)continue;float o=(i+.5+(h(vec2(i,k+40.))-.5)*.9)*w+w*2.2*(e-.5)*s*s;float d=abs(x-o)-w*.62*(1.-s*s);float m=smoothstep(px,-px,d)*smoothstep(1.,.96,s);if(m>a){a=m;sh=s*(.75+.5*h(vec2(i,k+9.)));}}
if(u<.3){a=1.;sh=max(sh,.06);}
vec3 c=mix(GRASSD,GRASSL,clamp(sh*(.35+.75*gu+.35*sun),0.,1.));c=mix(c,SUNC,.3*sun*sh*sh*gu);
float W=w*${lilies?3.4:4.6};if(v>.3)for(int j=-1;j<2;j++){float i=floor(x/W)+float(j),e=h(vec2(i,k+70.));if(e<${fireflies?.6:lilies?.25:.42})continue;float l=1.02+.55*h(vec2(i,k+80.)),s=v/l,o=(i+.5+(e-.7)*1.3)*W+w*1.5*(e-.7)*s*s;
${lilies?`vec2 f=vec2(p.x-B*l*l/(1.+.3*l*l)-(i+.5+(e-.7)*1.3)*W-w*1.5*(e-.7),(v-l)*H)/(w*2.3);f.y*=1.35;float r=length(f),t=atan(f.y,f.x)+r*.9*(e-.7)*4.;float pe=abs(fract(t*1.432+e*7.)-.5)*2.,th=abs(fract(t*2.228+e*3.)-.5)*2.;float d=min(r-.2-.8*pe*pe*pe,r-1.25*smoothstep(.93,1.,th));d=max(d,-f.y-.55);float m=smoothstep(px/w*.6,-px/w*.6,d);float st=smoothstep(px,-px,abs(x-o)-w*.1)*step(s,1.)*step(.3,s);
if(st>a){c=mix(GRASSD,GRASSL,.5);a=st;}if(m>0.){c=mix(c,mix(BLOOM*(${fireflies?'1.25-.3':'.68+.45'}*r),SUNC,.45*sun*r*r),m);a=max(a,m);}`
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
${fireflies?`for(int i=0;i<3;i++){float k=float(i),s=3.4+2.2*k;vec2 q=p*s+vec2(T*.06*(k-1.),-T*.05),g=floor(q);float e=h(g+k*31.);if(e>.62||p.y>.3)continue;vec2 f=q-g-.5-vec2(sin(T*(.5+e)+e*40.),cos(T*(.4+e)+e*70.))*.24;float l=length(f)/s,on=pow(.5+.5*sin(T*(1.1+e*2.)+e*90.),2.)*smoothstep(.3,.05,p.y);c+=mix(BLOOM,vec3(1.,.93,.5),.75)*on*(smoothstep(.0055,.001,l)+.5*exp(-l*70.));}
`:`for(int i=0;i<4;i++){float k=float(i),s=3.2+2.1*k;vec2 q=p*s+vec2(-T*(.55+.13*k)+sin(p.y*2.+T*.4+k)*.25,T*(.22+.05*k)+sin(p.x*2.5-T*.7+k*2.)*.18);vec2 g=floor(q),f=q-g-.5;float e=h(g+k*37.);if(e>(Z>.9?.3:.42))continue;
f-=(vec2(h(g+3.),h(g+5.))-.5)*.6;f*=rot(e*40.+T*(1.+e*3.));f.y/=.32+.6*abs(sin(T*(1.2+e*4.)+e*50.));float r=.075+.05*h(g+11.);f.y*=1.7;f.x+=f.y*f.y*4.;
float d=length(f)-r,bl=px*s*1.5+(i==0?.03:0.);c=mix(c,mix(LEAFD,LEAFL,.45+.55*h(g+17.)),smoothstep(bl,-bl,d)*(i==0?.75:.95));}`}
vec3 dk=mix(TOP,vec3(0),.45);if(Z>.9)c=mix(c,dk,.86*smoothstep(.60,.24,uv.x));else c=mix(c,dk,smoothstep(.64,.42,uv.y)*.8);
gl_FragColor=vec4(c,1.);}`;

const vec=a=>`vec3(${a.map(x=>x.toFixed(3))})`,parts=a=>[1,3,5].map(i=>parseInt(a.slice(i,i+2),16)/255),hex=a=>vec(parts(a));

const scene=()=>{
  const cv=document.getElementById('k-stone'),{shader,light,paint:view,stars,sharp,scenery}=look,land=Object.fromEntries(look.land.map(x=>[x.toLowerCase(),1]));
  const gl=cv.getContext('webgl',{antialias:false,powerPreference:'high-performance'});if(!gl)return;
  const tone=parts(light.rock),rest=tone.map(x=>(1-x)/2);
  const paints=Object.entries({TOP:'sky_top',MID:'sky',LOW:'horizon',SUNC:'sun',FAR:'far',NEAR:'near',GRASSD:'grass_dark',GRASSL:'grass_light',BLOOM:'bloom',LEAFD:'leaf_dark',LEAFL:'leaf_light'}).map(([n,k])=>`const vec3 ${n}=${hex(view[k])};`).join('')+`const float STARS=${+stars}.;`;
  /* What red, green and blue turn into. */
  const turn=light.rock==='#ff0000'?'c':`c.r*${vec(tone)}+(c.g+c.b)*${vec(rest)}`;
  const fs=`precision highp float;uniform vec2 R,C,M;uniform float T,O,Z,N;
const vec3 G=${hex(light.sign)},HALO=${hex(light.halo)};${paints}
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
${shader}${shader.includes('void pre()')?'':' void pre(){}'}
float hit(vec3 o,vec3 d,int n){float b=dot(o,d),c=dot(o,o)-reach(),q=b*b-c;if(q<0.)return -1.;q=sqrt(q);float t=max(-b-q,0.),e=-b+q;if(e<0.)return -1.;
for(int i=0;i<96;i++){if(i>=n)break;float s=map(o+d*t);if(s<.0015*t+.0005)return t;t+=s*.85;if(t>e)break;}return -1.;}
void main(){pre();vec2 v=(gl_FragCoord.xy-R*C)/(Z>.9?min(R.y,R.x*.55):min(R.y*.62,R.x*Z));vec3 o=vec3(0,.35,Z>.9?-7.6:-6.4),d=normalize(vec3(v*1.02,1.35));
o.y+=.0;vec3 col;vec3 of=at();
float t=hit(o-of,d,96);
if(t>0.)col=skin(o-of+d*t,d,t);gl_FragColor=t>0.?vec4(pow(max(col,0.),vec3(.9)),1.):vec4(0);}`;
  /* Someone who writes a theme sees what is wrong with its GLSL, on their own computer. */
  const wrong=(text,source)=>{console.error(text);if(!/^(localhost|127\.)/.test(location.hostname))return;
    const at=/ERROR: \d+:(\d+)/.exec(text),line=at?source.split('\n')[at[1]-1]:'',box=document.createElement('pre');box.className='wrong';box.textContent=`The GLSL of the theme has a mistake:\n${text.trim()}\n${line}`;cv.after(box)};
  const make=(source,names)=>{const pr=gl.createProgram();for(const [t,s] of [[gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0,1);}'],[gl.FRAGMENT_SHADER,source]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))wrong(gl.getShaderInfoLog(o),s);gl.attachShader(pr,o)}
    gl.bindAttribLocation(pr,0,'p');gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return;const u={};for(const n of names)u[n]=gl.getUniformLocation(pr,n);return{pr,u}};
  const symbol=make(fs,'RCMTOZN'),paint1=make(ground+paints+painting(land,scenery),'RCZ'),air=make(ground+paints+wind(land),'RCMTZAB');
  if(!symbol||!paint1||!air){cv.style.display='none';return}
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  /* A picture to draw into, which a later shader reads. */
  const sheet=()=>{const t=gl.createTexture(),f=gl.createFramebuffer();return{f,t,size(w,h){this.w=w;this.h=h;gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);for(const [k,v] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0)}}};
  const back=sheet(),front=sheet();
  const use=({pr,u},to,w,h)=>{const thin=cv.clientWidth<=940;gl.useProgram(pr);gl.bindFramebuffer(gl.FRAMEBUFFER,to);gl.viewport(0,0,w,h);gl.uniform2f(u.R,w,h);thin?gl.uniform2f(u.C,.5,.66):gl.uniform2f(u.C,.74,.46);gl.uniform1f(u.Z,thin?.86:1);return u};
  let q=1,seen=true,raf=0,last=0,slow=0,mx=0,my=0,tx=0,ty=0,T=5.2;
  /* The landscape gets every pixel of the screen, up to 2.6 million. The symbol costs far more, so it gets fewer. */
  let later=0;
  const size=still=>{const w=cv.clientWidth,h=cv.clientHeight;if(!w)return;const fit=(most,dots)=>Math.min(devicePixelRatio||1,most,Math.sqrt(dots/(w*h))),px=s=>[Math.max(1,w*s|0),Math.max(1,h*s|0)],few=fit(1.75,sharp?1.5e6:1.1e6)*q;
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
