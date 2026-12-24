
// The world on the GPU: concrete masses lit through haze, distance read as air, and an
// environment that keeps shifting while your own objects and builds stay where you placed them.
// Without WebGL 2 the original canvas renderer draws the world instead.

const COMMON=`
uniform vec3 uTop,uHor,uLow,uSun,uSunDir;
uniform float uGlow,uDen,uMist,uTime,uHaze;
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float vnoise(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
  mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
vec3 skyCol(vec3 d){
 float y=d.y;
 vec3 c=y>0.?mix(uHor,uTop,1.-exp(-y*2.4)):mix(uHor,uLow,1.-exp(y*3.2));
 c+=uHor*.07*exp(-abs(y)*9.);
 float s=max(dot(d,uSunDir),0.);
 c+=uSun*uGlow*(.3*s*s*s+.32*pow(s,16.)+.6*pow(s,160.));
 c*=1.+uMist*.18*(vnoise(d*vec3(2.3,5.5,2.3)+vec3(uTime*.007,0.,uTime*.005))-.5);
 return c;
}
// Aerial perspective: part of the contrast goes quickly into the haze, the rest only over great distance.
float fogAt(float d,float y){float m=1.+uMist*clamp(-y*.012,0.,1.6);return 1.-(1.-uHaze*(1.-exp(-d*uDen*6.*m)))*exp(-d*uDen*.45*m);}
`;
const WORLD_VS=`#version 300 es
precision highp float;
layout(location=0) in vec3 aP;layout(location=1) in vec3 aC;layout(location=2) in vec4 aM;layout(location=3) in vec2 aE;
uniform mat4 uVP,uModel;uniform vec3 uEye;
uniform float uTime,uForm,uFade,uGrav,uSurf,uFar;
out vec3 vW;out vec4 vM;out float vK,vP;
vec3 h3(float n){return fract(sin(vec3(n,n+1.73,n+3.17))*vec3(43758.5453,22578.1459,19642.349));}
void main(){
 vec3 p=aP,c=aC;
 vec3 r=h3(aM.w*7.31+dot(c,vec3(.0131,.0173,.0097)));
 float pres=1.;
 // Loose fragments obey this space's gravity.
 if(aE.y>0.&&uGrav!=0.){
  float span=80.,o=mod(uTime*uGrav*(.55+r.x*.9)+aE.y*span,span)-span*.5;
  p.y+=o;c.y+=o;pres*=smoothstep(40.,30.,abs(o));
 }
 vec4 w=uModel*vec4(p,1.),wc=uModel*vec4(c,1.);
 float dist=length(wc.xyz-uEye);
 // Materialise: each piece arrives from scattered space, distant pieces first, the nearest last.
 float ord=(uFar>.5&&uFar<1.5)?r.y:clamp(.2+.5*(1.-dist/160.)+.3*r.y,0.,1.);
 float f=clamp((uForm-ord*.62)/.38,0.,1.);f=1.-(1.-f)*(1.-f)*(1.-f);
 vec3 dir=normalize(r-.5+vec3(0.,.15,.001));
 w.xyz=wc.xyz+(w.xyz-wc.xyz)*(.2+.8*f)+dir*(1.-f)*(2.5+dist*.16);
 pres*=f*uFade;
 if(uFar<.5)pres*=smoothstep(100.,72.,dist);
 if(uSurf>.5&&uSurf<1.5)pres*=.36;
 else if(uSurf>1.5)pres*=mix(1.,smoothstep(-.35,.35,sin(uTime*.33+aM.w*29.+r.z*6.283)),step(.5,r.x));
 vW=w.xyz;vM=aM;vK=aE.x;vP=pres;
 gl_Position=uVP*vec4(w.xyz-uEye,1.);
}`;
const WORLD_FS=`#version 300 es
precision highp float;
in vec3 vW;in vec4 vM;in float vK,vP;
uniform vec3 uEye,uConc;uniform float uAmb,uPass,uOuter,uFogMul,uHi;
out vec4 o;
${COMMON}
void main(){
 if(uPass<.5&&vP<.999&&vP<h31(floor(vW*3.1)+.37))discard;
 vec3 v=vW-uEye;float dist=length(v);vec3 vd=v/max(dist,1e-3);
 vec3 fogc=skyCol(vd);
 float fog=fogAt(dist*uFogMul,vW.y);
 if(uOuter>0.){
  // The enclosing space, through the membrane: a shadow on a pale sky, a glow on a dark one.
  float lum=dot(fogc,vec3(.3,.59,.11)),a=uOuter*vP*(1.-fog*.75);
  vec3 t=lum>.22?fogc*.58+uSun*.03:fogc+uSun*.3;
  o=vec4(t*a,a);return;
 }
 if(uPass>1.5){
  float a=clamp(vM.y,0.,1.)*.4*vP*(1.-fog);
  vec3 e=mix(uConc*1.25,uSun,.5)+uHi*.5;
  o=vec4(mix(e,fogc,fog)*a,a);return;
 }
 vec3 n=normalize(cross(dFdx(vW),dFdy(vW)));if(dot(n,vd)>0.)n=-n;
 float tone=vM.x,shine=vM.y;
 float g=vnoise(vW*1.9)*.5+vnoise(vW*.31+7.)*.4+vnoise(vW*8.3)*.1;
 vec3 alb=uConc*(.5+.85*tone)*(.78+.42*g);
 if(vK>1.5&&vK<2.5)alb=mix(alb,uSun*.75+uHor*.25,.3);
 float L=max(dot(n,uSunDir),0.);
 float up=.5+.5*n.y;
 vec3 amb=mix(uLow*1.4+uHor*.15,uTop*.9+uHor*.55,up)*uAmb;
 vec3 col=alb*(amb+uSun*L*.9);
 float back=pow(max(dot(vd,uSunDir),0.),5.);
 float rim=pow(1.-abs(dot(n,vd)),3.);
 col+=uSun*rim*(.06+back*.55)*(.35+shine);
 vec3 hv=normalize(uSunDir-vd);col+=uSun*pow(max(dot(n,hv),0.),36.)*shine*.4;
 col+=uSun*uHi*(.14+.08*sin(uTime*3.));
 col=mix(col,fogc,fog);
 float a=uPass>.5?vM.z*vP:1.;
 o=vec4(col*a,a);
}`;
const FULL_VS=`#version 300 es
layout(location=0) in vec2 aP;out vec2 vN;void main(){vN=aP;gl_Position=vec4(aP,0.,1.);}`;
const SKY_FS=`#version 300 es
precision highp float;
in vec2 vN;uniform vec3 uR,uU,uF;uniform vec2 uK;uniform sampler2D uPano;uniform float uPanoMix,uStars;
out vec4 o;
${COMMON}
void main(){
 vec3 d=normalize(uF+uR*vN.x*uK.x+uU*vN.y*uK.y);
 vec3 c=skyCol(d);
 if(uPanoMix>0.){
  float u=atan(d.x,d.z)/6.2831853+.5,v=.5-asin(clamp(d.y,-1.,1.))*.49;
  vec3 p=textureLod(uPano,vec2(u,clamp(v,0.,1.)),0.).rgb;
  c+=p*.83*uPanoMix*smoothstep(0.,.1,v)*smoothstep(1.,.9,v);
 }
 if(uStars>0.){
  vec3 q=d*170.,i=floor(q);float h=h31(i);
  if(h>.984){vec3 cp=i+.5+.6*(vec3(h31(i+1.3),h31(i+2.1),h31(i+3.7))-.5);
   c+=vec3(.72,.85,1.)*smoothstep(.55,0.,length(q-cp))*(h-.984)*60.*uStars;}
 }
 o=vec4(c,1.);
}`;
const COPY_FS=`#version 300 es
precision highp float;in vec2 vN;uniform sampler2D uTex;out vec4 o;void main(){o=texture(uTex,vN*.5+.5);}`;
const POST_FS=`#version 300 es
precision highp float;
in vec2 vN;
uniform sampler2D uScene,uOld;
uniform float uKind,uT,uHaze,uFlash,uFlashR,uAsp,uVig,uGrain,uTime;uniform vec2 uO;uniform vec3 uFlashCol;
out vec4 o;
float hh(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
void main(){
 vec2 uv=vN*.5+.5;vec3 c;
 if(uKind>2.5&&uKind<3.5){
  // A jump: the old view rushes past and loses definition while the new one settles.
  float t=uT,s=1.+t*t*1.1;vec3 acc=vec3(0.);
  for(int i=0;i<6;i++){float k=float(i)/5.;acc+=textureLod(uOld,uO+(uv-uO)/(s+k*t*.45),t*3.).rgb;}
  acc/=6.;
  vec3 nw=textureLod(uScene,uO+(uv-uO)*(.86+.14*t),(1.-t)*3.).rgb;
  c=mix(nw,acc,1.-smoothstep(.08,.72,t));
 }else{
  c=textureLod(uScene,uv,uHaze).rgb;
  if(uKind>3.5)c=mix(c,textureLod(uOld,uv,0.).rgb,1.-uT);
 }
 if(uFlash>0.){
  vec2 d=(uv-uO)*vec2(uAsp,1.);float r=length(d);
  c+=uFlashCol*uFlash*(smoothstep(uFlashR,uFlashR*.2,r)*.75+.4*exp(-r*r/(uFlashR*uFlashR*.06+1e-4)));
 }
 vec2 q=uv-.5;c*=1.-uVig*dot(q,q)*1.5;
 c+=(hh(gl_FragCoord.xy+fract(uTime*7.)*131.)-.5)*uGrain;
 o=vec4(c,1.);
}`;
const SHARD_VS=`#version 300 es
precision highp float;
layout(location=0) in vec2 aP;layout(location=1) in vec2 aC;layout(location=2) in vec4 aD;layout(location=3) in vec2 aS;
uniform vec2 uRes,uO;uniform float uT,uKind,uF;
out vec2 vUv;out float vA,vLod,vEdge,vB;
void main(){
 vec2 p=aP,c=aC,l=p-c;float n=aD.z,dep=aD.w;vec3 w;
 if(uKind<1.5){
  // 01 The view breaks from the object you chose, and the pieces fall away in depth.
  float u=clamp((uT-n*.22)/.5,0.,1.),e=u*u,ang=e*aS.x*1.3;
  vec2 off=aD.xy*e*(90.+170.*dep);
  vec3 L=vec3(l.x*cos(ang),l.y,l.x*sin(ang));
  float b=ang*.7;L=vec3(L.x,L.y*cos(b)-L.z*sin(b),L.y*sin(b)+L.z*cos(b));
  w=vec3(c+off-uRes*.5,e*dep*uF*.45*sign(aS.x))+L*(1.-.25*e*dep);
  vA=1.-pow(u,1.4);vLod=u*5.5;vEdge=min(1.,u*6.)*(1.-u);
 }else{
  // Leaving: the space collapses back into the object it came from.
  float u=clamp((uT-(1.-n)*.25)/.6,0.,1.),e=u*u*(3.-2.*u),ang=e*aS.x*2.4,s=1.-e*.94;
  l=mat2(cos(ang),sin(ang),-sin(ang),cos(ang))*l*s;
  w=vec3(mix(c,uO,e)+l-uRes*.5,-e*uF*.4*dep);
  vA=1.-smoothstep(.6,1.,u);vLod=e*4.;vEdge=min(1.,u*5.)*(1.-u);
 }
 float z=max(uF-w.z,uF*.2);
 vec2 sp=w.xy*uF/z+uRes*.5;
 gl_Position=vec4(sp.x/uRes.x*2.-1.,1.-sp.y/uRes.y*2.,0.,1.);
 vUv=vec2(p.x/uRes.x,1.-p.y/uRes.y);vB=aS.y;
}`;
const SHARD_FS=`#version 300 es
precision highp float;
in vec2 vUv;in float vA,vLod,vEdge,vB;
uniform sampler2D uOld;uniform vec2 uOuv;uniform vec3 uEdgeCol;
out vec4 o;
void main(){
 // 02 Distort: the broken view bends and loses its definition.
 vec2 d=vUv-uOuv;float s=vLod*.011;
 vec2 uv=vUv+vec2(-d.y,d.x)*s*.7+d*s*.35;
 float ab=vLod*.0024;
 vec3 c=vec3(textureLod(uOld,uv+d*ab,vLod).r,textureLod(uOld,uv,vLod).g,textureLod(uOld,uv-d*ab,vLod).b);
 c=mix(c,uEdgeCol,smoothstep(.9,.985,vB)*vEdge*.7);
 o=vec4(c*vA,vA);
}`;
const MOTE_VS=`#version 300 es
precision highp float;
layout(location=0) in vec3 aP;layout(location=1) in vec2 aS;
uniform mat4 uVP;uniform vec3 uEye;uniform float uTime,uDrift,uPx,uWrap;
out float vA;
void main(){
 vec3 h;
 if(uWrap>0.){vec3 q=aP+vec3(0.,uTime*uDrift*(.5+aS.y),0.);h=mod(q-uEye,66.)-33.;}
 else h=aP-uEye;
 gl_Position=uVP*vec4(h,1.);
 float z=max(gl_Position.w,.3),r=uWrap>0.?(.012+aS.x*aS.x*.03):aS.x;
 gl_PointSize=min(uWrap>0.?10.:260.,2.*uPx*r/z);
 vA=uWrap>0.?clamp((33.-length(h))/7.,0.,1.)*(.6+.3*sin(aS.y*65.+uTime*.7)):aS.y;
}`;
const MOTE_FS=`#version 300 es
precision highp float;in float vA;uniform vec3 uCol;out vec4 o;
void main(){vec2 q=gl_PointCoord*2.-1.;float d=dot(q,q);if(d>1.)discard;float a=vA*(1.-d)*(1.-d);o=vec4(uCol*a,a);}`;

