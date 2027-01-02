/* Ana sayfadaki dalgalanan kumaş: tek dörtgen üzerinde yükseklik alanı, ışık ve kıvrılan VIGOS yazısı. */
const cv=document.getElementById('kumas'),gl=cv.getContext('webgl',{antialias:false,alpha:false});
if(gl){await document.fonts.load('800 100px Archivo');
const vs='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}',fs=`precision highp float;
uniform vec2 R,M;uniform float t,K;uniform sampler2D T;
float h(vec2 p){vec2 q=p+.22*vec2(sin(p.y*1.9+t*.5),sin(p.x*1.4-t*.42));
float a=sin(q.x*2.1+q.y*1.3+t*.62)*.46;a+=sin(q.x*3.9-q.y*2.2-t*.5+sin(q.y*2.1+t*.3))*.2;
a+=pow(.5+.5*sin(q.x*2.7-q.y*4.1+t*.55),4.)*.26;a+=sin(q.x*7.-q.y*3.1+t*.8)*.045;a+=pow(.5+.5*sin(q.x*4.6+q.y*2.4-t*.4+sin(q.y*3.)),6.)*.13;
float d=length(p-M);return a+K*.3*exp(-d*d*5.)*sin(d*9.-t*3.);}
void main(){vec2 p=gl_FragCoord.xy/R.y;float e=.004;float c=h(p);vec2 g=vec2(h(p+vec2(e,0.))-c,h(p+vec2(0.,e))-c)/e;
vec2 u=gl_FragCoord.xy/R+g*vec2(R.y/R.x,1.)*.011;float ink=texture2D(T,vec2(u.x,1.-u.y)).r;
vec3 n=normalize(vec3(-g*.34,1.)),L=normalize(vec3(-.5,.62,.72));float d=max(dot(n,L),0.);
vec3 base=mix(vec3(.115,.115,.122),vec3(.93,.93,.94),ink);
float w=sin(gl_FragCoord.x*1.57+g.x*6.)*sin(gl_FragCoord.y*1.57+g.y*6.);
float s=pow(max(dot(n,normalize(vec3(-.3,.38,1.))),0.),26.);
vec3 col=base*(.44+.76*d)*(1.+.022*w)+vec3(.9,.92,1.)*s*.11*(1.-ink*.6);
col*=1.-.16*smoothstep(.45,0.,gl_FragCoord.y/R.y);gl_FragColor=vec4(col,1.);}`;
const pr=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);gl.attachShader(pr,o)}
gl.linkProgram(pr);
if(gl.getProgramParameter(pr,gl.LINK_STATUS)){gl.useProgram(pr);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,'a');gl.vertexAttribPointer(gl.getAttribLocation(pr,'a'),2,gl.FLOAT,false,0,0);
const u=k=>gl.getUniformLocation(pr,k),uR=u('R'),uM=u('M'),ut=u('t'),uK=u('K');
const sakin=matchMedia('(prefers-reduced-motion:reduce)'),tx=document.createElement('canvas'),c=tx.getContext('2d');
gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());for(const k of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
let m=[.9,.6],hd=[.9,.6],k=0,hk=0,gor=true,raf=0;
function boy(){const w=cv.clientWidth,y=cv.clientHeight,o=Math.min(devicePixelRatio||1,1.5);cv.width=w*o;cv.height=y*o;gl.viewport(0,0,cv.width,cv.height);
 tx.width=Math.min(2048,w*o);tx.height=tx.width*y/w;c.fillStyle='#000';c.fillRect(0,0,tx.width,tx.height);c.fillStyle='#fff';
 const dar=w<760;c.font='800 100px Archivo';try{c.fontStretch='ultra-expanded'}catch{}
 const gen=tx.width*(dar?.88:.9),f=100*gen/c.measureText('VIGOS').width;c.font=`800 ${f}px Archivo`;try{c.fontStretch='ultra-expanded'}catch{}c.textAlign='center';c.textBaseline='alphabetic';
 const ust=(dar?92:96)*tx.width/w;c.fillText('VIGOS',tx.width/2,ust+f*.69);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.LUMINANCE,gl.LUMINANCE,gl.UNSIGNED_BYTE,tx);gl.uniform2f(uR,cv.width,cv.height);ciz(performance.now())}
function ciz(z){m=m.map((v,i)=>v+(hd[i]-v)*.05);k+=(hk-k)*.04;hk*=.985;gl.uniform2f(uM,...m);gl.uniform1f(uK,k);gl.uniform1f(ut,sakin.matches?4:4+z/1000);gl.drawArrays(gl.TRIANGLES,0,3)}
function dongu(z){ciz(z);raf=gor&&!sakin.matches&&!document.hidden?requestAnimationFrame(dongu):0}
const basla=()=>{if(!raf)raf=requestAnimationFrame(dongu)};
const ro=new ResizeObserver(boy);ro.observe(cv);const io=new IntersectionObserver(e=>{gor=e[0].isIntersecting;if(gor)basla()});io.observe(cv);
document.addEventListener('visibilitychange',basla);sakin.addEventListener('change',basla);
const ti=document.getElementById('herotisort');
cv.parentElement.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();hd=[(e.clientX-r.left)/r.height,1-(e.clientY-r.top)/r.height];hk=1;
 if(!sakin.matches&&e.pointerType==='mouse'){ti.style.setProperty('--rx',((e.clientY-r.top)/r.height-.5)*-9+'deg');ti.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*16+'deg')}});
cv.classList.add('hazir')}}
