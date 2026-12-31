/* The picture of the home page: a carved stone that splits into shards and locks back together. */
{
const calm = matchMedia('(prefers-reduced-motion:reduce)');
const scene=()=>{
  const cv=document.getElementById('k-stone'),gl=cv.getContext('webgl',{antialias:false,powerPreference:'high-performance'});if(!gl)return;
  const fs=`precision highp float;uniform vec2 R,C,M;uniform float T,O,Z,N;
float h1(vec3 p){p=fract(p*vec3(.1031,.1130,.1370)+.071);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
const float H=.46;
float S(){return H*2.+.035+O*.5;}
vec3 turn(vec3 p){p.xz*=rot(.62+T*.09+M.x*.35);p.yz*=rot(.0+M.y*.12);return p;}
float lay(float y){return clamp(floor(y/S()+.5),-1.,1.);}
vec3 loc(vec3 p,out vec3 id){float L=lay(p.y);p.xz*=rot(L*O*.75);id=clamp(floor(p/S()+.5),-1.,1.);return p-id*S();}
float map(vec3 p){vec3 id,q;q=loc(turn(p),id);q=abs(q)-H+.03;float s=length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-.03;float y=turn(p).y,e=S()*.5-abs(y-id.y*S());return O>.001&&abs(y)<S()*1.5?min(s,max(e,0.)+.02+O*.14):s;}
vec3 nor(vec3 p){vec2 e=vec2(.002,-.002);return normalize(e.xyy*map(p+e.xyy)+e.yyx*map(p+e.yyx)+e.yxy*map(p+e.yxy)+e.xxx*map(p+e.xxx));}
float bar(vec2 p,vec2 b){vec2 d=abs(p)-b;return max(d.x,d.y);}
float carve(vec2 u,vec3 s){s+=N;vec2 g=u*3.;vec2 c=clamp(floor(g+.5),-1.,1.);vec2 f=(g-c)*1.12;float a=h1(vec3(c,1.)+s*7.),b=h1(vec3(c,5.)+s*5.),w=.07,d=9.;
if(a<.3)d=abs(bar(f,vec2(.31)))-w;else if(a<.55){d=min(bar(f-vec2(0,.31),vec2(.38,w)),bar(f-vec2(-.31,0),vec2(w,.38)));}else if(a<.75){d=min(bar(f,vec2(.38,w)),bar(f,vec2(w,.38)));}else if(a<.9)d=min(bar(f-vec2(0,.3),vec2(.38,w)),bar(f+vec2(0,.3),vec2(.38,w)));
if(b>.55)d=min(d,bar(f,vec2(.13)));if(b<.25)d=min(d,bar(f-vec2(.31,0),vec2(w,.38)));return d/3.36;}
vec3 sky(vec3 d){vec3 s=normalize(vec3(.12,.17,1.));float k=dot(d,s),r=acos(clamp(k,-1.,1.));
vec3 c=mix(vec3(.93,.10,.10),vec3(.20,.008,.04),smoothstep(-.02,.62,d.y));c=mix(c,vec3(1.,.33,.22),exp(-r*3.6)*.9);
c=mix(c,vec3(1.,.80,.70),smoothstep(.335,.330,r)*(.72+.28*smoothstep(-.1,.45,d.y)));
float x=d.x/d.z;float m=.035+.055*sin(x*3.1+1.)+.03*sin(x*7.3)+.012*sin(x*19.);c=mix(c,vec3(.62,.03,.075),smoothstep(.003,-.003,d.y-m*.8));
float m2=.012+.05*sin(x*2.3+4.)+.018*sin(x*11.);return mix(c,vec3(.36,.012,.045),smoothstep(.003,-.003,d.y-m2*.8));}
float hit(vec3 o,vec3 d,int n){float b=dot(o,d),c=dot(o,o)-(6.6+O*7.),q=b*b-c;if(q<0.)return -1.;q=sqrt(q);float t=max(-b-q,0.),e=-b+q;if(e<0.)return -1.;
for(int i=0;i<96;i++){if(i>=n)break;float s=map(o+d*t);if(s<.0015*t+.0005)return t;t+=s*.85;if(t>e)break;}return -1.;}
vec3 stone(vec3 p,vec3 d,float t){vec3 n=nor(p),id,q=turn(p);vec3 l=loc(q,id);vec3 a=abs(l);vec2 u;vec3 s=id;
if(a.x>a.y&&a.x>a.z){u=l.zy;s+=vec3(sign(l.x)*3.,0,0);}else if(a.y>a.z){u=l.xz;s+=vec3(0,sign(l.y)*3.,0);}else{u=l.xy;s+=vec3(0,0,sign(l.z)*3.);}
u/=H*1.12;float g=carve(u*.5*1.18,s),w=.0016*t+.002;float on=smoothstep(w,-w,g);
float fr=pow(1.-max(dot(n,-d),0.),3.);vec3 r=reflect(d,n);
float gr=h1(floor(l*70.)+id*9.);
vec3 c=vec3(.085,.012,.022)*(.75+.35*gr);c+=vec3(.42,.035,.05)*max(dot(n,normalize(vec3(-.55,.55,-.6))),0.);c+=vec3(.9,.16,.12)*max(dot(n,normalize(vec3(.3,.25,1.))),0.)*.7;
c+=sky(r)*fr*.65;c*=.7+.3*smoothstep(-1.6,1.4,p.y);
float y=mod(T*.55,6.)-2.4;float sw=exp(-pow((p.y-y)*3.2,2.));float glow=.75+1.7*sw+.5*(1.-O)*step(.5,h1(s+id));
c=mix(c,vec3(.55,.93,1.)*glow,on);c+=vec3(.2,.62,.75)*exp(-max(g,0.)*24.)*.22*glow*(1.-on);
float in1=max(a.x,max(a.y,a.z));return c;}
void main(){vec2 v=(gl_FragCoord.xy-R*C)/(Z>.9?R.y:min(R.y*.62,R.x*Z));vec3 o=vec3(0,.35,Z>.9?-7.6:-6.4),d=normalize(vec3(v*1.02,1.35));
o.y+=.0;vec3 col;float bob=sin(T*.6)*.07;vec3 of=vec3(0,.42+bob,0);
float t=hit(o-of,d,96);
if(t>0.)col=stone(o-of+d*t,d,t);
else if(d.y<-.0005){float k=(o.y+1.95)/-d.y;vec3 p=o+d*k;float fa=exp(-k*.045);
vec2 w=vec2(sin(p.x*1.7+T*.7+sin(p.z*.9))+.6*sin(p.x*3.9-T*.9+p.z*2.3),sin(p.z*3.1+T*.9+sin(p.x*1.3)*1.4)+.6*sin(p.z*7.3-T*1.3+p.x));
vec3 n=normalize(vec3(w.x*.012,1.,w.y*.035*fa+.0)),r=reflect(d,n);r.y=abs(r.y);
float t2=hit(p-of,r,40);col=t2>0.?stone(p-of+r*t2,r,t2+k)*.8:sky(r);
float f=.45+.55*pow(1.-max(-d.y,0.),4.);col=mix(vec3(.20,.008,.03),col,f);col=mix(vec3(.55,.03,.06),col,.35+.65*fa);}
else col=sky(d);
vec2 z=gl_FragCoord.xy/R;if(Z>.9)col=mix(col,vec3(.17,.008,.035),smoothstep(.62,0.,z.x)*.55);else col=mix(col,vec3(.17,.008,.035),smoothstep(.58,.2,z.y)*.88);
col=pow(col,vec3(.9));col+=(h1(vec3(gl_FragCoord.xy,1.))-.5)*.012;gl_FragColor=vec4(col,1.);}`;
  const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));gl.attachShader(pr,o)};
  const pr=gl.createProgram();sh(gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0,1);}');sh(gl.FRAGMENT_SHADER,fs);gl.linkProgram(pr);
  if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){cv.style.display='none';return}
  gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,'p');gl.vertexAttribPointer(gl.getAttribLocation(pr,'p'),2,gl.FLOAT,false,0,0);
  const U=n=>gl.getUniformLocation(pr,n),u={};for(const n of['R','C','M','T','O','Z','N'])u[n]=U(n);
  let q=1,seen=true,raf=0,last=0,slow=0,mx=0,my=0,tx=0,ty=0,T=5.2;
  const size=()=>{const w=cv.clientWidth,h=cv.clientHeight;if(!w)return;const s=Math.min(devicePixelRatio||1,1.75,Math.sqrt(1.5e6/(w*h)))*q;cv.width=Math.max(1,w*s|0);cv.height=Math.max(1,h*s|0);gl.viewport(0,0,cv.width,cv.height);paint()};
  const ease=x=>x*x*(3-2*x);
  const paint=()=>{const thin=cv.clientWidth<=940,k=T%11;const o=k<4.5?ease(k/4.5):k<6.2?1:k<7.3?1-ease((k-6.2)/1.1):0;
    gl.uniform1f(u.N,+cv.dataset.seed);gl.uniform2f(u.R,cv.width,cv.height);thin?gl.uniform2f(u.C,.5,.66):gl.uniform2f(u.C,.74,.46);gl.uniform1f(u.Z,thin?.86:1);gl.uniform2f(u.M,mx,my);gl.uniform1f(u.T,T);gl.uniform1f(u.O,o*(thin?.42:.55));gl.drawArrays(gl.TRIANGLES,0,3)};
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