// Each atmosphere is a reality's light: sky, haze, the colour of its stone.
const atmospheres={
 void:{name:'Void',top:[.19,.225,.28],hor:[.45,.5,.565],low:[.085,.1,.13],sun:[.93,.96,1],glow:.62,den:.0019,haze:.6,mist:.85,conc:[.43,.46,.51],amb:.95,mote:[.55,.6,.66],stars:0,pano:0,hue:.3},
 concrete:{name:'Concrete',top:[.5,.51,.53],hor:[.74,.74,.75],low:[.3,.3,.31],sun:[1,1,.99],glow:.45,den:.002,haze:.55,mist:.55,conc:[.6,.6,.61],amb:.9,mote:[.75,.75,.76],stars:0,pano:0,hue:0},
 abyss:{name:'Abyss',top:[.01,.013,.022],hor:[.045,.055,.075],low:[.002,.003,.008],sun:[.5,.64,.88],glow:.75,den:.0024,haze:.5,mist:.35,conc:[.26,.29,.36],amb:.7,mote:[.45,.55,.72],stars:.35,pano:0,hue:.4},
 origin:{name:'Origin',top:[.012,.026,.06],hor:[.018,.036,.075],low:[.01,.02,.045],sun:[.55,.75,1],glow:.22,den:.0089,haze:0,mist:0,conc:[.3,.4,.56],amb:1.15,mote:[.6,.72,.85],stars:1,pano:1,hue:1},
};
function hueShift(c,deg){
 if(!deg)return c;
 let a=deg*PI/180,k=cos(a),s=sin(a),[r,g,b]=c;
 return [r*(.299+.701*k+.168*s)+g*(.587-.587*k+.330*s)+b*(.114-.114*k-.497*s),
  r*(.299-.299*k-.328*s)+g*(.587+.413*k+.035*s)+b*(.114-.114*k+.292*s),
  r*(.299-.3*k+1.25*s)+g*(.587-.588*k-1.05*s)+b*(.114+.886*k-.203*s)].map(v=>max(0,v))
}

let G=null;
const NEAR=54,FAR=420,FOLD=432,IDENT={R:[[1,0,0],[0,1,0],[0,0,1]],t:[0,0,0],s:1};
function glSetup(){
 if(!gl)return false;
 try{
  const compile=(type,src)=>{let s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s};
  const program=(vs,fs)=>{
   let p=gl.createProgram();gl.attachShader(p,compile(gl.VERTEX_SHADER,vs));gl.attachShader(p,compile(gl.FRAGMENT_SHADER,fs));gl.linkProgram(p);
   if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
   let u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);
   for(let i=0;i<n;i++){let a=gl.getActiveUniform(p,i);u[a.name.replace(/\[0\]$/,'')]=gl.getUniformLocation(p,a.name)}
   return {p,u}
  };
  G={world:program(WORLD_VS,WORLD_FS),sky:program(FULL_VS,SKY_FS),post:program(FULL_VS,POST_FS),copy:program(FULL_VS,COPY_FS),
   shard:program(SHARD_VS,SHARD_FS),mote:program(MOTE_VS,MOTE_FS),worlds:new Map(),ephemera:[],
   w:0,h:0,scale:1,pal:null,fx:null,cur:null,outer:null,frames:[],lastScale:0,samples:min(4,gl.getParameter(gl.MAX_SAMPLES)|0),lost:false};
  G.tri=gl.createVertexArray();gl.bindVertexArray(G.tri);
  let b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  // Dust in the air around you.
  let r=generator(288),m=new Float32Array(900*5);
  for(let i=0;i<900;i++)m.set([r()*66,r()*66,r()*66,r(),r()],i*5);
  G.motes=gl.createVertexArray();gl.bindVertexArray(G.motes);b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,m,gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,20,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,2,gl.FLOAT,false,20,12);
  // Glows of the objects in the enclosing space.
  G.glows=gl.createVertexArray();gl.bindVertexArray(G.glows);G.glowBuf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,G.glowBuf);
  gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,20,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,2,gl.FLOAT,false,20,12);
  G.shards=gl.createVertexArray();gl.bindVertexArray(G.shards);G.shardBuf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,G.shardBuf);
  for(let [i,n,o] of [[0,2,0],[1,2,8],[2,4,16],[3,2,32]]){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,40,o)}
  gl.bindVertexArray(null);
  G.pano=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,G.pano);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,textures.sky);
  for(let [k,v] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.REPEAT],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);
  G.over=texture2(gl.LINEAR);
  glc.addEventListener('webglcontextlost',e=>{e.preventDefault();G.lost=true});
  glc.addEventListener('webglcontextrestored',()=>location.reload());
  return true
 }catch(e){console.warn('0ni: GPU renderer unavailable, using the canvas renderer.',e);G=null;return false}
}
function texture2(filter){
 let t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);
 for(let [k,v] of [[gl.TEXTURE_MIN_FILTER,filter],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);
 return t
}
// Render targets: a multisampled frame, its resolved image, and the previous view kept for transitions.
function glTargets(){
 let w=max(1,round(W*D*G.scale)),h=max(1,round(H*D*G.scale));
 if(w===G.w&&h===G.h)return;
 G.w=w;G.h=h;glc.width=w;glc.height=h;G.fx=null;
 for(let k of ['resTex','oldTex'])if(G[k])gl.deleteTexture(G[k]);
 for(let k of ['resFbo','oldFbo','msFbo'])if(G[k])gl.deleteFramebuffer(G[k]);
 for(let k of ['msColor','msDepth','depth'])if(G[k])gl.deleteRenderbuffer(G[k]);
 const levels=1+floor(Math.log2(max(w,h)));
 const target=()=>{let t=texture2(gl.LINEAR_MIPMAP_LINEAR);gl.texStorage2D(gl.TEXTURE_2D,levels,gl.RGBA8,w,h);let f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return [t,f]};
 [G.resTex,G.resFbo]=target();
 if(G.samples>1){
  G.depth=null;G.msFbo=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,G.msFbo);
  G.msColor=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,G.msColor);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,G.samples,gl.RGBA8,w,h);
  gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.RENDERBUFFER,G.msColor);
  G.msDepth=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,G.msDepth);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,G.samples,gl.DEPTH_COMPONENT24,w,h);
  gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,G.msDepth);
  if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE){G.samples=0;G.w=0;glTargets();return}
 }else{
  G.msFbo=null;gl.bindFramebuffer(gl.FRAMEBUFFER,G.resFbo);
  G.depth=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,G.depth);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT24,w,h);
  gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,G.depth);
 }
 [G.oldTex,G.oldFbo]=target();
 gl.bindFramebuffer(gl.FRAMEBUFFER,null)
}

// Faces become one buffer per cell: solid faces first, see-through faces after, and lit edges.
function glMesh(faces){
 if(!faces.length)return null;
 let solid=[],thin=[];for(let f of faces)(f.alpha>=.75?solid:thin).push(f);
 let list=solid.concat(thin),nv=0,nt=0,nl=0,nts=0;
 for(let f of list){let n=f.p.length;nv+=n;nt+=n-2;if(f.shine>.32&&f.kind!==2)nl+=n}
 let v=new Float32Array(nv*12),idx=new Uint32Array(nt*3),lines=new Uint32Array(nl*2),vi=0,ii=0,li=0,lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];
 for(let fi=0;fi<list.length;fi++){
  let f=list[fi],n=f.p.length,base=vi/12,m=f.mid;
  if(fi===solid.length)nts=ii;
  for(let q of f.p){
   v.set([q[0],q[1],q[2],m[0],m[1],m[2],f.tone,f.shine,f.alpha,f.seed%97,f.kind,f.loose||0],vi);vi+=12;
   for(let j=0;j<3;j++){lo[j]=min(lo[j],q[j]);hi[j]=max(hi[j],q[j])}
  }
  for(let i=1;i<n-1;i++){idx[ii++]=base;idx[ii++]=base+i;idx[ii++]=base+i+1}
  if(f.shine>.32&&f.kind!==2)for(let i=0;i<n;i++){lines[li++]=base+i;lines[li++]=base+(i+1)%n}
 }
 if(solid.length===list.length)nts=ii;
 let vao=gl.createVertexArray(),vbo=gl.createBuffer(),ebo=gl.createBuffer();
 gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,vbo);gl.bufferData(gl.ARRAY_BUFFER,v,gl.STATIC_DRAW);
 const attrs=()=>{for(let [i,k,o] of [[0,3,0],[1,3,12],[2,4,24],[3,2,40]]){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,k,gl.FLOAT,false,48,o)}};
 attrs();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ebo);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,idx,gl.STATIC_DRAW);
 let lvao=null,lbo=null;
 if(li){lvao=gl.createVertexArray();gl.bindVertexArray(lvao);gl.bindBuffer(gl.ARRAY_BUFFER,vbo);attrs();lbo=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,lbo);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,lines,gl.STATIC_DRAW)}
 gl.bindVertexArray(null);
 let c=mul(add(lo,hi),.5);
 return {vao,lvao,bufs:[vbo,ebo,lbo],solid:nts,thin:ii-nts,lines:li,c,r:hypot(...sub(hi,c)),faces}
}
function glFree(m){if(!m)return;gl.deleteVertexArray(m.vao);if(m.lvao)gl.deleteVertexArray(m.lvao);for(let b of m.bufs)if(b)gl.deleteBuffer(b)}

// Each space keeps its own streamed cells on the GPU.
function rulesOf(id){
 let s=state.worlds[id]||{},r=s.rules||{},h=abs(hash('rules/'+id));
 return {atmosphere:r.atmosphere||(id==='root'?'void':['void','void','concrete','abyss','void'][h%5]),shift:r.shift||'slow',gravity:r.gravity||'none',
  distance:r.distance||'true',surfaces:r.surfaces||'solid',objects:r.objects||'fixed'}
}
function wdOf(id){
 let sp=state.worlds[id],rules=rulesOf(id),layout=sp?.layout||id,fold=rules.distance==='folded',sig=layout+'/'+fold;
 let wd=G.worlds.get(id);
 if(wd&&wd.sig!==sig){glDrop(wd);wd=null}
 if(!wd){
  wd={id,sig,layout,fold,near:new Map(),far:new Map(),born:performance.now(),variants:new Map(),visit:sp?.visits||0,reconf:performance.now()+9000};
  let r=generator(hash(layout)),arr=structuresOf(layout,r);wd.base=glMesh(arr);
  wd.ultra=glMesh(ultraFaces(layout));G.worlds.set(id,wd)
 }
 wd.rules=rules;return wd
}
function glDrop(wd){
 glFree(wd.base);glFree(wd.ultra);for(let m of [wd.near,wd.far])for(let ch of m.values())glFree(ch.mesh);
 G.worlds.delete(wd.id)
}
function ultraFaces(layout){
 // Colossal forms at the edge of seeing, kilometres off in the haze.
 let r=generator(hash(layout+'/ultra')),arr=[];batch=arr;
 let n=8+floor(r()*6);
 for(let i=0;i<n;i++){
  let a=TAU*i/n+r()*.55,d=2600+r()*2800,s=1+r()*1.8,p=[sin(a)*d,(r()-.55)*700,cos(a)*d],t=r();
  if(t<.42)monolith(p,(60+r()*120)*s,(600+r()*1100)*s,(40+r()*80)*s,r()*TAU,(r()-.5)*.16,r,1,1);
  else if(t<.68)arch(p,(500+r()*700)*s,(40+r()*50)*s,(50+r()*70)*s,[r()*PI,r()*.5,r()*.5],r,[[0,2.2+r()*.8],[3.4,5.9]],1,3);
  else if(t<.86)platform(p,(900+r()*900)*s,r,(r()-.5)*.15,r()<.4);
  else stair(p,(120+r()*90)*s,10+floor(r()*6),r)
 }
 batch=buildings;return arr
}
function farVariant(wd,key){
 // Between visits part of the distant world reconfigures; nearby stays familiar.
 if(wd.variants.has(key))return wd.variants.get(key);
 let v=wd.rules.shift!=='still'&&wd.visit&&abs(hash(key+'/'+wd.visit))%10<3?wd.visit:0;
 wd.variants.set(key,v);return v
}
function makeCell(wd,w,now){
 let g=w.g,fold=wd.fold,arr=[];batch=arr;
 let ch={key:w.key,far:w.far,born:now,fade:1};
 if(!w.far){
  let gm=fold?g.map(v=>(((v+4)%8)+8)%8-4):g,r=generator(hash(wd.layout+gm.join('.')));
  let jit=[r()*31-15,r()*31-15,r()*31-15],p=add(mul(g,NEAR),jit),pm=add(mul(gm,NEAR),jit);ch.p=p;
  if(dot(gm,gm)>=3&&!(wd.layout==='root'&&(hypot(...sub(pm,[124,0,0]))<35||hypot(...sub(pm,[-101,4,40]))<32)))nearCell(p,r)
 }else{
  let S=fold?FOLD:FAR,key=fold?'fold':g.join('.'),vr=farVariant(wd,key),r=generator(hash(wd.layout+'far'+key+(vr?'/'+vr:'')));
  let p=add(mul(g,S),[r()*260-130,r()*200-100,r()*260-130]);ch.p=p;
  if(fold||(hypot(...p)>=260&&r()>=.3)){megastructure(p,r);for(let f of arr)f.far=1}
  ch.variant=vr
 }
 batch=buildings;
 let r=generator(hash(w.key+'/motion'));ch.ph=r()*TAU;ch.ph2=r()*TAU;ch.spin=w.far&&r()<.3?(r()-.5)*2:0;
 ch.mesh=glMesh(arr);ch.faces=arr;return ch
}
function glStream(wd,eye,budget,now){
 let want=[],nb=eye.map(x=>round(x/NEAR)),S=wd.fold?FOLD:FAR,fb=eye.map(x=>round(x/S)),keepN=new Set(),keepF=new Set();
 for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)for(let k=-2;k<=2;k++){
  let g=[nb[0]+i,nb[1]+j,nb[2]+k],key=g.join('.');keepN.add(key);if(!wd.near.has(key))want.push({key,g,far:false,d:i*i+j*j+k*k})
 }
 for(let i=-3;i<=3;i++)for(let j=-1;j<=1;j++)for(let k=-3;k<=3;k++){
  let g=[fb[0]+i,fb[1]+j,fb[2]+k],key=g.join('.');keepF.add(key);if(!wd.far.has(key))want.push({key,g,far:true,d:(i*i+j*j+k*k)*.7+1.5})
 }
 for(let [m,keep] of [[wd.near,keepN],[wd.far,keepF]])for(let [k,ch] of m)if(!keep.has(k)){glFree(ch.mesh);m.delete(k)}
 if(!want.length)return;
 want.sort((a,b)=>a.d-b.d);
 let t0=performance.now();
 for(let w of want){
  (w.far?wd.far:wd.near).set(w.key,makeCell(wd,w,now));
  if(--budget<=0&&performance.now()-t0>4)break
 }
}

// The environment shifts: distant structures drift and turn, nearby ones breathe.
function cellModel(ch,wd,t){
 let s=wd.rules.shift;if(s==='still'||reduced)return IDENT;
 let amp=ch.far?(s==='restless'?70:20):(s==='restless'?3.2:.9),spinAmt=ch.far?(s==='restless'?.018:.004):0;
 let a=ch.spin*spinAmt*t+amp*(ch.far?.0009:.006)*sin(t*.05+ch.ph),b=amp*(ch.far?.0004:.0025)*sin(t*.037+ch.ph2);
 return rigid(ch.p,a,b,[amp*sin(t*.031+ch.ph),amp*.4*sin(t*.027+ch.ph2*3),amp*cos(t*.029+ch.ph*1.7)])
}
function rigid(c,a,b,d,s=1){
 let ca=cos(a),sa=sin(a),cb=cos(b),sb=sin(b),R=[[ca,sa*sb,sa*cb],[0,cb,-sb],[-sa,ca*sb,ca*cb]];
 return {R,s,t:[0,1,2].map(i=>c[i]+d[i]-s*(R[i][0]*c[0]+R[i][1]*c[1]+R[i][2]*c[2]))}
}
function mat4Of({R,t,s}){return new Float32Array([s*R[0][0],s*R[1][0],s*R[2][0],0,s*R[0][1],s*R[1][1],s*R[2][1],0,s*R[0][2],s*R[1][2],s*R[2][2],0,t[0],t[1],t[2],1])}
function apply({R,t,s},p){return [0,1,2].map(i=>s*(R[i][0]*p[0]+R[i][1]*p[1]+R[i][2]*p[2])+t[i])}
function viewProj(R,U,Fw,near,far){
 const sx=F/halfX,sy=F/halfY,A=-(far+near)/(far-near),B=-2*far*near/(far-near);
 return new Float32Array([sx*R[0],sy*U[0],-A*Fw[0],Fw[0],sx*R[1],sy*U[1],-A*Fw[1],Fw[1],sx*R[2],sy*U[2],-A*Fw[2],Fw[2],0,0,B,0])
}
function basis(p){let s=sin(p.yaw),t=cos(p.yaw),a=sin(p.pitch),q=cos(p.pitch);return {R:[t,0,-s],U:[-s*a,q,-t*a],Fw:[s*q,a,t*q]}}
function visible(c,r,eye,B,range){
 let v=sub(c,eye),z=dot(v,B.Fw);
 if(z<-r||z-r>range)return false;
 let zz=max(z,0)+r*1.5;
 return abs(dot(v,B.R))<zz*halfX/F+r*1.2&&abs(dot(v,B.U))<zz*halfY/F+r*1.2
}

// The palette eases between atmospheres so a change of rules is seen, not cut.
function glPalette(dt){
 let rules=G.cur.rules,a=atmospheres[rules.atmosphere]||atmospheres.void,hue=(space.color||0)*a.hue,goal={};
 for(let k of ['top','hor','low','sun','conc','mote'])goal[k]=hueShift(a[k],hue);
 for(let k of ['glow','den','haze','mist','amb','stars','pano'])goal[k]=a[k];
 let lay=G.cur.layout,r=generator(hash('light/'+lay)),az=lay==='root'?-.62:r()*TAU,el=lay==='root'?.42:.18+r()*.5;
 goal.dir=[sin(az)*cos(el),sin(el),cos(az)*cos(el)];
 if(!G.pal||G.snap){G.pal=structuredClone(goal);G.snap=false;return}
 let k=min(1,dt*1.6);
 for(let key in goal)G.pal[key]=Array.isArray(goal[key])?goal[key].map((v,i)=>mix(G.pal[key][i],v,k)):mix(G.pal[key],goal[key],k);
 G.pal.dir=unit(G.pal.dir)
}
function setCommon(P,t){
 let p=G.pal,u=P.u;
 gl.uniform3fv(u.uTop,p.top);gl.uniform3fv(u.uHor,p.hor);gl.uniform3fv(u.uLow,p.low);gl.uniform3fv(u.uSun,p.sun);gl.uniform3fv(u.uSunDir,p.dir);
 gl.uniform1f(u.uGlow,p.glow);gl.uniform1f(u.uDen,p.den);gl.uniform1f(u.uHaze,p.haze);gl.uniform1f(u.uMist,p.mist);gl.uniform1f(u.uTime,t)
}

const gravities={none:0,falling:-1.6,rising:.9},surfacesMode={solid:0,ghost:1,shifting:2};
function glRender(now,dt){
 if(G.lost)return;
 const t=now/1000,wd=G.cur;if(!wd)return;
 glTargets();glPalette(dt);
 glStream(wd,cam.pos,wd.near.size+wd.far.size<40?14:3,now);
 // A cell reconfigures now and then: it dissolves, and something else assembles in its place.
 if(wd.rules.shift!=='still'&&!reduced&&now>wd.reconf){
  wd.reconf=now+(wd.rules.shift==='restless'?7000:24000)*(.6+Math.random()*.8);
  let list=[...wd.far.values()].filter(c=>c.mesh&&!c.dying);
  if(list.length){let c=list[floor(Math.random()*list.length)];c.dying=now}
 }
 for(let [k,c] of wd.far)if(c.dying&&now-c.dying>3200){
  glFree(c.mesh);wd.far.delete(k);let key=wd.fold?'fold':k;
  if(!wd.fold)wd.variants.set(key,(wd.variants.get(key)||0)+101)
 }
 const B={R:right,U:up,Fw:forward},VP=viewProj(right,up,forward,.2,5200);
 const P=G.world,u=P.u,pal=G.pal;
 gl.bindFramebuffer(gl.FRAMEBUFFER,G.msFbo||G.resFbo);gl.viewport(0,0,G.w,G.h);
 gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.depthMask(true);
 // Sky.
 let S=G.sky;gl.useProgram(S.p);setCommon(S,t);
 gl.uniform3fv(S.u.uR,right);gl.uniform3fv(S.u.uU,up);gl.uniform3fv(S.u.uF,forward);gl.uniform2f(S.u.uK,halfX/F,halfY/F);
 gl.uniform1f(S.u.uPanoMix,pal.pano);gl.uniform1f(S.u.uStars,pal.stars);
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,G.pano);gl.uniform1i(S.u.uPano,0);
 gl.bindVertexArray(G.tri);gl.drawArrays(gl.TRIANGLES,0,3);
 gl.useProgram(P.p);setCommon(P,t);
 gl.uniform3fv(u.uConc,pal.conc);gl.uniform1f(u.uAmb,pal.amb);gl.uniform1f(u.uGrav,gravities[wd.rules.gravity]||0);
 gl.uniform1f(u.uSurf,0);gl.uniform1f(u.uHi,0);gl.uniform1f(u.uOuter,0);gl.uniform1f(u.uFade,1);
 const worldForm=G.formAt?clamp((now-G.formAt)/G.formLen):1;
 const draw=(m,M,form,far,pass,fade=1,hi=0)=>{
  if(!m)return;
  if(pass===0&&!m.solid||pass===1&&!m.thin&&!(G.ghost&&m.solid)||pass===2&&!m.lines)return;
  gl.uniformMatrix4fv(u.uModel,false,M.m||(M.m=mat4Of(M)));
  gl.uniform1f(u.uForm,form);gl.uniform1f(u.uFar,far);gl.uniform1f(u.uFade,fade);gl.uniform1f(u.uHi,hi);
  if(pass===2){gl.bindVertexArray(m.lvao);gl.drawElements(gl.LINES,m.lines,gl.UNSIGNED_INT,0);return}
  gl.bindVertexArray(m.vao);
  if(pass===0)gl.drawElements(gl.TRIANGLES,m.solid,gl.UNSIGNED_INT,0);
  else if(G.ghost)gl.drawElements(gl.TRIANGLES,m.solid+m.thin,gl.UNSIGNED_INT,0);
  else gl.drawElements(gl.TRIANGLES,m.thin,gl.UNSIGNED_INT,m.solid*4);
 };
 // Ultra-distant silhouettes, then the enclosing space through the membrane, then the space itself.
 gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.clear(gl.DEPTH_BUFFER_BIT);
 if(wd.ultra&&pal.pano<.5){
  let ue=mul(cam.pos,.03),UV=viewProj(right,up,forward,30,30000);
  gl.uniformMatrix4fv(u.uVP,false,UV);gl.uniform3fv(u.uEye,ue);gl.uniform1f(u.uFogMul,.15);gl.uniform1f(u.uPass,0);
  let spin=wd.rules.shift==='still'||reduced?0:t*(wd.rules.shift==='restless'?.002:.0004);
  draw(wd.ultra,rigid([0,0,0],spin,0,[0,0,0]),worldForm*1.2,1,0);
  gl.clear(gl.DEPTH_BUFFER_BIT)
 }
 const outer=G.outer;
 if(outer&&!G.fx?.noOuter){
  let pc=outer.cam,pose={pos:add(pc.pos,mul(rot(cam.pos,pc.yaw),.06)),yaw:pc.yaw+cam.yaw,pitch:clamp(pc.pitch+cam.pitch,-1.535,1.535)},OB=basis(pose);
  glStream(outer.wd,pose.pos,2,now);
  gl.uniformMatrix4fv(u.uVP,false,viewProj(OB.R,OB.U,OB.Fw,.2,5200));gl.uniform3fv(u.uEye,pose.pos);gl.uniform1f(u.uFogMul,1.1);
  gl.uniform1f(u.uOuter,.34);gl.uniform1f(u.uPass,1);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  let ow=outer.wd;draw(ow.base,IDENT,1,2,0);
  for(let c of ow.near.values())if(c.mesh&&visible(apply(IDENT,c.mesh.c),c.mesh.r,pose.pos,OB,120))draw(c.mesh,IDENT,1,0,0);
  for(let c of ow.far.values())if(c.mesh&&visible(c.mesh.c,c.mesh.r,pose.pos,OB,1500))draw(c.mesh,IDENT,1,1,0);
  // The objects out there glow faintly where they were left.
  if(outer.items.length){
   let a=new Float32Array(outer.items.length*5);outer.items.forEach((o,i)=>a.set([...o.pos,.9*(o.scale||1),.26],i*5));
   let M=G.mote;gl.useProgram(M.p);gl.uniformMatrix4fv(M.u.uVP,false,viewProj(OB.R,OB.U,OB.Fw,.2,5200));gl.uniform3fv(M.u.uEye,pose.pos);
   gl.uniform1f(M.u.uWrap,0);gl.uniform1f(M.u.uPx,F*D*G.scale);gl.uniform3fv(M.u.uCol,[.75,.88,1]);gl.uniform1f(M.u.uTime,t);
   gl.bindVertexArray(G.glows);gl.bindBuffer(gl.ARRAY_BUFFER,G.glowBuf);gl.bufferData(gl.ARRAY_BUFFER,a,gl.DYNAMIC_DRAW);
   gl.disable(gl.DEPTH_TEST);gl.drawArrays(gl.POINTS,0,outer.items.length);gl.enable(gl.DEPTH_TEST);gl.useProgram(P.p)
  }
  gl.uniform1f(u.uOuter,0);gl.disable(gl.BLEND);gl.clear(gl.DEPTH_BUFFER_BIT)
 }
 gl.uniformMatrix4fv(u.uVP,false,VP);gl.uniform3fv(u.uEye,cam.pos);gl.uniform1f(u.uFogMul,1);
 G.ghost=wd.rules.surfaces==='ghost';gl.uniform1f(u.uSurf,surfacesMode[wd.rules.surfaces]||0);
 // Collect what can be seen this frame, with each cell's current place in the shifting environment.
 const items=[],fold=wd.fold,reps=fold?[-1,0,1]:[0];
 for(let i of reps)for(let j of reps)for(let k of reps){
  let off=fold?add(mul(cam.pos.map(x=>round(x/FOLD)),FOLD),[i*FOLD,j*FOLD,k*FOLD]):[0,0,0];
  let M=fold?rigid([0,0,0],0,0,off):IDENT;
  if(wd.base&&visible(add(wd.base.c,off),wd.base.r,cam.pos,B,1600))items.push([wd.base,M,worldForm,2,1,0]);
  for(let b of builds.values())if(b.mesh){let BM=fold?{R:b.M.R,s:b.M.s,t:add(b.M.t,off)}:b.M;if(visible(apply(BM,b.mesh.c),b.mesh.r*b.M.s,cam.pos,B,1600))items.push([b.mesh,BM,min(worldForm,(now-b.born)/900),2,1,b.id===buildSel?1:0])}
 }
 for(let c of wd.near.values()){
  if(!c.mesh)continue;let M=cellModel(c,wd,t);
  if(visible(apply(M,c.mesh.c),c.mesh.r,cam.pos,B,140))items.push([c.mesh,M,min(worldForm,(now-c.born)/1100),0,1,0])
 }
 for(let c of wd.far.values()){
  if(!c.mesh)continue;let M=cellModel(c,wd,t),f=min(worldForm,(now-c.born)/2600);
  if(c.dying)f=min(f,1-(now-c.dying)/2600);
  if(visible(apply(M,c.mesh.c),c.mesh.r,cam.pos,B,2100))items.push([c.mesh,M,f,1,1,0])
 }
 for(let e of G.ephemera){let f=e.dying?1-(now-e.dying)/1400:(now-e.born)/900;items.push([e.mesh,IDENT,f,2,1,0])}
 G.drawn=items;
 gl.uniform1f(u.uPass,0);
 if(!G.ghost)for(let it of items)draw(it[0],it[1],it[2],it[3],0,it[4],it[5]);
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);
 gl.uniform1f(u.uPass,2);for(let it of items)draw(it[0],it[1],it[2],it[3],2,it[4],it[5]);
 gl.uniform1f(u.uPass,1);
 items.sort((a,b)=>hypot(...sub(apply(b[1],b[0].c),cam.pos))-hypot(...sub(apply(a[1],a[0].c),cam.pos)));
 for(let it of items)draw(it[0],it[1],it[2],it[3],1,it[4],it[5]);
 // Dust in the air.
 let M=G.mote;gl.useProgram(M.p);gl.uniformMatrix4fv(M.u.uVP,false,VP);gl.uniform3fv(M.u.uEye,cam.pos);gl.uniform1f(M.u.uTime,t);
 gl.uniform1f(M.u.uDrift,{none:.066,falling:-.9,rising:.7}[wd.rules.gravity]??.066);gl.uniform1f(M.u.uWrap,1);gl.uniform1f(M.u.uPx,F*D*G.scale);
 gl.uniform3fv(M.u.uCol,pal.mote);gl.bindVertexArray(G.motes);gl.drawArrays(gl.POINTS,0,900);
 gl.depthMask(true);gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);
 if(G.msFbo){gl.bindFramebuffer(gl.READ_FRAMEBUFFER,G.msFbo);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,G.resFbo);gl.blitFramebuffer(0,0,G.w,G.h,0,0,G.w,G.h,gl.COLOR_BUFFER_BIT,gl.NEAREST)}
 glPost(now);
 for(let i=G.ephemera.length-1;i>=0;i--){let e=G.ephemera[i];if(e.dying&&now-e.dying>1500){glFree(e.mesh);G.ephemera.splice(i,1)}}
}

// The final image: the transition between realities, a cold vignette and grain against banding.
function glPost(now){
 const fx=G.fx,t=fx?clamp((now-fx.start)/fx.length):0,P=G.post,u=P.u;
 if(fx&&t>=1){G.fx=null;scene.style.opacity='';$('labels').style.opacity=''}
 const kind=G.fx?fx.kind:0;
 let haze=kind===1?(1-smoothstep(.28,.92,t))*4.2:kind===2?(1-smoothstep(.15,.6,t))*2:0;
 if(haze>.01||kind===3){gl.bindTexture(gl.TEXTURE_2D,G.resTex);gl.generateMipmap(gl.TEXTURE_2D)}
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,G.w,G.h);gl.useProgram(P.p);
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,G.resTex);gl.uniform1i(u.uScene,0);
 gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,G.oldTex);gl.uniform1i(u.uOld,1);gl.activeTexture(gl.TEXTURE0);
 let O=fx?[fx.ox/W,1-fx.oy/H]:[.5,.5],flash=0,R=.1;
 if(kind===1){flash=sin(PI*clamp(t/.62))*.55;R=mix(fx.size,1.7,smoothstep(0,.5,t))}
 else if(kind===2){flash=sin(PI*clamp((t-.42)/.58))*.5;R=mix(.35,fx.size*.6,clamp((t-.42)/.58))}
 gl.uniform1f(u.uKind,kind===1||kind===2?0:kind);gl.uniform1f(u.uT,t);gl.uniform1f(u.uHaze,haze);gl.uniform2fv(u.uO,O);
 gl.uniform1f(u.uFlash,flash);gl.uniform1f(u.uFlashR,R);gl.uniform1f(u.uAsp,W/H);gl.uniform3fv(u.uFlashCol,fx?.col||[.8,.9,1]);
 gl.uniform1f(u.uVig,G.pal.pano>.5?.55:.42);gl.uniform1f(u.uGrain,.022);gl.uniform1f(u.uTime,now/1000);
 gl.bindVertexArray(G.tri);gl.drawArrays(gl.TRIANGLES,0,3);
 if(kind===1||kind===2){
  let S=G.shard;gl.useProgram(S.p);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  gl.bindTexture(gl.TEXTURE_2D,G.oldTex);gl.uniform1i(S.u.uOld,0);
  gl.uniform2f(S.u.uRes,W,H);gl.uniform2f(S.u.uO,fx.ox,fx.oy);gl.uniform2f(S.u.uOuv,fx.ox/W,1-fx.oy/H);gl.uniform1f(S.u.uT,t);gl.uniform1f(S.u.uKind,kind);gl.uniform1f(S.u.uF,F);
  gl.uniform3fv(S.u.uEdgeCol,fx.col||[.8,.9,1]);gl.bindVertexArray(G.shards);gl.drawArrays(gl.TRIANGLES,0,fx.count);gl.disable(gl.BLEND)
 }
 if(G.fx){
  let ramp=kind===1?clamp((t-.74)/.26):kind===2?clamp((t-.5)/.4):kind===3?clamp((t-.25)/.5):t;
  scene.style.opacity=ramp;$('labels').style.opacity=ramp
 }
 gl.bindVertexArray(null)
}
function glCapture(){
 if(!G.resTex||G.lost)return false;
 gl.bindFramebuffer(gl.READ_FRAMEBUFFER,G.resFbo);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,G.oldFbo);
 gl.blitFramebuffer(0,0,G.w,G.h,0,0,G.w,G.h,gl.COLOR_BUFFER_BIT,gl.NEAREST);
 // The objects and the music ring are drawn on the overlay: fold them into the captured view.
 gl.bindTexture(gl.TEXTURE_2D,G.over);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,scene);
 gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
 gl.bindFramebuffer(gl.FRAMEBUFFER,G.oldFbo);gl.viewport(0,0,G.w,G.h);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
 gl.useProgram(G.copy.p);gl.activeTexture(gl.TEXTURE0);gl.uniform1i(G.copy.u.uTex,0);gl.bindVertexArray(G.tri);gl.drawArrays(gl.TRIANGLES,0,3);
 gl.disable(gl.BLEND);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
 gl.bindTexture(gl.TEXTURE_2D,G.oldTex);gl.generateMipmap(gl.TEXTURE_2D);gl.bindVertexArray(null);
 return true
}
// kind 1: enter (the view breaks from the object), 2: leave (collapse into the object), 3: jump, 4: crossfade.
function glShift(kind,x,y,length,col=[.8,.9,1],size=.1){
 if(!G||!glCapture())return;
 if(reduced)kind=4;
 let fx={kind,start:performance.now(),length:reduced?360:length,ox:x,oy:y,col,size,count:0};
 if(kind===1||kind===2){
  let pieces=fracture(x,y),data=[];
  for(let q of pieces){
   let n=q.p.length;
   for(let i=0;i<n;i++){
    let a=q.p[i],b=q.p[(i+1)%n];
    for(let [v,e] of [[q.m,0],[a,1],[b,1]])data.push(v[0],v[1],q.m[0],q.m[1],q.dir[0],q.dir[1],q.n,q.depth,q.spin,e)
   }
  }
  gl.bindBuffer(gl.ARRAY_BUFFER,G.shardBuf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.DYNAMIC_DRAW);fx.count=data.length/10
 }
 G.fx=fx;scene.style.opacity=0;$('labels').style.opacity=0
}

// Ray against the space: what you would land on, and what stands between you and an object.
function triHit(o,d,a,b,c){
 let e1=sub(b,a),e2=sub(c,a),p=cross(d,e2),det=dot(e1,p);if(abs(det)<1e-9)return -1;
 let inv=1/det,s=sub(o,a),u=dot(s,p)*inv;if(u<0||u>1)return -1;
 let q=cross(s,e1),v=dot(d,q)*inv;if(v<0||u+v>1)return -1;
 return dot(e2,q)*inv
}
function glRay(o,d,maxT=Infinity,solidOnly=true){
 let best={t:maxT,f:null,M:null,n:null};
 for(let it of G.drawn||[]){
  let [m,M]=it;if(!m||it[2]<.6)continue;
  let c=apply(M,m.c),r=m.r*M.s,oc=sub(c,o),along=dot(oc,d);
  if(along<-r||along-r>best.t||dot(oc,oc)-along*along>r*r)continue;
  let q=sub(o,M.t),lo=[0,1,2].map(j=>(M.R[0][j]*q[0]+M.R[1][j]*q[1]+M.R[2][j]*q[2])/M.s),ld=[0,1,2].map(j=>(M.R[0][j]*d[0]+M.R[1][j]*d[1]+M.R[2][j]*d[2])/M.s);
  for(let f of m.faces){
   if(solidOnly&&f.alpha<.6)continue;let p=f.p;
   for(let i=1;i<p.length-1;i++){
    let h=triHit(lo,ld,p[0],p[i],p[i+1]);
    if(h>.05&&h<best.t){let n=unit(cross(sub(p[i],p[0]),sub(p[i+1],p[0])));best={t:h,f,M,n:unit([0,1,2].map(k=>M.R[k][0]*n[0]+M.R[k][1]*n[1]+M.R[k][2]*n[2]))}}
   }
  }
 }
 return best.f?best:null
}
// Dynamic resolution: keep the frame rate on slower devices, sharpen again when there is room.
function glPace(dt){
 let f=G.frames;f.push(dt);if(f.length<45)return;
 let avg=f.reduce((a,b)=>a+b,0)/f.length;G.frames=[];
 let max=1,next=G.scale;
 if(avg>.024&&G.scale>.55)next=G.scale-.12;else if(avg<.0175&&G.scale<max)next=min(max,G.scale+.08);
 if(next!==G.scale){G.scale=+next.toFixed(2)}
}
