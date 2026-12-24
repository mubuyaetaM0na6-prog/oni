
'use strict';
const $=id=>document.getElementById(id);
const icons={
 private:'M6 10h12a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2ZM8 10V7a4 4 0 0 1 8 0v3M12 14v3',
 locked:'M6 10h12a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2ZM8 10V7a4 4 0 0 1 8 0M12 14v3',
 plus:'M12 4v16M4 12h16', close:'M6 6l12 12M6 18 18 6', help:'M8 8a4 4 0 0 1 8 .2c0 3-4 3.7-4 6.3M12 18.6v.2',
 wave:'M3 10v4M7.5 6v12M12 3v18M16.5 8v8M21 10v4',
 mute:'M3 10v4M7.5 8v8M12 5v14M16.5 9v6M21 10v4',
 expand:'M8 4H4v4M16 4h4v4M4 16v4h4M16 20h4v-4',shrink:'M9 3v6H3M15 3v6h6M9 21v-6H3M15 21v-6h6',
 return:'M9 5 3 11l6 6M4 11h11a6 6 0 0 1 6 6v2', upload:'M12 15V3m-5 5 5-5 5 5M4 14v6h16v-6',
 gem:'m12 2 8 9-8 11-8-11Z M4 11h16M12 2v20',note:'M5 3h14v13l-5 5H5zM14 21v-5h5M8 8h8M8 12h5',pin:'M12 22s7-7.4 7-13a7 7 0 0 0-14 0c0 5.6 7 13 7 13Zm-2.6-13a2.6 2.6 0 1 0 5.2 0 2.6 2.6 0 1 0-5.2 0',
 travel:'M12 2a10 10 0 1 1-.01 0ZM16 8l-2.2 5.8L8 16l2.2-5.8Z',download:'M12 4v12m-5-5 5 5 5-5M4 16v4h16v-4',
 edit:'m4 16 12-12a2.83 2.83 0 0 1 4 4L8 20l-5 1ZM14 6l4 4',group:'m9 15 6-6M6 4h4a2 2 0 0 1 2 2v3M4 6v4a2 2 0 0 0 2 2h3M12 15v3a2 2 0 0 0 2 2h4m2-2v-4a2 2 0 0 0-2-2h-3M4 4h2v2H4Zm14 14h2v2h-2Z',
 drag:'M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3',
 scroll:'M5 9a7 7 0 0 1 14 0v6a7 7 0 0 1-14 0ZM12 7v4',click:'m5 3 15 10-7 1-3 7ZM14 15l4 6',
 remove:'M4 6h16M9 6V3h6v3m-9 0 1 15h10l1-15M10 10v7m4-7v7',
 play:'M6 3v18l14-9Z',prev:'M19 5 9 12l10 7ZM6 5v14',next:'M5 5l10 7-10 7ZM18 5v14',pause:'M8 5v14m8-14v14',file:'M6 3h8l5 5v13H6ZM14 3v5h5',
 image:'M3 4h18v16H3ZM4 17l6-6 4 4 2-2 5 5M15 8h.1',video:'M3 6h12v12H3Zm12 4 6-4v12l-6-4',
 eye:'M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Zm7 0a3 3 0 1 0 6 0 3 3 0 1 0-6 0',rules:'M4 6h9m4 0h3M4 12h3m4 0h9M4 18h11m4 0h1M15 4v4M9 10v4M17 16v4',
 cube:'m12 3 8 4.5v9L12 21l-8-4.5v-9ZM12 12l8-4.5M12 12v9M12 12 4 7.5',turn:'M20 12a8 8 0 1 1-2.3-5.6M20 4v5h-5',
 bigger:'M4 14v6h6M20 10V4h-6M4 20l7-7M20 4l-7 7',smaller:'M10 4v6H4M14 20v-6h6M4 4l6 6M20 20l-6-6',copy:'M8 8h12v12H8ZM4 16V4h12',
 back2:'M15 5 8 12l7 7',movein:'M3 12h11m-4-4 4 4-4 4M14 4h6v16h-6',
};
function icon(k){return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[k]+'"/></svg>'}
function control(id,shape,title,fn,txt=''){
 const b=$(id);b.innerHTML=icon(shape)+txt;b.title=title;b.setAttribute('aria-label',title);b.onclick=fn;
}
const textures={};const texSrc={sky:'__ASSET_0__',stone:'__ASSET_1__',moon:'__ASSET_2__',glass:'__ASSET_3__',alpine:'__ASSET_4__',prism:'__ASSET_5__'};
const facets=[[[-0.91156,0.66944,-0.00796],[-0.54618,0.76152,0.65290],[0.21000,2.73000,0.12000],[-0.81754,0.42055,0.39341]],[[-0.57053,1.04322,-0.62232],[-0.91156,0.66944,-0.00796],[0.21000,2.73000,0.12000],[-0.85825,0.47865,-0.18521]],[[0.24746,1.22176,-0.84277],[-0.57053,1.04322,-0.62232],[0.21000,2.73000,0.12000],[-0.32556,0.50299,-0.80063]],[[0.82558,1.28232,-0.43602],[0.79200,1.25491,0.36136],[0.21000,2.73000,0.12000],[0.92604,0.37385,0.05185]],[[0.82558,1.28232,-0.43602],[0.24746,1.22176,-0.84277],[0.21000,2.73000,0.12000],[0.46929,0.48338,-0.73899]],[[0.86597,0.61363,0.86290],[0.79200,1.25491,0.36136],[0.21000,2.73000,0.12000],[0.83823,0.39265,0.37842]],[[0.86597,0.61363,0.86290],[0.17968,1.05873,0.81021],[0.21000,2.73000,0.12000],[0.17215,0.37335,0.91158]],[[-0.22744,0.22754,1.21475],[0.17968,1.05873,0.81021],[0.21000,2.73000,0.12000],[0.14310,0.37557,0.91568]],[[-0.22744,0.22754,1.21475],[-0.54618,0.76152,0.65290],[0.21000,2.73000,0.12000],[-0.56794,0.41119,0.71299]],[[-0.22744,0.22754,1.21475],[0.86597,0.61363,0.86290],[0.17968,1.05873,0.81021],[0.16610,0.36458,0.91624]],[[-0.88595,0.05643,0.64610],[-0.91156,0.66944,-0.00796],[-0.54618,0.76152,0.65290],[-0.82639,0.39435,0.40196]],[[-0.88595,0.05643,0.64610],[-0.22744,0.22754,1.21475],[-0.54618,0.76152,0.65290],[-0.66592,0.31437,0.67655]],[[-1.10267,-0.22867,-0.34707],[-0.57053,1.04322,-0.62232],[-0.91156,0.66944,-0.00796],[-0.89883,0.30873,-0.31111]],[[-1.10267,-0.22867,-0.34707],[-0.88595,0.05643,0.64610],[-0.91156,0.66944,-0.00796],[-0.97477,0.14256,0.17178]],[[-0.40477,0.01626,-1.16932],[0.24746,1.22176,-0.84277],[-0.57053,1.04322,-0.62232],[-0.31928,0.40484,-0.85683]],[[-0.40477,0.01626,-1.16932],[-1.10267,-0.22867,-0.34707],[-0.57053,1.04322,-0.62232],[-0.77567,0.19460,-0.60040]],[[0.67707,0.42988,-0.96415],[0.82558,1.28232,-0.43602],[0.24746,1.22176,-0.84277],[0.50199,0.39061,-0.77164]],[[0.67707,0.42988,-0.96415],[-0.40477,0.01626,-1.16932],[0.24746,1.22176,-0.84277],[0.10557,0.20638,-0.97276]],[[1.08233,0.47575,-0.23202],[0.82558,1.28232,-0.43602],[0.79200,1.25491,0.36136],[0.94788,0.31456,0.05073]],[[1.08233,0.47575,-0.23202],[0.86597,0.61363,0.86290],[0.79200,1.25491,0.36136],[0.95864,0.23553,0.15977]],[[1.08233,0.47575,-0.23202],[0.67707,0.42988,-0.96415],[0.82558,1.28232,-0.43602],[0.86082,0.15111,-0.48596]],[[0.42369,-0.45764,0.75072],[-0.22744,0.22754,1.21475],[0.86597,0.61363,0.86290],[0.37509,-0.24838,0.89309]],[[-0.29831,-0.94143,0.78550],[-0.88595,0.05643,0.64610],[-0.22744,0.22754,1.21475],[-0.59656,-0.24453,0.76441]],[[-0.29831,-0.94143,0.78550],[0.42369,-0.45764,0.75072],[-0.17000,-2.63000,-0.10000],[0.32247,-0.42028,0.84816]],[[-0.29831,-0.94143,0.78550],[0.42369,-0.45764,0.75072],[-0.22744,0.22754,1.21475],[0.27509,-0.34605,0.89698]],[[-0.85814,-1.14775,0.17369],[-1.10267,-0.22867,-0.34707],[-0.17000,-2.63000,-0.10000],[-0.89721,-0.37283,-0.23669]],[[-0.85814,-1.14775,0.17369],[-1.10267,-0.22867,-0.34707],[-0.88595,0.05643,0.64610],[-0.96260,-0.11792,0.24390]],[[-0.85814,-1.14775,0.17369],[-0.29831,-0.94143,0.78550],[-0.17000,-2.63000,-0.10000],[-0.60173,-0.40632,0.68762]],[[-0.85814,-1.14775,0.17369],[-0.29831,-0.94143,0.78550],[-0.88595,0.05643,0.64610],[-0.65583,-0.28878,0.69749]],[[-0.79976,-0.74984,-0.49995],[-1.10267,-0.22867,-0.34707],[-0.17000,-2.63000,-0.10000],[-0.83652,-0.36679,-0.40706]],[[-0.79976,-0.74984,-0.49995],[-0.40477,0.01626,-1.16932],[-0.17000,-2.63000,-0.10000],[-0.57485,-0.34989,-0.73968]],[[-0.79976,-0.74984,-0.49995],[-0.40477,0.01626,-1.16932],[-1.10267,-0.22867,-0.34707],[-0.71129,-0.21732,-0.66846]],[[0.04739,-0.49577,-0.93780],[-0.40477,0.01626,-1.16932],[-0.17000,-2.63000,-0.10000],[0.05613,-0.36978,-0.92742]],[[0.04739,-0.49577,-0.93780],[0.67707,0.42988,-0.96415],[-0.17000,-2.63000,-0.10000],[0.49688,-0.36049,-0.78940]],[[0.04739,-0.49577,-0.93780],[0.67707,0.42988,-0.96415],[-0.40477,0.01626,-1.16932],[0.25623,-0.20123,-0.94544]],[[0.65270,-0.25676,-0.53887],[0.67707,0.42988,-0.96415],[-0.17000,-2.63000,-0.10000],[0.75755,-0.36295,-0.54257]],[[0.65270,-0.25676,-0.53887],[1.08233,0.47575,-0.23202],[0.67707,0.42988,-0.96415],[0.84087,-0.30625,-0.44626]],[[0.88483,-0.44611,0.13733],[1.08233,0.47575,-0.23202],[0.86597,0.61363,0.86290],[0.97026,-0.12476,0.20744]],[[0.88483,-0.44611,0.13733],[0.42369,-0.45764,0.75072],[-0.17000,-2.63000,-0.10000],[0.73186,-0.41245,0.54246]],[[0.88483,-0.44611,0.13733],[0.42369,-0.45764,0.75072],[0.86597,0.61363,0.86290],[0.74699,-0.36649,0.55470]],[[0.88483,-0.44611,0.13733],[0.65270,-0.25676,-0.53887],[-0.17000,-2.63000,-0.10000],[0.84432,-0.36520,-0.39211]],[[0.88483,-0.44611,0.13733],[0.65270,-0.25676,-0.53887],[1.08233,0.47575,-0.23202],[0.85644,-0.33935,-0.38904]]];


// All world coordinates are right/up/forward. Project after transforming into camera space.
const {PI,sin,cos,atan2,sqrt,hypot,abs,min,max,round,floor,pow,exp}=Math,TAU=PI*2;
const clamp=(x,a=0,b=1)=>max(a,min(b,x)),mix=(a,b,t)=>a+(b-a)*t;
function generator(s){return ()=>((s=Math.imul(1664525,s)+1013904223|0)>>>0)/4294967296}
function hash(s){let n=921;for(const c of s)n=(Math.imul(n,31)+c.charCodeAt(0))|0;return n}
const add=(u,v)=>[u[0]+v[0],u[1]+v[1],u[2]+v[2]],sub=(u,v)=>[u[0]-v[0],u[1]-v[1],u[2]-v[2]],mul=(u,k)=>[u[0]*k,u[1]*k,u[2]*k];
const unit=u=>mul(u,1/(hypot(...u)||1)),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
function rot([x,y,z],a=0,b=0,c=0){
 let X=x*cos(a)+z*sin(a),Z=z*cos(a)-x*sin(a),Y=y*cos(b)-Z*sin(b);
 return [X*cos(c)-Y*sin(c),X*sin(c)+Y*cos(c),Z*cos(b)+y*sin(b)]
}
// The GPU draws the world when it can; the canvas then carries only the objects in front of it.
const glc=document.createElement('canvas');glc.id='world';glc.setAttribute('aria-hidden','true');
let gl=null;
try{if(!/[?&]flat\b/.test(location.search))gl=glc.getContext('webgl2',{antialias:false,alpha:false,depth:false,stencil:false,preserveDrawingBuffer:false,powerPreference:'high-performance'})}catch{}
const scene=$('scene'), ctx=scene.getContext('2d',{alpha:!!gl});
const smoothstep=(a,b,x)=>{let t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
function surface(w,h){let c=document.createElement('canvas');c.width=w;c.height=h;return c}
let quick=false,refineAt=0;
let W,H,F,D,halfX,halfY,c=ctx,time=0,prev=0,dirty=true,cache=surface(1,1),under=cache.getContext('2d');
let cam,forward,right,up,world,space,ghost=null,buildings=[],chunks=new Map(),dust=[],stars=[],projections=[],screenItems=[];
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
const origin=()=>({pos:[0,0,0],yaw:0,pitch:0});
function orient(){
 let s=sin(cam.yaw),t=cos(cam.yaw),p=sin(cam.pitch),q=cos(cam.pitch);
 right=[t,0,-s];up=[-s*p,q,-t*p];forward=[s*q,p,t*q]
}
function camera(p){let u=sub(p,cam.pos);return [dot(u,right),dot(u,up),dot(u,forward)]}
function project([x,y,z]){let k=F/z;return [halfX+k*x,halfY-k*y,z]}
function ray(x,y,d){return add(cam.pos,add(mul(forward,d),add(mul(right,(x-halfX)*d/F),mul(up,(halfY-y)*d/F))))}
function clip(points){
 let arr=[],a=points[points.length-1];
 for(let b of points){
  if((a[2]>.16)!=(b[2]>.16)){let k=(.16-a[2])/(b[2]-a[2]);arr.push([mix(a[0],b[0],k),mix(a[1],b[1],k),.16])}
  if(b[2]>.16)arr.push(b);a=b
 }return arr
}
function resize(){
 W=innerWidth;H=innerHeight;D=min(devicePixelRatio||1,1.65,2000/max(W,H));halfX=W*.5;halfY=H*.5;
 F=min(.965*H,.715*W);
 scene.width=cache.width=round(W*D);scene.height=cache.height=round(H*D);
 ctx.setTransform(D,0,0,D,0,0);under.setTransform(D,0,0,D,0,0);dirty=true
}
function path(ps){c.beginPath();c.moveTo(ps[0][0],ps[0][1]);for(let i=1;i<ps.length;i++)c.lineTo(ps[i][0],ps[i][1]);c.closePath()}
function stroke(col,w=1){c.strokeStyle=col;c.lineWidth=w;c.stroke()}
function line(x,y,X,Y,color,width=1){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);stroke(color,width)}
function oval(x,y,rx,ry,tilt=0){c.beginPath();c.ellipse(x,y,rx,ry,tilt,0,TAU)}
function halo(x,y,r,col,a=1,h=r){
 if(r<.05||h<.05)return;
 c.save();c.translate(x,y);c.scale(r,h);
 let g=c.createRadialGradient(0,0,0,0,0,1);
 for(let [o,v] of [[0,1],[.12,.7],[.32,.34],[.58,.12],[1,0]])g.addColorStop(o,'rgba('+col+','+(a*v)+')');
 c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore();
}
function sparkle(x,y,r,a,col='181,222,255'){
 c.save();c.globalCompositeOperation='lighter';halo(x,y,10*r,col,.22*a);halo(x,y,2*r,col,a);
 if(r>1.35){halo(x,y,r*9,col,a*.52,.8);halo(x,y,.72,col,a*.54,r*6)}
 c.restore();
}
function rgb(r,g,b,a=1){return 'rgba('+round(r)+','+round(g)+','+round(b)+','+a+')'}
function grad(x,y,X,Y,...stops){let g=c.createLinearGradient(x,y,X,Y);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));return g}
function fill(s){c.fillStyle=s;c.fill()}
function tileStars(){
 let r=generator(288);
 for(let i=0;i<28000;i++){
  let a=TAU*r(),y=r()*2-1,l=sqrt(1-y*y);
  stars.push([sin(a)*l,y,cos(a)*l,r(),r()]);
 }
 for(let i=0;i<420;i++)dust.push([r()*66,r()*66,r()*66,r(),r()])
}
function sky(){
 c.fillStyle='#030710';c.fillRect(0,0,W,H);
 let w=max(W,F*2.46),h=w*.625;
 let dx=-((cam.yaw+PI)%TAU+TAU)%TAU*w/TAU+w*.5;
 let y=halfY-h*.5+cam.pitch*h*.49;
 c.save();c.globalAlpha=.83;
 
 for(let i=-1;i<=1;i++){
  let x=halfX-w*.5+dx+w*i;
  if(x>W||x+w<0)continue;
  c.drawImage(tinted||textures.sky,x,y,w+1,h)
 }
 c.restore();
 let width=w*.18;
 for(let i=-1;i<=1;i++){
  let x=halfX-w*.5+dx+w*i;
  if(x+width>0&&x-width<W){
   c.fillStyle=grad(x-width,0,x+width,0,'#03071000','#040910','#03071000');c.fillRect(x-width,0,width*2,H)
  }
 }
 c.fillStyle=grad(0,y,0,y+h,'#040812','#05061000','#05061000','#05061000','#05061000','#05061000','#040812');
 c.fillRect(0,y,W,h);
 for(let s of stars){
  let z=dot(s,forward);if(z<.12)continue;
  let x=halfX+F*dot(s,right)/z,y=halfY-F*dot(s,up)/z;
  if(x<0||y<0||x>W||y>H)continue;
  let a=.16+.78*s[4],r=.44+pow(s[3],6)*1.53;
  if(s[3]>(quick?.998:.988))sparkle(x,y,r*.85,a*.74);
  c.fillStyle=s[4]>.6?'#f8fcff':'#b7d9ff';c.globalAlpha=a;c.fillRect(x,y,r,r);c.globalAlpha=1
 }
}
// Individual faces have their own frost, edge and material response.
let batch=buildings,looseId=0;
function face(p,tone,shine=0,kind=0,alpha=1,seed=0){batch.push({p,tone,shine,kind,alpha,seed,loose:looseId,mid:mul(p.reduce(add,[0,0,0]),1/p.length)})}
function monolith(pos,w,h,d,yaw,lean,r,light=1,alpha=1){
 let tx=(x,y,z)=>add(pos,rot([w*x,h*y,d*z],yaw,.06,lean));
 let L=-.4-r()*.17,R=.42+r()*.19;
 let pt=[tx(L,-.5,-.5),tx(-.5,.5-r()*.21,-.45),tx(.07,.56,-.52),tx(.5,.46,-.51),tx(R,-.35-r()*.11,-.53),tx(-.17,-.53,-.48)];
 let back=pt.map(p=>add(p,rot([0,0,d],yaw,.06,lean)));
 let seed=r()*31;
 face(back,.055*light,.3,0,alpha,seed);
 for(let i=0;i<6;i++) {
  let j=(i+1)%6;
  face([pt[i],pt[j],back[j],back[i]],([.24,.6,.71,.21,.05,.13][i]+.11*r())*light,.4+r()*.55,0,alpha,seed+i)
 }
 face(pt,(.027+r()*.115)*light,.22+.22*r(),0,alpha,seed);
 if(alpha>.79&&w>1.1){
  for(let i=0;i<5;i++){
   let u=r()*.88+.03,l=.035+r()*.42,v=r()*.052+.004;
   let f=(j,k)=>tx(j-.5,k-.5,-.55);
   let a=r()*(.9-l);
   face([f(u,a),f(u+.006,a+l),f(u+v,a+l*.7),f(u+v*.6,a+.025)],(.22+r()*.25)*light,r()*.6,2,r()*.6+.22,r())
  }
 }
}
function sliver(pos,s,a,r,gloss=1){
 let tx=(x,y,z)=>add(pos,rot([x*s,y*s,z*s],a*.7,r()*0.07,a));
 let p=[tx(-.25,.11,0),tx(.09,1.32,.14),tx(.28,.05,.04),tx(.04,-.51,0),tx(.11,.31,-.25)];
 let b=.09+r()*.2;looseId=.03+abs(pos[0]*12.9898+pos[1]*78.233+pos[2]*37.719)%.94;
 for(let i=0;i<4;i++)face([p[i],p[(i+1)%4],p[4]],gloss*(i==1?b+ .47:b*r()),.53*r(),2,.93,r()*6);
 looseId=0
}
function arch(pos,radius,thick,depth,angles,r,sections,lit=1,seg=21){
 let trans=(a,rr,z)=>add(pos,rot([cos(a)*rr,sin(a)*rr,z],...angles));
 for(let [a,b] of sections){
  let n=max(4,Math.ceil((b-a)*seg));
  for(let i=0;i<n;i++){
   let u=mix(a,b,i/n),v=mix(a,b,(i+1)/n)+.0005;
   let p=(s,l,t)=>trans(s,radius+thick*l,depth*t);
   let A=p(u,0,0),B=p(v,0,0),C=p(v,1,0),E=p(u,1,0);
   let k=.5+.5*cos(2.7*v-.4);
   face([A,B,C,E],(.095+k*.23)*lit,.07,3,.98,u);
   face([A,B,p(v,0,1),p(u,0,1)],(.19+.38*k)*lit,.11,3,.96,u);
   face([C,E,p(u,1,1),p(v,1,1)],(.09+.12*k)*lit,.1,3,1,u);
   face([A,B,p(v,.02,-.01),p(u,.02,-.01)],(.84+.16*k)*lit,.66,2,.78,u);
   if(!i||i===n-1){let t=i===0?u:v;face([p(t,0,0),p(t,1,0),p(t,1,1),p(t,0,1)],.49,.69,2,1,t)}
  }
 }
}
function island(pos,s,r,tilt=0){
 
 let pts=[],n=24;
 for(let i=0;i<n;i++){
  let a=TAU*i/n,l=.76+r()*.41;
  pts.push([cos(a)*s*l,.14*s*(r()-.5)*.35+tilt*s*cos(a),sin(a)*s*l*.77])
 }
 for(let i=0;i<n;i++){
  let a=pts[i],b=pts[(i+1)%n],q=mul(unit(add(a,b)),s*(r()*.06+.007)),y=(r()-.5)*s*.025;
  q=add(q,add(pos,[0,y,0]));
  let A=add(q,a),B=add(q,b),C=add(q,mul(a,.12)),E=add(q,mul(b,.12));
  let M=add(q,[a[0]*.92,-s*(.12+r()*.15),a[2]*.94]),N=add(q,[b[0]*.81,-s*(.09+r()*.13),b[2]*.91]);
  let k=r();
  face([A,B,E,C],.215+.4*k,.38*k,1,.96,k);
  face([B,A,M],.045+.15*r(),.27*k,0,1,k);
  face([B,M,N],.07+.11*k,.17*k,0,1,k+3);
  face([N,M,add(pos,[0,-s*.38,0])],.055,.1,0,1,k);
  if(i%3===1)sliver(add(M,[0,-r()*.81,0]),s*(.08+r()*.12),3.3+r(),r,.6)
 }
}
// A thin plate with a broken, asymmetric outline. Ghostly plates lose parts of their surface.
function platform(pos,size,r,tilt=0,ghost=false){
 let n=7+floor(r()*5),stretch=1.1+r()*.9,yaw=r()*TAU,pts=[];
 for(let i=0;i<n;i++){
  let a=TAU*(i+r()*.6)/n,l=(r()<.25?.42:.7)+r()*.35;
  pts.push(rot([cos(a)*size*l*stretch*.5,0,sin(a)*size*l*.5],yaw,tilt,0))
 }
 let down=[0,-size*(.025+r()*.03),0];
 for(let i=0;i<n;i++){
  let A=add(pos,pts[i]),B=add(pos,pts[(i+1)%n]),k=r(),fade=ghost&&r()<.5?.2+r()*.3:.95;
  face([pos,A,B],.18+.35*k,.32*k,1,fade,k);
  face([A,B,add(B,down),add(A,down)],.32+.3*r(),.55+r()*.4,0,min(1,fade+.1),k);
  face([add(pos,down),add(B,down),add(A,down)],.04+.05*r(),.1,0,fade,k)
 }
}
// Slabs stepping through the void, turning as they rise.
function stair(p,step,n,r){
 let a=r()*TAU,turn=(r()-.5)*.5,rise=step*(.35+r()*.25),pos=p;
 for(let i=0;i<n;i++){
  monolith(pos,step*(1.4+r()*.6),step*.22,step*(.7+r()*.3),a,0,r,1.05,.95);
  a+=turn;pos=add(pos,[sin(a)*step*1.1,rise,cos(a)*step*1.1])
 }
}
function spires(p,r){
 for(let m=0;m<5;m++)monolith(add(p,[r()*14-7,r()*6-3,r()*14-7]),.25+r()*.6,14+r()*30,.25+r()*.6,r()*2,(r()-.5)*.2,r,1.2)
}
// Colossal forms on a coarse grid, seen from far off through fog.
function megastructure(p,r){
 let t=r(),s=.6+r()*1.4;
 if(t<.24){
  monolith(p,(18+r()*30)*s,(160+r()*260)*s,(14+r()*26)*s,r()*TAU,(r()-.5)*.25,r,1.1,.95);
  for(let i=0;i<3;i++)monolith(add(p,[(r()-.5)*120*s,(r()-.5)*160*s,(r()-.5)*120*s]),(5+r()*12)*s,(40+r()*120)*s,(5+r()*10)*s,r()*TAU,(r()-.5)*.5,r,1,.9)
 }else if(t<.42){
  arch(p,(90+r()*140)*s,(4+r()*8)*s,(6+r()*14)*s,[r()*PI,r()*.8,r()*PI],r,[[0,2.6+r()*.8],[3.6,5.9+r()*.3]],1,4)
 }else if(t<.66){
  let n=1+floor(r()*3);
  for(let i=0;i<n;i++)platform(add(p,[(r()-.5)*60*s,i*(38+r()*40)*s,(r()-.5)*60*s]),(70+r()*110)*s,r,(r()-.5)*.3,r()<.35)
 }else if(t<.84){
  for(let i=0;i<7;i++)monolith(add(p,[(r()-.5)*220*s,(r()-.5)*90*s,(r()-.5)*220*s]),(10+r()*30)*s,(30+r()*90)*s,(4+r()*12)*s,r()*TAU,(r()-.5)*.8,r,1,.92)
 }else stair(p,(10+r()*14)*s,14+floor(r()*10),r)
}
const farChunks=new Map();let farLayout='';
function distant(){
 if(farLayout!==layout){farChunks.clear();farLayout=layout}
 const S=420,bins=cam.pos.map(x=>round(x/S)),keep=new Set();
 for(let i=-2;i<=2;i++)for(let j=-1;j<=1;j++)for(let k=-2;k<=2;k++){
  let g=add(bins,[i,j,k]),key=g.join('.');keep.add(key);if(farChunks.has(key))continue;
  let r=generator(hash(layout+'far'+key)),p=add(mul(g,S),[r()*260-130,r()*200-100,r()*260-130]);
  let arr=[];batch=arr;farChunks.set(key,{arr,p});
  if(hypot(...p)<260||r()<.3)continue;
  megastructure(p,r);for(let f of arr)f.far=1
 }
 for(let k of farChunks.keys())if(!keep.has(k))farChunks.delete(k);
 batch=buildings
}
function originScene(){
 let r=generator(827);
 arch([1.65,.12,36],12.8,1.32,1.34,[-.59,.26,.27],r,[[.09,.66],[.685,1.37],[1.39,1.83],[2.03,2.92],[3.01,3.5],[3.84,4.29],[4.71,5.31],[5.34,5.92]],.91);
 arch([1.65,.12,36],12.42,.09,.11,[-.59,.26,.27],r,[[.4,1.27],[1.81,3.66],[4.5,5.71]],1.1);
 arch([1.65,.12,36],14.56,.18,.28,[-.59,.26,.27],r,[[1.04,1.69],[2.29,2.85],[3.87,5.88]],.8);
 for(let k of [
 [-17.4,4.5,28,4.6,16,3.3,.59,-.19],[-15.1,7.6,28,1.15,12,1.45,.42,-.19],[-22,-4,31,2.6,15,4,.13,-.23],
 [-20.6,8.5,22,4,16,4,.4,-.1],[22.4,2.3,33,5.3,18.5,4.3,-.75,.24],[20.1,1,33.1,1.4,16,2,-.67,.24],[26.8,6.8,34,2.1,21,3,-.62,.31],
 [-4.35,-5,28,1.25,5,.67,-.4,-.06],[10.1,7.6,34,.94,5,1,.39,-.32],
 [-11,5.2,39,1.33,4.2,1,-.66,-.46],[15.6,-7.1,27,1.5,8.7,2,-.49,.25],
 [-8,9.5,60,.67,6.7,3,.56,.07],[29,-8.1,56,1.4,9,3,-.05,-.1],[-28,-9,56,1.3,8,2,.1,.17],
 [-3,19,30,17,5.1,7,.61,.21],[-1,17.2,30,12,.39,6,.61,.22]
 ])monolith(k.slice(0,3),...k.slice(3),r,1.08);
 island([.17,-3.97,16.6],5.2,r,.021);
 for(let i=0;i<8;i++){
  let x=-11.2+r()*3.4,y=-6+r()*1.1,z=17+r()*4;
  monolith([x,y,z],2.6+r()*4,.075+r()*.4,.88+r()*2,-.39,-.28,r,.85,.76)
 }
 island([14.9,-6.3,21.8],3.8,r,.35);
 island([9.9,-2.7,47],3,r);island([-19,-8,39],6,r,.17);
 for(let i=0;i<127;i++){
  let z=13+45*r(),x=(r()-.5)*1.8,y=(r()-.5)*1.12;
  if(hypot(x,y)<.24||abs(abs(x)-.43)<.14&&abs(y)<.15)continue;
  let s=(.004+.046*pow(r(),3))*z;
  sliver([x*z,y*z,z],s,TAU*r(),r,.65+r()*.63)
 }
}
let tinted,layout;
function startSpace(structuresOnly=false){
 tinted=null;layout=space.layout||world;
 if(space.color&&!structuresOnly&&!G){
  tinted=surface(1600,1000);
  let t=tinted.getContext('2d');
  t.filter='hue-rotate('+space.color+'deg) saturate(.78)';t.drawImage(textures.sky,0,0,1600,1000)
 }
 chunks.clear();
 buildings=G?[]:structuresOf(layout,generator(hash(layout))).concat(G?[]:buildFacesAll(space));batch=buildings;
 dirty=true
}
// The fixed structures of a space: its landmarks, which every visit finds in the same place.
function structuresOf(name,r){
 let arr=[];batch=arr;
 if(name==='root'){
  originScene();
  // A corridor of thin suspended planes, open along the viewing axis.
  for(let i=0;i<24;i++){
   let s=i%2?1:-1, z=11+r()*37;
   monolith([124+s*(8+5*r()),(r()-.5)*17,z],.13+r()*.76,7+16*r(),.7+r(),r()*.4-.2,-s*(.12+r()*.3),r,1.32,.81)
  }
  for(let i=0;i<10;i++){
   let s=i%2?1:-1;
   monolith([124+r()*14-7,1+s*(7+r()*6),17+r()*25],.29+r()*.52,6+r()*19,.6+r(),r()*.5,1.41,r,1,.9)
  }
  for(let i=0;i<80;i++)sliver([124+r()*22-11,r()*16-7,12+r()*21],.04+r()*.45,r()*.91-.44,r,1.47);
  // Structures to discover behind and beside the starting camera.
  arch([-2,2,-40],14,1.22,2,[.84,.54,.44],r,[[0,1.27],[1.58,3.88],[4.4,5.45]],.8);
  island([-7,-5,-24],7,r,.15);
  for(let i=0;i<12;i++)monolith([(i%2?1:-1)*(28+r()*18),r()*31-12,-26+r()*36],1+r()*4,6+r()*17,1+r()*3,r()*2,.16+r()*.7,r,1,.91);
  for(let i=0;i<95;i++)sliver([(r()-.5)*79,r()*41-20,-44+r()*40],.25+r()*.89,r()*6,r);
 
  for(let i=0;i<4;i++)arch([-101,3,61+9*i],8+2*i,.59,1.3,[.35,.1,.9*i],r,[[0,2.7],[3,5.98]],1.2);
 }else{
  if(name==='memory'){
   for(let i=0;i<9;i++)island([(r()-.5)*55,-5-r()*4,r()*32+12],1+r()*5,r,.05);
   arch([-12,2,44],17,.26,.5,[.46,1.05,.45],r,[[0,2.3],[2.7,5.96]],1.4)
  }else if(name==='prism'){
   for(let i=0;i<17;i++){
    let dir=i%2?1:-1;
    monolith([dir*(9+r()*18),r()*16-8,14+r()*21],.25+r()*2,11+11*r(),1.3,r()*2,.69,r,1.33,.7)
   }
   arch([0,0,45],10,.38,.5,[0,0,.2],r,[[.1,2.85],[3.2,5.89]])
  }else{
   for(let i=0;i<4;i++)arch([0,0,28+i*9],9+2*i,.26+r()*.58,.82,[r()-.5,r()*.65,.7*i],r,[[.15,2.59],[3.3,5.41]],1);
  }
  for(let i=0;i<52;i++)sliver([(r()-.5)*43,(r()-.5)*24,12+r()*25],.09+r()*.56,r()*6,r)
 }
 if(name!=='root')signature(name,r);
 batch=buildings;return arr
}
// Every other space gets one structure that makes it itself.
function signature(name,r){
 let t=abs(hash('sig/'+name))%5,q=generator(hash('sig/'+name));
 if(t===0)arch([0,4,70],48+q()*20,2.4,3,[q()*.3,.05,q()*.4],q,[[0,1.9],[2.25,4.3],[4.55,6.1]],1.05,9);
 else if(t===1)for(let i=0;i<9;i++)monolith([(q()-.5)*14,-30+i*9,62+q()*6],10+q()*8,.9,7+q()*5,q()*.4+i*.21,0,q,1.1,1);
 else if(t===2)for(let i=0;i<6;i++)platform([(q()-.5)*70,-14-q()*10,20+q()*60],12+q()*18,q,(q()-.5)*.25,q()<.4);
 else if(t===3)stair([-6,-8,24],2.4,22,q);
 else for(let i=0;i<14;i++){let a=i/14*TAU;monolith([sin(a)*58,-4+q()*8,cos(a)*58+20],1.2+q()*1.5,30+q()*40,1.2+q()*1.5,a,(q()-.5)*.1,q,1.15,1)}
}
// Stream deterministic 3D cells around the eye. Distant structures fade before eviction.
function adjacent(){
 const bins=cam.pos.map(x=>round(x/54)),keep=new Set();
 for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)for(let k=-2;k<=2;k++){
  let g=add(bins,[i,j,k]),key=g.join('.');
  if(dot(g,g)<3)continue;
  keep.add(key);if(chunks.has(key))continue;
  let r=generator(hash(layout+key)),p=add(mul(g,54),[r()*31-15,r()*31-15,r()*31-15]);
  let arr=[];batch=arr;chunks.set(key,{arr,p});
  if(layout==='root'&&(hypot(...sub(p,[124,0,0]))<35||hypot(...sub(p,[-101,4,40]))<32))continue;
 
  nearCell(p,r)
 }
 for(let k of chunks.keys())if(!keep.has(k))chunks.delete(k);
 batch=buildings
}

function nearCell(p,r){
 // On the GPU the space is seen much farther: leave more of it open.
 let type=r();if(G&&r()<.3)type=.95;
 if(type<.13)arch(p,6+r()*12,.48+r(),1,[r()*3,r()*2,r()*3],r,[[0,1.88],[2.2,4.88]],.88);
 else if(type<.33)for(let m=0;m<4;m++)monolith(add(p,[r()*11-5,r()*16-8,r()*9-4]),1+r()*3,4+r()*19,r()*2+.5,r()*2,r()-.5,r);
 else if(type<.43)island(p,3+r()*5,r,r()*.35-.15);
 else if(type<.62){platform(p,8+r()*16,r,(r()-.5)*.4,r()<.3);if(r()<.5)platform(add(p,[r()*20-10,6+r()*8,r()*20-10]),4+r()*8,r,(r()-.5)*.5,r()<.4)}
 else if(type<.72)arch(p,4+r()*7,.18+r()*.3,.4+r()*.6,[r()*3,r()*2,r()*3],r,[[0,TAU-.35-r()*.8]],1.1);
 else if(type<.82)spires(p,r);
 else if(type<.9)stair(p,1.6+r()*1.6,8+floor(r()*8),r);
 for(let m=0;m<12;m++)sliver(add(p,[r()*36-18,r()*36-18,r()*34-17]),.24+r()*2,r()*7,r)
}
function gather(list,queue,lim=108){
 for(let f of list){
  let q=camera(f.mid),z=q[2];
  if(z>lim||z< -12-(lim>200?220:0)||abs(q[0])>(z+16)*halfX/F+15||abs(q[1])>(z+16)*halfY/F+15)continue;
  let p=f.p.map(camera);
  if(p.some(t=>t[2]<=.16))p=clip(p);
  if(p.length<3)continue;
  let pts=p.map(project),x=Infinity,y=Infinity,R=-Infinity,B=-Infinity;
  for(let t of pts){x=min(x,t[0]);R=max(R,t[0]);y=min(y,t[1]);B=max(B,t[1])}
  if(x>=W||R<0||y>=H||B<0||(B-y)*(R-x)<.19)continue;
  queue.push({z,pts,x,y,w:R-x,h:B-y,f})
 }
}
function paint(q){
 const {z,pts:p,x,y,w,h,f}=q;
 let fog,v=f.tone,edge=f.shine,a;
 if(f.far){fog=clamp((z-50)/850);a=f.alpha*(.92-.74*fog)*clamp((1400-z)/380)}
 else{fog=clamp((z-13)/68);a=f.alpha*(1-.74*fog**1.18)*clamp((108-z)/36)}
 if(a<.01)return;
 let b=v*154+5,m=5+fog*23;
 function tone(i){return rgb(m*.54+b*i*.62,m*.84+b*i*.79,m*1.5+b*i*1.11)}
 c.globalAlpha=a;path(p);
 if(f.kind===1){
  let d=.24+.67*pow(f.seed,2);
  fill(grad(x,y,x+w*.32,y+h,tone(1.25*d),tone(.48*d),tone(.72*d),tone(.19*d)));
 }else if(f.kind===3)fill(tone(.78));
 else if(f.kind===2||max(w,h)<30)fill(tone(1));
 else fill(grad(x,y,x+w*.51,y+h,tone(1.41),tone(.46),tone(.85),tone(.22)));
 if((f.kind===0||f.kind===1)&&max(w,h)>(quick?138:30)&&min(w,h)>3&&w*h<14*W*H){
  c.save();c.clip();c.globalCompositeOperation=quick?'source-over':'overlay';c.globalAlpha=a*(quick?.095:.94);
  let off=((f.seed*170)%180+180)%180;
  c.drawImage(textures.stone,off,off*.34,398,490,x,y,w,h);
  c.globalCompositeOperation='screen';c.globalAlpha=a*(f.kind===1?.32:.02+v*.12);
  if(!quick)c.drawImage(textures.glass,off,off,220,260,x,y,w,max(h,1));
  c.restore();
 }
 if(edge>.05){
  c.globalAlpha=a*edge*.69;
  stroke(f.kind===1?'#b3dcff':'#b2d3ef',f.kind===3?.36:.59);
  if(!quick&&max(w,h)>50&&edge>.21&&f.kind!==3)line(p[0][0],p[0][1],p[1][0],p[1][1],grad(p[0][0],p[0][1],p[1][0],p[1][1],'#9dccff00','#dbf3ff','#8aafff13'),1.03)
 }
 c.globalAlpha=1;
}
function backdrop(){
 c=under;sky();if(outerScene)drawOuter();adjacent();let q=[];gather(buildings,q);
 for(let cell of chunks.values()){let a=camera(cell.p),z=a[2];if(z> -29&&z<128&&abs(a[0])<halfX/F*z+43&&abs(a[1])<halfY/F*z+43)gather(cell.arr,q)}
 distant();
 for(let cell of farChunks.values()){let a=camera(cell.p),z=a[2];if(z> -520&&z<1750&&abs(a[0])<halfX/F*max(z,0)+620&&abs(a[1])<halfY/F*max(z,0)+620)gather(cell.arr,q,1400)}
 projections=q.sort((a,b)=>b.z-a.z);for(let f of projections)paint(f);
 if(layout==='root'){
  let p=camera([0,-3.86,16.4]);if(p[2]>1){
   let [x,y,z]=project(p),k=F/z;
   c.save();c.globalCompositeOperation='lighter';
   halo(x,y,4*k,'88,156,232',.49,k*.72);halo(x,y,1.7*k,'166,228,255',.66,k*.12);halo(x,y-.6*k,.73*k,'132,215,255',.24,1.37*k);c.restore()
  }
 }
 c=ctx;dirty=false
}
function motes(){
 for(let [x,y,z,l,v] of dust){
  let h=[x,y+.066*time,z].map((s,i)=>((s-cam.pos[i])%66+66)%66-33);
  let a=dot(h,forward);if(a<.8)continue;
  let xx=halfX+dot(h,right)*F/a, yy=halfY-dot(h,up)*F/a;
  if(xx<-6||yy<-6||xx>W+6||yy>H+6)continue;
  let opa=clamp((33-hypot(...h))/7)*(.66+.28*sin(v*65+time*.7));
  let radius=min(4,F*(.012+l*l*.03)/a);
  if(radius>1.4)sparkle(xx,yy,radius*.72,opa*.74);
  oval(xx,yy,radius,radius);fill(rgb(194,224,255,opa*.76))
 }
}
function triTex(img,p,x,y,w,h){
 let [A,B,C]=p;
 c.save();path(p);c.clip();
 c.transform((B[0]-A[0])/w,(B[1]-A[1])/w,(C[0]-A[0])/h,(C[1]-A[1])/h,A[0],A[1]);
 c.drawImage(img,x,y,w,h,0,0,w,h);c.restore()
}
const sparks=Array.from({length:170},(()=>{const r=generator(322);return ()=>[r()*TAU,r(),r(),r(),r()]} )());
function prism(o,k,x,y){
 let t=time*.44+o.phase,a=.11*sin(t)+.012,b=.045*sin(.8*t),l=.044*sin(t*.65)-.05;
 let shift=add(o.pos,[0,.065*sin(t*1.62),0]);
 let size=o.scale||1;
 let worldP=p=>add(shift,mul(rot(p,a,b,l),size));
 let T=p=>project(camera(worldP(p)));
 
 let list=[];
 for(let i=0;i<facets.length;i++){
  let [u,v,w,n]=facets[i],N=rot(n,a,b,l);
  if(dot(N,sub(cam.pos,worldP(u)))<0)continue;
  let p=[T(u),T(v),T(w)];
  if(p.some(pt=>pt[2]<.18))continue;
  list.push({p,i,N,d:(p[0][2]+p[1][2]+p[2][2])/3})
 }
 c.save();c.globalCompositeOperation='lighter';
 halo(x,y,k*4.67,'61,133,238',.57,k*5.4);halo(x,y,k*1.9,'115,208,255',.62,k*4);
 halo(x,y,k*.12,'181,245,255',.43,k*5.24);
 c.restore();
 for(let {p,i,N} of list.sort((a,b)=>b.d-a.d)){
  let [u,v,w]=p;
  path(p);fill('#76a3bc');stroke('#b4eaff',1.05);
  triTex(textures.prism,p,448*(i%7)+4,224*floor(i/7)+4,440,216);
  let glint=(.5+.5*cos(7*N[0]+4*N[1]+1.34*sin(t)))**6;
  path(p);fill(grad(...u.slice(0,2),...v.slice(0,2),rgb(182,232,255,.1+glint*.46),'#5bbfff1f','#0c163d28'));
  stroke(rgb(217,246,255,.44+glint*.54),max(.48,min(1.42,k*.013)));
  if(glint>.78)sparkle(w[0],w[1],1.54,glint*.7)
 }
 c.save();c.globalCompositeOperation='lighter';
 halo(x,y,k*1.06,'81,202,255',.75,k*1.33);halo(x,y,k*.62,'156,230,255',.8,k*.59);
 halo(x,y,k*2.28,'133,236,255',.69,k*.032);
 halo(x,y,k*.031,'145,215,255',.55,k*2);
 for(let i=0;i<109;i++){
  let [ang,r,h,v,g]=sparks[i],u=ang+t*(v-.5)*.31;
  let px=x+cos(u)*(1.36+r*1.07)*k,py=y+(h-.5)*5.75*k;
  let s=k*(.007+v**5*.039);
  if(i<22){
   c.save();c.translate(px,py);c.rotate((v-.5)*1.37+.3*sin(t+ang));s=k*(.031+.098*g**3);
   path([[-s*.51,0],[.29*s,-2.5*s],[s*.6,s*.47],[-s*.12,1.81*s]]);
   fill(grad(-s,0,s,0,'#21669a','#9bdeffce','#14327059'));stroke('#aee6ffbc',.56);
   line(.29*s,-2.5*s,-.16*s,1.18*s,'#dbf9ffb9',.75);c.restore()
  }else{
   c.fillStyle=rgb(179,239,255,.1+.67*g);c.fillRect(px,py,s,s);
  }
 }c.restore()
}
function planet(x,y,r,phase){
 let tilt=-.33+.07*sin(time*.17+phase);
 halo(x,y,r*1.65,'104,176,233',.47);
 function ring(a){
  c.save();c.translate(x,y);c.rotate(tilt);
  for(let i=0;i<9;i++){
   let f=1.36+.055*i;c.beginPath();c.ellipse(0,0,r*f,r*f*.22,0,a,a+PI);
   stroke(rgb(195,226,248,[.46,.15,.81,.27,.11,.5,.12,.12,.65][i]),[.44,.82,1.02,.84,2.25,.66,1,1,.56][i])
  }
  for(let i=0;i<155;i++){
   let [d,s,h]=sparks[i],u=a+(d*.5+time*.014)%PI,l=r*(1.36+.61*s),v=h*h*1.52;
   c.fillStyle=rgb(211,231,255,.33+.5*s);c.fillRect(cos(u)*l,sin(u)*l*.22,v,v);
  }c.restore()
 }
 ring(PI);c.save();oval(x,y,r,r);c.clip();
 c.translate(x,y);c.rotate(-.46);c.drawImage(textures.moon,-1.06*r,-1.06*r,2.12*r,2.12*r);c.rotate(.46);
 let g=c.createRadialGradient(r*.57,-r*.61,0,r*.5,-r*.55,1.47*r);
 for(let [u,b] of [[0,'#efffff44'],[.29,'#a1d8ff24'],[.5,'#25497152'],[.69,'#0a1538cd'],[.86,'#050a19f9'],[1,'#040715']])g.addColorStop(u,b);
 fill(g);
 g=c.createRadialGradient(0,0,.83*r,0,0,r);g.addColorStop(0,'#a9dfff00');g.addColorStop(.89,'#b6e7ff38');g.addColorStop(1,'#f5ffff98');
 fill(g);c.restore();
 oval(x,y,r,r);stroke(grad(x-r,y+r,x+r,y-r,'#6789a826','#b8ddffe1','#ffffff'),1);
 ring(0);sparkle(x+.84*r,y-.54*r,1.57,.86)
}
function resonance(x,y,r,phase,deep=false){
 c.save();c.translate(x,y);c.rotate(-.29+sin(time*.21)*.11);c.globalCompositeOperation='lighter';
 halo(0,0,r*1.56,'104,84,239',.47);halo(0,0,r*1.14,'137,115,240',.34);
 let t=time*.51+phase,lines=deep?86:r<48?35:57,m=deep?180:102;
 let amp=deep?strength:.51;
 for(let i=0;i<lines;i++){
  c.beginPath();let a=i/lines*TAU,br=.5+.5*cos(a*2+t);
  for(let j=0;j<=m;j++){
   let b=j/m*TAU,q=a+3*b+t,rr=r*(.72+.096*cos(3*b+t*1.6)+(.18+amp*.17)*cos(q)+.036*sin(4*b+a));
   let u=cos(b)*rr,v=sin(b)*rr*.69+r*((.25+.17*amp)*sin(q)+.13*sin(b*2+t));
   if(j===0)c.moveTo(u,v);else c.lineTo(u,v)
  }
  stroke(rgb(135+br*55,133+br*69,248,.107+.46*br**4),deep?1:.76)
 }
 for(let i=0;i<148;i++){let [a,q,h,l]=sparks[i],b=a+t*.17,d=(.78+.49*q)*r,z=.51+1.68*l**4;c.fillStyle=rgb(214,211,255,.28+h*.56);c.fillRect(cos(b)*d,sin(b)*d*.82,z,z)}
 c.restore()
}
function picture(img,x,y,k,lean=0){
 let aspect=img.width/img.height||1,w=min(k*2.29,k*1.53*aspect),h=w/aspect;
 c.save();c.translate(x,y);c.rotate(lean);c.shadowColor='#97c4ff80';c.shadowBlur=15;
 c.drawImage(img,-w/2,-h/2,w,h);c.shadowBlur=0;c.strokeStyle='#deeeffb0';c.lineWidth=.85;c.strokeRect(-w/2,-h/2,w,h);c.restore();return h/2
}
function paper(x,y,r,type){
 c.save();c.translate(x,y);c.rotate(-.085);
 for(let i=2;i>=0;i--){
  let d=r*.12*i;let w=r*.73,h=r*.96;
  path([[-w+d,-h-d],[w+d,-h-d],[w+d,h-d],[-w+d,h-d]]);
  fill(grad(-w,-h,w,h,'#ccefffaa','#47648cd9','#11182de6'));stroke('#dbf8ffcc',1)
 }
 if(type==='video'){path([[-.18*r,-.32*r],[.34*r,0],[-.18*r,.32*r]]);fill('#ecf6ff')}
 else for(let i=0;i<7;i++)line(-r*.5,(-.56+i*.18)*r,(i===0||i===6?.14:.5)*r,(-.56+i*.18)*r,'#eaf6ffbf',1.22);
 c.restore()
}
function animateObjects(){
 let sorted=[];
 for(let o of space.items){
  let at=posOf(o);transient(o,'at',at);
  let p=camera(at),l=o.label;
  if(p[2]<.76||p[2]>96){l.hidden=true;continue}
  let [x,y,z]=project(p),k=F/z*(o.scale||1);
  if(x<-3*k||x>W+3*k||y>H+3*k||y<-3*k){l.hidden=true;continue}
  sorted.push({o,x,y,z,k})
 }
 screenItems=[];
 for(let it of sorted.sort((a,b)=>b.z-a.z)){
  let {o,x,y,z,k}=it,h=k,w=k;
  let l=o.label;y+=sin(time*.52+o.phase)*k*.04;
  let active=hover===o||selected.includes(o)||dropTarget===o;
  let vis=presence(o,z);
  c.save();c.globalAlpha=vis;
  if(active)halo(x,y,k*2.95,'133,213,255',dropTarget===o?.6:.25);
  if(o.kind==='current'){current(x,y,k);h=k;w=k}
  else if(o.kind==='space'){prism(o,k,x,y);h=2.67*k;w=1.31*k}
  else if(o.kind==='collection'){planet(x,y,k,o.phase);w=1.43*k}
  else if(o.kind==='sound'||o.kind==='audio'){resonance(x,y,k,o.phase);w=k*1.09;h=k*.91}
  else if(o.img){h=picture(o.img,x,y,k,.056*sin(o.phase+time*.18));w=k*1.15}
  else{paper(x,y,k,o.kind);h=k*(o.kind==='image'?.765:1.08)}
  c.restore();
  let hide=vis<.45,occluded=false;
  if(!G)for(let f of projections){
   if(f.z>=z-.23||f.f.alpha<.69||x+w<f.x||x-w>f.x+f.w||y+h<f.y||y-h>f.y+f.h)continue;
   if(!occluded){c.save();c.beginPath();c.rect(x-w-4,y-h-4,w*2+8,h*2+8);c.clip();occluded=true}
   paint(f);
   if(c.isPointInPath(x*D,y*D)&&f.z<z*.93)hide=true;
  }
  if(occluded)c.restore();
  let yy=y+h+max(4,min(13,k*.13));
  if(hide||yy>H-63||x<18||x>W-18||yy<47||k<9||mode!=='space')l.hidden=true;
  else{
   l.hidden=false;l.style.transform='translate3d('+round(x)+'px,'+round(yy)+'px,0) translateX(-50%)';
   l.classList.toggle('hot',hover===o);l.classList.toggle('selected',selected.includes(o))
  }
  if(!hide)screenItems.push({o,x,y,z,h:max(h,21),w:max(w,21)})
 }
}
function frame(now){
 requestAnimationFrame(frame);
 let cap=reduced&&!dirty&&!drag&&!pressed.size&&!observing?12:G?60:48;
 if(document.hidden||now-prev<1000/cap-2)return;
 let dt=min(.09,(now-prev)/1000);prev=now;
 if(!reduced||mode==='sound'||mode==='current')time+=dt;
 move(dt);observe(dt);tendGround();
 if(G){
  orient();glPace(dt);glRender(now,dt);if(dirty){coords();dirty=false}
  c=ctx;c.clearRect(0,0,W,H)
 }else{
  if(dirty&&(drag||pressed.size||now<refineAt)){quick=true;refineAt=now+133}
  else if(quick&&now>=refineAt){dirty=true;quick=false}
  if(dirty){orient();backdrop();coords()}
  c=ctx;c.drawImage(cache,0,0,W,H);
  motes()
 }
 if(mode==='space'||docMode())animateObjects();
 if(docMode()){c.fillStyle='#02040a5c';c.fillRect(0,0,W,H);placeSheet(now)}
 else if(mode!=='space'){
  c.fillStyle=mode==='sound'?'#030413ab':'#02040acc';c.fillRect(0,0,W,H);
  if(mode==='current')current(halfX,halfY,min(W*.36,H*.38),true);
  if(mode==='sound'||mode==='audio')resonance(halfX,halfY,min(W*.32,H*.31),0,true)
 }
 drawDeck(dt);drawSheetEdge();
 if(shiftFx)composeShift(now)
}

let seaAngle=0,seaLast=0;
function current(x,y,k,deep=false){
 seaAngle+=min(.08,time-seaLast)*spin*.38;seaLast=time;
 let t=seaAngle,bend=deep?fieldX*.76:.22,tilt=deep?fieldY*1.57:.06;
 c.save();c.translate(x,y);c.globalCompositeOperation='lighter';
 halo(0,0,k*1.47,'50,154,225',.31);halo(0,0,k*.41,'123,229,255',.5);
 const count=deep?5100:1740;
 for(let i=0;i<count;i++){
  let p=i/count,r=sqrt(p),a=i*2.399963+t*2.3/(.44+r);
  let h=.28*sin(a*3+r*8+t)+bend*cos(a*2.5+r*3);
  let X=r*cos(a),Y=r*sin(a),Z=h*(.42+.59*r);
  let v=.61+tilt,u=.83+bend*sin(a+2*r)*.32;
  let y1=Y*cos(v)-Z*sin(v),z1=Y*sin(v)+Z*cos(v),x1=X*cos(u)+z1*sin(u);
  let bright=clamp(.53+.43*sin(r*19-t+a*3)+.14*Z);
  let size=(deep?1.05:.67)+bright**3*k*.009;
  c.fillStyle=rgb(120+100*r,195+60*bright,245,.24+bright*.71);c.fillRect(k*x1,k*y1,size,size)
 }c.restore()
}


let state,mode='space',selected=[],hover=null,drag=null,pressed=new Set(),stack=[],strength=.54,arrange=false,live=null;
let toastTimer,hintTimer,pendingSave;
const menu=$('menu'),viewer=$('viewer'),player=$('player'),hint=$('hint');
const obj=(id,name,kind,pos,scale=1,more={})=>({id,name,kind,pos,scale,...more});
function seed(){
 let portrait=innerWidth/innerHeight<.93;
 return {current:'root',worlds:{
  root:{name:'Origin',cam:origin(),items:[
   obj('memory','Memories','collection',portrait?[-4.47,-2.97,11.5]:[-8.28,-.53,19.84],portrait?1.29:1.41),
   obj('prism','Prism','space',portrait?[0,2.8,9.1]:[0,1.09,16],1),
   obj('resonance','Resonance','sound',portrait?[4.47,-2.97,11.5]:[8.1,.16,19.19],portrait?1.48:1.82),
   obj('current','Tidal field','current',[-101,4.3,59.4],2.45),
   obj('rift','Rift','space',[124,1.34,18.1],.91),
   obj('mirror','Afterimage','collection',[-.9,1.1,-22.4],1.65),
  ],spots:[{name:'The Narrows',pos:[124,1,0],yaw:0,pitch:0},{name:'Halo Sea',pos:[-101,4,40],yaw:0,pitch:0}]},
  memory:{name:'Memories',color:-14,cam:origin(),items:[
   obj('alpine','Stillwater','image',[-4,1,14],2.62,{art:'alpine'}),
   obj('vapor','Blue hour','image',[4,-.6,15],2.7,{art:'sky'})
  ],spots:[]},
  prism:{name:'Prism',color:35,cam:origin(),items:[
   obj('echo','Undertow','sound',[-4.1,1.12,15.3],2.15),
   obj('veil','Veil','collection',[4,-.26,14.9],1.53)
  ],spots:[]},
  veil:{name:'Veil',color:61,cam:origin(),items:[obj('glacier','Frost','image',[0,.6,14],3.48,{art:'moon'})],spots:[]}
 },trail:[]}
}
function transient(o,k,v){Object.defineProperty(o,k,{value:v,configurable:true,writable:true,enumerable:false})}
function notice(msg){clearTimeout(toastTimer);$('toast').textContent=msg;$('toast').classList.add('on');toastTimer=setTimeout(()=>$('toast').classList.remove('on'),2600)}
function warning(msg){$('warning').textContent=msg}
function later(){clearTimeout(pendingSave);pendingSave=setTimeout(save,200);dirty=true}
function coords(){
 $('xyz').innerHTML=cam.pos.map((u,i)=>'<span><i>'+'XYZ'[i]+'</i>'+((abs(u)<.05?0:u).toFixed(1))+'</span>').join('');
 let loc=space.spots.find(s=>hypot(...sub(cam.pos,s.pos))<.05);
 if(mode==='space')if($('where').firstElementChild.textContent!==(loc?.name||space.name))$('where').firstElementChild.textContent=loc?.name||space.name;
 $('needle').setAttribute('transform','rotate('+(-cam.yaw*180/PI+29)+' 26 26)')
}
function labels(){
 $('labels').replaceChildren();
 for(let o of space.items){
  let l=document.createElement('button'),s=document.createElement('span');s.textContent=o.name;l.className='label';l.append(s);l.setAttribute('aria-label','Enter '+o.name);l.hidden=true;
  $('labels').append(l);transient(o,'label',l);transient(o,'phase',(abs(hash(o.id))%100)*.049);
  if(o.art)transient(o,'img',textures[o.art]);
  if(o.kind==='image'&&!o.img&&o.fileId)thumbnail(o);
  l.onmouseenter=()=>hover=o;l.onmouseleave=()=>hover=null;
  l.onclick=e=>{e.stopPropagation();activate(o,e.shiftKey)};
  l.oncontextmenu=e=>{e.preventDefault();select(o,false)}
 }
}
function hints(){
 hint.classList.remove('dim');clearTimeout(hintTimer);
 if(mode!=='space'||selected.length||arrange||building){hint.innerHTML=building&&!buildSel?'<span>Choose a form to place. Tap a form you built to change it.</span>':'';return}
 hint.innerHTML='<span class="mouse">'+icon('drag')+'Drag to look</span><b class="mouse"></b><span class="mouse">'+icon('scroll')+'Scroll to move</span><b class="mouse"></b><span class="mouse">'+icon('click')+'Click to enter</span><span class="touch">Drag to look · Pinch to move · Tap to enter</span>';
 if(!space.items.length)hint.innerHTML='<span>Drop a file or use Add object</span>'
}
function initSpace(id){
 screenItems=[];world=state.current=id;space=state.worlds[id];cam=space.cam;mode='space';hover=null;selected=[];drag=null;pressed.clear();
 document.title=vault?'0ni · Private universe':'0ni · '+space.name;
 $('where').firstElementChild.textContent=space.name;
 $('back').hidden=id==='root';$('add').hidden=false;$('locator').hidden=false;$('observe').hidden=false;
 labels();hints();orient();startSpace();
 if(G){
  // Arriving counts as a visit: part of the distant world will have reconfigured since the last one.
  if(rulesOf(id).shift!=='still')space.visits=(space.visits||0)+1;
  let parent=state.trail.at(-1),keep=new Set([id,parent]);
  for(let [k,wd] of G.worlds)if(!keep.has(k))glDrop(wd);
  G.cur=wdOf(id);G.outer=parent?{wd:wdOf(parent),cam:state.worlds[parent].cam,items:state.worlds[parent].items}:null;
  for(let e of G.ephemera)glFree(e.mesh);G.ephemera=[];outerScene=null
 }else outerScene=state.trail.length?sceneOf(state.trail.at(-1)):null;
 building=false;buildSel=null;syncBuilds(false);
}
function launch(){
 spotLoad();spotReturn().then(spotPoll);document.addEventListener('visibilitychange',()=>{if(!document.hidden&&spot?.refresh)spotPoll()});
 state=seed();
 if(gl&&glSetup()){scene.before(glc);document.body.classList.add('gpu')}else gl=null;
 resize();tileStars();addEventListener('resize',resize);
 initSpace(state.current);bind();installPrivacy();requestAnimationFrame(frame);
}
Promise.all(Object.entries(texSrc).map(async ([k,x])=>{
 let img=new Image();img.src='data:image/webp;base64,'+x;await img.decode();textures[k]=img
})).then(launch).catch(e=>{warning('Could not start 0ni. '+e.message);console.error(e)});


// The enclosing space keeps living behind the current one: faint, distant and softened.
let outerScene=null,outerPose=null;
const outerCanvas=surface(1,1),outerCtx=outerCanvas.getContext('2d');
function sceneOf(id){
 const keep={space,world,buildings,chunks,layout,tinted,batch};
 space=state.worlds[id];world=id;chunks=new Map();startSpace(true);
 const sc={id,layout,buildings,chunks,cam:space.cam,items:space.items};
 ({space,world,buildings,chunks,layout,tinted,batch}=keep);dirty=true;
 return sc
}
function drawOuter(){
 if(quick&&outerPose&&outerPose.scene===outerScene){
  // While moving, slide the last outer view to follow the turn; it is redrawn once you stop.
  let dx=-(cam.yaw-outerPose.yaw)*F,dy=(cam.pitch-outerPose.pitch)*F;
  blendOuter(dx,dy);return
 }
 const o=outerScene,pc=o.cam,inner=cam,keep={buildings,chunks,layout,batch,quick};
 // Looking around inside turns the outer world with you; moving inside barely moves it.
 cam={pos:add(pc.pos,mul(rot(inner.pos,pc.yaw),.06)),yaw:pc.yaw+inner.yaw,pitch:clamp(pc.pitch+inner.pitch,-1.535,1.535)};
 orient();buildings=o.buildings;chunks=o.chunks;layout=o.layout;quick=true;
 let w=max(1,round(W*D*.5)),h=max(1,round(H*D*.5));
 if(outerCanvas.width!==w||outerCanvas.height!==h){outerCanvas.width=w;outerCanvas.height=h}
 outerCtx.setTransform(1,0,0,1,0,0);outerCtx.clearRect(0,0,w,h);outerCtx.setTransform(D*.5,0,0,D*.5,0,0);
 c=outerCtx;adjacent();
 let q=[];gather(buildings,q);
 for(let cell of chunks.values()){let a=camera(cell.p),z=a[2];if(z> -29&&z<128&&abs(a[0])<halfX/F*z+43&&abs(a[1])<halfY/F*z+43)gather(cell.arr,q)}
 q.sort((a,b)=>b.z-a.z);for(let f of q)paint(f);
 c.save();c.globalCompositeOperation='lighter';
 for(let it of o.items){
  let p=camera(it.pos);if(p[2]<.8)continue;
  let [x,y,z]=project(p),k=F/z*(it.scale||1);
  if(x<-4*k||x>W+4*k||y<-4*k||y>H+4*k)continue;
  halo(x,y,k*2.3,'120,190,255',.45);halo(x,y,k*.55,'205,238,255',.55)
 }
 c.restore();
 cam=inner;orient();({buildings,chunks,layout,batch,quick}=keep);c=under;
 outerPose={scene:o,yaw:cam.yaw,pitch:cam.pitch};blendOuter(0,0)
}
function blendOuter(dx,dy){
 // Seen through the membrane of the current space: softened, cold and dimmer than anything here.
 c.save();c.globalCompositeOperation='screen';
 if('filter' in c){c.filter='blur(1.4px) saturate(.55) brightness(1.5)';c.globalAlpha=.62}else c.globalAlpha=.55;
 c.drawImage(outerCanvas,dx,dy,W,H);c.restore()
}

// Reality shift: the view fractures and falls away losing definition,
// then the destination assembles around you from the edges inward.
let shiftFx=null;
const freshC=surface(1,1),freshX=freshC.getContext('2d'),newSoft=surface(1,1),tinyC=surface(1,1),tinyX=tinyC.getContext('2d');
function snapshot(){let s=surface(scene.width,scene.height);s.getContext('2d').drawImage(scene,0,0);return s}
function fit(cv){if(cv.width!==scene.width||cv.height!==scene.height){cv.width=scene.width;cv.height=scene.height}}
function soften(src,dst){
 let w=max(8,round(W/16)),h=max(6,round(H/16));
 if(tinyC.width!==w||tinyC.height!==h){tinyC.width=w;tinyC.height=h}
 tinyX.drawImage(src,0,0,w,h);fit(dst);
 let g=dst.getContext('2d'),X=dst.width,Y=dst.height;
 g.globalAlpha=1;g.drawImage(tinyC,0,0,X,Y);
 g.globalAlpha=.5;g.drawImage(tinyC,-X*.05,Y*.004,X*1.1,Y);
 g.globalAlpha=1;return dst
}
function fracture(ox,oy){
 const r=Math.random,cols=W>H?7:5,rows=W>H?5:8,P=[],pieces=[];
 for(let j=0;j<=rows;j++){
  let line=[];
  for(let i=0;i<=cols;i++){
   let x=i/cols*W,y=j/rows*H;
   if(i>0&&i<cols)x+=(r()-.5)*W/cols*.75;
   if(j>0&&j<rows)y+=(r()-.5)*H/rows*.75;
   line.push([x,y])
  }P.push(line)
 }
 let far=0;
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
  let a=P[j][i],b=P[j][i+1],d=P[j+1][i+1],e=P[j+1][i];
  let polys=r()<.55?(r()<.5?[[a,b,d],[a,d,e]]:[[a,b,e],[b,d,e]]):[[a,b,d,e]];
  for(let p of polys){
   let m=[p.reduce((s,v)=>s+v[0],0)/p.length,p.reduce((s,v)=>s+v[1],0)/p.length];
   let dx=m[0]-ox+(r()-.5)*W*.12,dy=m[1]-oy+(r()-.5)*H*.12,l=hypot(dx,dy)||1;
   let dist=hypot(m[0]-ox,m[1]-oy);far=max(far,dist);
   pieces.push({p,m,dir:[dx/l,dy/l],dist,spin:r()-.5,depth:.6+r()*.8})
  }
 }
 for(let q of pieces)q.n=q.dist/(far||1);
 return pieces
}
function shift(x=halfX,y=halfY,length=1300,kind=1,col,size){
 if(!W)return;
 if(G){glShift(kind,x??halfX,y??halfY,length,col,size);return}
 let old=snapshot();
 shiftFx={start:performance.now(),length:reduced?320:length,old,oldSoft:reduced?null:soften(old,surface(1,1)),pieces:reduced?null:fracture(x,y)};
 $('labels').style.opacity=0
}
function piece(q,img,soft,dx,dy,scale,turn,alpha,blur,edge){
 if(alpha<=.003)return;
 c.save();c.translate(q.m[0]+dx,q.m[1]+dy);c.rotate(turn);c.scale(scale,scale);c.translate(-q.m[0],-q.m[1]);
 path(q.p);c.clip();
 c.globalAlpha=alpha*(1-blur);c.drawImage(img,0,0,W,H);
 if(blur>.01){c.globalAlpha=alpha*blur;c.drawImage(soft,0,0,W,H)}
 if(edge>.01){c.globalAlpha=alpha*edge;path(q.p);stroke('#cfe6ff',1.1)}
 c.restore()
}
function composeShift(now){
 const fx=shiftFx,t=clamp((now-fx.start)/fx.length),labelsEl=$('labels');
 fit(freshC);freshX.drawImage(scene,0,0);
 if(t>=1){shiftFx=null;labelsEl.style.opacity='';return}
 if(reduced){c.globalAlpha=1-t;c.drawImage(fx.old,0,0,W,H);c.globalAlpha=1;labelsEl.style.opacity=t;return}
 soften(freshC,newSoft);
 c.fillStyle='#02040a';c.fillRect(0,0,W,H);
 // While nothing is solid, the destination exists only as a haze.
 let haze=sin(PI*clamp((t-.2)/.7));
 if(haze>0){c.globalAlpha=haze*.42;c.drawImage(newSoft,0,0,W,H);c.globalAlpha=1}
 // 03 Reconstitute: pieces arrive from depth, periphery first.
 for(let q of fx.pieces){
  let v=clamp((t-.34-(1-q.n)*.2)/.44);if(v<=0)continue;
  let e=1-(1-v)**3,k=1-e;
  piece(q,freshC,newSoft,-q.dir[0]*k*46*q.depth,-q.dir[1]*k*46*q.depth,1+k*.32*q.depth,k*q.spin*.42,min(1,e*1.4),k*1.2>1?1:k*1.2,k*.55)
 }
 // 01 Dissolve and 02 Distort: the old view breaks from the point you touched and loses definition as it falls away.
 for(let q of fx.pieces){
  let u=clamp((t-q.n*.2)/.48);if(u>=1)continue;
  let e=u*u,s=clamp(u*1.7);
  piece(q,fx.old,fx.oldSoft,q.dir[0]*e*(80+150*q.depth),q.dir[1]*e*(80+150*q.depth),1-.32*e*q.depth,e*q.spin*.65,1-u**1.5,s,min(1,u*5)*.6)
 }
 labelsEl.style.opacity=clamp((t-.82)/.18)
}

// Teleport: double-tap empty space to jump toward what is there, or far into the open.
let lastTap=null;
function inside(p,x,y){let k=false;for(let i=0,j=p.length-1;i<p.length;j=i++){let [a,b]=p[i],[d,e]=p[j];if((b>y)!=(e>y)&&x<(d-a)*(y-b)/(e-b)+a)k=!k}return k}
function surfaceAt(x,y){
 for(let i=projections.length-1;i>=0;i--){let q=projections[i];if(x<q.x||x>q.x+q.w||y<q.y||y>q.y+q.h||q.f.alpha<.3)continue;if(inside(q.pts,x,y))return q}
 return null
}
function teleport(x,y){
 if(!G){
  let q=surfaceAt(x,y),d=q?max(4,q.z-max(7,q.z*.14)):60;
  jump({pos:ray(x,y,d),yaw:cam.yaw,pitch:cam.pitch},x,y);return
 }
 let dir=unit(sub(ray(x,y,1),cam.pos)),hit=glRay(cam.pos,dir,400),pos,stand=false;
 if(hit&&hit.n[1]>.55){pos=add(add(cam.pos,mul(dir,hit.t)),[0,1.7,0]);stand=true}
 else if(hit)pos=add(cam.pos,mul(dir,max(3,hit.t-max(5,hit.t*.12))));
 else pos=add(cam.pos,mul(dir,60));
 jump({pos,yaw:cam.yaw,pitch:cam.pitch},x,y);
 if(!stand)groundAt(pos)
}

// Generated score: every space has its own key, mode and pace, and the score retunes as you shift.
let score=null,musicOut=null,analyser=null,freq=null,track=null;
const modes=[[0,2,3,5,7,8,10],[0,2,3,5,7,9,10],[0,1,3,5,7,8,10],[0,2,4,6,7,9,11],[0,2,4,7,9]];
function moodOf(id){
 let r=generator(hash('score/'+id));
 return {root:[55,58.27,61.74,65.41,69.3,73.42][floor(r()*6)],mode:modes[floor(r()*modes.length)],pace:.55+r()*1.1,seed:hash(id)}
}
function noteOf(m,deg,oct){let s=m.mode,n=s.length;return m.root*2**(oct+floor(deg/n)+s[((deg%n)+n)%n]/12)}
function impulse(a,sec){let n=round(a.sampleRate*sec),b=a.createBuffer(2,n,a.sampleRate);for(let ch=0;ch<2;ch++){let d=b.getChannelData(ch);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n)**2.8}return b}
function sound(){audioCtx??=new (window.AudioContext||window.webkitAudioContext)();audioCtx.resume();return audioCtx}
function musicBus(){
 let a=sound();
 if(!musicOut){
  musicOut=a.createGain();let comp=a.createDynamicsCompressor();analyser=a.createAnalyser();analyser.fftSize=256;analyser.smoothingTimeConstant=.8;freq=new Uint8Array(analyser.frequencyBinCount);
  musicOut.connect(comp);comp.connect(analyser);analyser.connect(a.destination)
 }
 return musicOut
}
function startScore(){
 try{
  let a=sound(),out=a.createGain(),verb=a.createConvolver(),wet=a.createGain(),dry=a.createGain(),padF=a.createBiquadFilter(),droneF=a.createBiquadFilter(),nodes=[];
  out.gain.value=0;out.connect(musicBus());
  verb.buffer=impulse(a,6.5);wet.gain.value=.8;dry.gain.value=.45;verb.connect(wet);wet.connect(out);dry.connect(out);
  padF.type='lowpass';padF.frequency.value=900;padF.connect(verb);padF.connect(dry);
  droneF.type='lowpass';droneF.frequency.value=240;droneF.connect(dry);droneF.connect(verb);
  let m=moodOf(world);
  let drone=[1,1.5].map((h,i)=>{let o=a.createOscillator(),g=a.createGain();o.type='sawtooth';o.frequency.value=m.root*h;o.detune.value=i?-4:3;g.gain.value=.05;o.connect(g);g.connect(droneF);o.start();nodes.push(o);return o});
  let lfo=a.createOscillator(),lg=a.createGain();lfo.frequency.value=.031;lg.gain.value=110;lfo.connect(lg);lg.connect(droneF.frequency);lfo.start();nodes.push(lfo);
  let pad=[0,1,2,3].map(()=>{let o=a.createOscillator(),o2=a.createOscillator(),g=a.createGain();o.type='triangle';o2.detune.value=7;g.gain.value=0;o.connect(g);o2.connect(g);g.connect(padF);o.start();o2.start();nodes.push(o,o2);return {o,o2,g}});
  score={out,verb,dry,nodes,drone,pad,mood:m,world,next:a.currentTime+.6,chordAt:0,chord:0,level:-1,paused:false};
  score.timer=setInterval(scoreTick,200);scoreTick();return true
 }catch{notice('Sound is unavailable in this browser.');return false}
}
function stopScore(){
 if(!score)return;let s=score,t=audioCtx.currentTime;score=null;clearInterval(s.timer);
 s.out.gain.setTargetAtTime(0,t,.4);setTimeout(()=>{s.nodes.forEach(n=>{try{n.stop()}catch{}});s.out.disconnect()},2500)
}
function retune(s,m){s.mood=m;s.chordAt=0;s.drone.forEach((o,i)=>o.frequency.setTargetAtTime(m.root*(i?1.5:1),audioCtx.currentTime,2.2))}
function scoreTick(){
 let s=score;if(!s)return;let t=audioCtx.currentTime;
 if(s.world!==world){s.world=world;retune(s,moodOf(world));showPlayer()}
 let m=s.mood,level=s.paused||(track&&!track.audio.paused)||spot?.now?.playing?0:mode==='space'?.55:['sound','audio','video'].includes(mode)?.05:.38;
 if(abs(level-s.level)>.01){s.level=level;s.out.gain.setTargetAtTime(level,t,.8)}
 if(s.paused){s.next=t+.5;return}
 if(t>=s.chordAt){
  let r=generator(m.seed+floor(t*7)),degs=[0,5,3,4,2,6];
  s.chord=r()<.4?0:degs[floor(r()*degs.length)];
  s.pad.forEach((v,i)=>{let f=noteOf(m,s.chord+i*2,1+(i>2?1:0));v.o.frequency.setTargetAtTime(f,t,1.6);v.o2.frequency.setTargetAtTime(f*1.002,t,1.6);v.g.gain.setTargetAtTime(.022+.012*r(),t,2.5)});
  s.chordAt=t+(10+r()*8)/m.pace
 }
 while(s.next<t+.4){bell(s.next,m,s);s.next+=(1.1+Math.random()*3.4)/m.pace}
}
function bell(at,m,s){
 let a=audioCtx,f=noteOf(m,s.chord+[0,2,4,6,7,9][floor(Math.random()*6)],3+(Math.random()<.35?1:0)),g=a.createGain(),p=a.createStereoPanner?.();
 g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(.07,at+.012);g.gain.exponentialRampToValueAtTime(.0001,at+4.5);
 for(let [h,v] of [[1,1],[2.76,.32],[5.4,.1]]){let o=a.createOscillator(),og=a.createGain();o.frequency.value=f*h;og.gain.value=v;o.connect(og);og.connect(g);o.start(at);o.stop(at+4.6)}
 let to=g;if(p){p.pan.value=Math.random()*1.4-.7;g.connect(p);to=p}
 to.connect(s.verb);to.connect(s.dry)
}

// Your own music keeps playing while you wander. A playlist is the music in one space.
async function playTrack(list,i,at=0){
 if(!vault||!list.length)return;
 let o=list[((i%list.length)+list.length)%list.length],owner=vault;
 try{
  let file=await fileOp('get',o.fileId);if(!file||owner!==vault)throw Error();
  stopTrack(true);
  let url=URL.createObjectURL(file),au=new Audio(url),src=sound().createMediaElementSource(au);src.connect(musicBus());
  au.onended=()=>nextTrack(1);au.onplay=au.onpause=showPlayer;
  track={audio:au,url,src,list,i:list.indexOf(o),o,owner};
  if(at)au.currentTime=at;
  await au.play();showPlayer()
 }catch{notice('This track could not be played.')}
}
function stopTrack(quiet){
 if(!track)return;let t=track;track=null;t.audio.onpause=null;t.audio.pause();t.src.disconnect();URL.revokeObjectURL(t.url);if(!quiet)showPlayer()
}
function nextTrack(d){if(track)playTrack(track.list,track.i+d)}
function toggleTrack(){if(track)track.audio.paused?track.audio.play():track.audio.pause()}
function soundButton(){let on=!!(score||spot?.now?.playing||track);$('sound').classList.toggle('active',on);control('sound',on?'wave':'mute','Music',toggleAmbient)}

// The player is an object in the space: a turning ring that answers the music and drifts beside you.
let deck=null;const deckEl=document.createElement('div');deckEl.id='deck';deckEl.hidden=true;
function showPlayer(){
 deckEl.replaceChildren();if(!track&&!score&&!spot?.now){deckEl.hidden=true;return}
 deckEl.hidden=false;
 let sp=!track&&spot?.now;
 el('span',track?track.o.name:sp?sp.name+' · '+sp.artist:'Score · '+(space?.name||''),'name',deckEl);
 let row=el('div','','ctl',deckEl);
 let b=(k,t,fn)=>{let x=el('button','','',row);x.innerHTML=icon(k);x.title=t;x.setAttribute('aria-label',t);x.onclick=e=>{e.stopPropagation();fn();showPlayer()}};
 if(track){
  b('prev','Previous track',()=>nextTrack(-1));b(track.audio.paused?'play':'pause',track.audio.paused?'Play':'Pause',toggleTrack);
  b('next','Next track',()=>nextTrack(1));b('close','Stop',()=>stopTrack(true))
 }else if(sp){
  b('prev','Previous track',()=>spotDo('/me/player/previous','POST'));b(sp.playing?'pause':'play',sp.playing?'Pause':'Play',spotToggle);
  b('next','Next track',()=>spotDo('/me/player/next','POST'))
 }else{
  b(score.paused?'play':'pause',score.paused?'Play':'Pause',()=>score.paused=!score.paused);
  b('next','Another movement',()=>retune(score,moodOf(world+'/'+Math.random())));
  b('close','Stop music',()=>{stopScore();soundButton()})
 }
}
function drawDeck(dt){
 if((!track&&!score&&!spot?.now)||mode==='sound'||mode==='current'){deckEl.style.visibility='hidden';deck=null;return}
 let portrait=W<H,doc=docMode(),target=ray(doc?(portrait?W*.5:W*.885):(portrait?W*.72:W*.87),doc?(portrait?H*.75:H*.6):(portrait?H*.7:H*.6),8);
 if(!deck)deck={pos:target,spin:0};
 deck.pos=add(deck.pos,mul(sub(target,deck.pos),min(1,dt*2.4)));deck.spin+=dt*.3;
 let sp=!track&&spot?.now,amp=new Array(48).fill(0),quietNow=track?track.audio.paused:sp?!sp.playing:score.paused;
 // Spotify plays in its own app, so its ring breathes instead of reading the sound.
 if(sp){if(sp.playing)for(let i=0;i<48;i++)amp[i]=max(0,.22+.3*sin(time*3.1+i*.7)*sin(time*1.27+i*.23))}
 else if(analyser&&!quietNow){analyser.getByteFrequencyData(freq);for(let i=0;i<48;i++){let j=i<24?i:47-i;amp[i]=freq[2+j*2]/255}}
 let center=camera(deck.pos);if(center[2]<.8){deckEl.style.visibility='hidden';return}
 let [cx,cy]=project(center),k=F/center[2],tilt=.55+.18*sin(time*.27),pts=[];
 c.save();c.globalCompositeOperation='lighter';
 halo(cx,cy,k*1.5,'110,170,255',.35);halo(cx,cy,k*.35,'200,235,255',.5+.4*(amp[3]||0));
 for(let i=0;i<48;i++){
  let a=i/48*TAU,u=[cos(a),sin(a),0],base=add(deck.pos,rot(mul(u,.95),deck.spin,tilt,0)),tip=add(deck.pos,rot(mul(u,1.02+.08+amp[i]*.7),deck.spin,tilt,0));
  let A=camera(base),B=camera(tip);if(A[2]<.5||B[2]<.5)continue;
  let p=project(A),q=project(B);pts.push(p);
  line(p[0],p[1],q[0],q[1],rgb(150+amp[i]*90,210+amp[i]*40,255,.32+.6*amp[i]),max(1,F/A[2]*.03))
 }
 if(pts.length>2){c.globalAlpha=.5;path(pts);stroke('#bfe3ff',1);c.globalAlpha=1}
 c.restore();
 if(sp?.art){let r=k*.62;c.save();oval(cx,cy,r,r);c.clip();c.drawImage(sp.art,cx-r,cy-r,r*2,r*2);c.restore();oval(cx,cy,r,r);stroke('#d9eeffaa',1)}
 let a=.32+.1*sin(time*.27),back=mul(forward,-1);
 let Dn=add(mul(up,-cos(a)),mul(back,sin(a))),N=add(mul(back,cos(a)),mul(up,sin(a)));
 let css=planeCSS(sub(deck.pos,mul(up,1.3)),right,Dn,N,deckEl.offsetWidth,deckEl.offsetHeight);
 if(!css){deckEl.style.visibility='hidden';return}
 stage.style.perspective=F+'px';deckEl.style.visibility='';deckEl.style.transform=css
}

// Opened documents are panels in the space: anchored where they open, face-on and sharp,
// seen in perspective as you look or move around them.
let sheet=null;const stage=document.createElement('div');stage.id='stage';document.body.insertBefore(stage,$('selection'));stage.append(viewer,deckEl);
const isDoc=k=>!['space','collection','sound','current'].includes(k),docMode=()=>mode!=='space'&&isDoc(mode);
function dock(){if(player.parentNode!==document.body)document.body.insertBefore(player,menu)}
function openSheet(o){
 // Leave room for the music player: below the panel on a phone, beside it on a wide screen.
 let portrait=W<H,w=round(portrait?W*.92:min(W*.74,1000)),h=round(portrait?H*.58:H*.72),dx=portrait?0:W*.06+w/2-W/2,dy=portrait?H*.09:0;
 sheet={pos:add(cam.pos,add(mul(forward,F/100),add(mul(right,dx/100),mul(up,dy/100)))),R:[...right],Dn:mul(up,-1),N:mul(forward,-1),w,h,born:performance.now(),...(o?sheetFrom(o):{from:null,s0:1})};
 viewer.style.width=w+'px';viewer.style.height=h+'px';placeSheet(sheet.born)
}
// The CSS transform that puts a flat element on a plane in the space, 100 pixels to a unit.
function planeCSS(center,R,Dn,N,w,h){
 let rel=sub(center,cam.pos);if(dot(rel,forward)<.6)return null;
 let P=sub(rel,add(mul(R,w/200),mul(Dn,h/200))),v=d=>[dot(d,right),-dot(d,up),-dot(d,forward)];
 let a=v(R),b=v(Dn),n=v(N);
 return 'matrix3d('+[a[0],a[1],a[2],0,b[0],b[1],b[2],0,n[0],n[1],n[2],0,100*dot(P,right),-100*dot(P,up),F-100*dot(P,forward),1].map(x=>+x.toFixed(6)).join(',')+')'
}
function placeSheet(now){
 if(!sheet)return;
 // Opening, the panel grows out of its object and unfolds; closing, it folds back into it.
 let u=sheet.closing?1-clamp((now-sheet.closing)/430):clamp((now-sheet.born)/(reduced?1:900)),k=1-(1-u)**3;
 let hinge=(1-k)*1.2,ang=(1-k)*.35,s=mix(sheet.s0,1,k);
 let R=add(mul(sheet.R,cos(ang)),mul(sheet.N,sin(ang))),N0=add(mul(sheet.N,cos(ang)),mul(sheet.R,-sin(ang)));
 let Dn=add(mul(sheet.Dn,cos(hinge)),mul(N0,sin(hinge))),N=add(mul(N0,cos(hinge)),mul(sheet.Dn,-sin(hinge)));
 let center=sheet.from?add(mul(sheet.from,1-k),mul(sheet.pos,k)):sub(sheet.pos,mul(sheet.N,(1-k)*2.4));
 let css=planeCSS(center,mul(R,s),mul(Dn,s),N,sheet.w,sheet.h);
 if(!css){viewer.style.visibility='hidden';sheet.cur=null;return}
 sheet.cur={center,R,Dn,N,scale:s,alpha:min(1,k*2.5)};
 viewer.style.visibility='';viewer.style.opacity=min(1,k*2.5);stage.style.perspective=F+'px';viewer.style.transform=css
}

// PDFs are drawn page by page, so they can be read inside the space on any device.
let pdfLib=null;
async function loadPdf(){
 if(pdfLib)return pdfLib;
 let src=URL.createObjectURL(new Blob([$('pdflib').textContent],{type:'text/javascript'}));
 await new Promise((ok,no)=>{let s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=no;document.head.append(s)});
 pdfjsLib.GlobalWorkerOptions.workerSrc=URL.createObjectURL(new Blob([$('pdfworker').textContent],{type:'text/javascript'}));
 return pdfLib=pdfjsLib
}
async function renderPdf(file,ticket){
 let box=el('div','','pages',viewer),msg=el('p','Opening…','',box);
 try{
  let lib=await loadPdf(),doc=await lib.getDocument({data:new Uint8Array(await file.arrayBuffer()),isEvalSupported:false}).promise;
  if(ticket!==token)return;msg.remove();
  let width=box.clientWidth-24;
  for(let i=1;i<=doc.numPages;i++){
   let page=await doc.getPage(i);if(ticket!==token)return;
   let base=page.getViewport({scale:1}),vp=page.getViewport({scale:width/base.width*min(2.5,(devicePixelRatio||1)*1.3)});
   let cv=document.createElement('canvas');cv.width=vp.width;cv.height=vp.height;cv.style.width=width+'px';box.append(cv);
   await page.render({canvasContext:cv.getContext('2d'),viewport:vp}).promise
  }
 }catch{if(ticket===token)msg.textContent='This PDF could not be shown. Save the original to read it.'}
}

// Spotify: 0ni links to your account and controls the Spotify app; the sound itself plays there.
// Sign-in uses PKCE, so the page holds no secret. Tokens stay in this browser.
const spotKey='0ni.spotify',framed=(()=>{try{return window.top!==window}catch{return true}})();
let spot=null,spotTimer=null;
const spotRedirect=()=>location.origin+location.pathname.replace(/index\.html$/,'');
const b64url=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
function spotLoad(){try{spot=JSON.parse(localStorage.getItem(spotKey))||null}catch{spot=null}}
function spotSave(){try{localStorage.setItem(spotKey,JSON.stringify({clientId:spot.clientId,access:spot.access,refresh:spot.refresh,expires:spot.expires}))}catch{}}
function spotForget(){spot=null;clearTimeout(spotTimer);try{localStorage.removeItem(spotKey)}catch{}showPlayer();soundButton()}
async function spotLink(clientId){
 let verifier=b64url(crypto.getRandomValues(new Uint8Array(48))),challenge=b64url(await crypto.subtle.digest('SHA-256',enc.encode(verifier))),state=uid();
 try{sessionStorage.setItem('0ni.spotify.pkce',JSON.stringify({verifier,clientId,state}))}catch{notice('This browser blocks the storage Spotify sign-in needs.');return}
 location.href='https://accounts.spotify.com/authorize?'+new URLSearchParams({client_id:clientId,response_type:'code',redirect_uri:spotRedirect(),code_challenge_method:'S256',code_challenge:challenge,state,scope:'user-read-currently-playing user-read-playback-state user-modify-playback-state'})
}
async function spotToken(body){
 let r=await fetch('https://accounts.spotify.com/api/token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(body)});
 if(!r.ok)throw Error('token '+r.status);return r.json()
}
function spotKeep(r){spot.access=r.access_token;if(r.refresh_token)spot.refresh=r.refresh_token;spot.expires=Date.now()+(r.expires_in-60)*1000;spotSave()}
async function spotReturn(){
 let q=new URLSearchParams(location.search),code=q.get('code');
 if(!code&&!q.get('error'))return;
 let pk=null;try{pk=JSON.parse(sessionStorage.getItem('0ni.spotify.pkce'));sessionStorage.removeItem('0ni.spotify.pkce')}catch{}
 history.replaceState(null,'',spotRedirect()+location.hash);
 if(!pk)return;
 if(!code||q.get('state')!==pk.state){notice('Spotify was not linked.');return}
 try{
  let r=await spotToken({grant_type:'authorization_code',code,redirect_uri:spotRedirect(),client_id:pk.clientId,code_verifier:pk.verifier});
  spot={clientId:pk.clientId};spotKeep(r);notice('Spotify linked')
 }catch{spot=null;notice('Spotify could not be linked. Check the client ID and the redirect address.')}
}
async function spotApi(path,method='GET',again=true){
 if(!spot?.refresh)throw Error('unlinked');
 if(Date.now()>spot.expires){
  try{spotKeep(await spotToken({grant_type:'refresh_token',refresh_token:spot.refresh,client_id:spot.clientId}))}
  catch(e){if(/token 4/.test(e.message)){spotForget();notice('Spotify needs to be linked again.')}throw e}
 }
 let r=await fetch('https://api.spotify.com/v1'+path,{method,headers:{Authorization:'Bearer '+spot.access}});
 if(r.status===401&&again){spot.expires=0;return spotApi(path,method,false)}
 return r
}
async function spotPoll(){
 clearTimeout(spotTimer);if(!spot?.refresh)return;
 if(!document.hidden)try{
  let r=await spotApi('/me/player/currently-playing'),was=spot?.now;
  if(!spot)return;
  if(r.status===204)spot.now=null;
  else if(r.ok){
   let d=await r.json(),it=d.item;
   if(!it)spot.now=null;
   else{
    let url=(it.album?.images||[])[0]?.url;
    spot.now={id:it.id,name:it.name,artist:(it.artists||[]).map(a=>a.name).join(', '),playing:!!d.is_playing,art:was?.id===it.id?was.art:null};
    if(url&&!spot.now.art){let img=new Image();img.src=url;img.decode().then(()=>{if(spot?.now?.id===it.id)spot.now.art=img}).catch(()=>{})}
   }
  }
  if(was?.id!==spot.now?.id||was?.playing!==spot.now?.playing){showPlayer();soundButton()}
 }catch{}
 if(spot?.refresh)spotTimer=setTimeout(spotPoll,spot.now?.playing?4000:9000)
}
async function spotDo(path,method){
 try{
  let r=await spotApi(path,method);
  if(r.status===403)notice('Controlling Spotify needs Spotify Premium.');
  else if(r.status===404)notice('Open Spotify on one of your devices first.');
 }catch{notice('Spotify did not respond.')}
 setTimeout(spotPoll,600)
}
function spotToggle(){
 let n=spot.now;if(!n)return;n.playing=!n.playing;
 spotDo(n.playing?'/me/player/play':'/me/player/pause','PUT')
}

// The waveform button opens the music menu: the generated score and Spotify.
function musicMenu(){
 if(mode==='sound'){player.querySelector('button')?.click();return}
 if(!closeOrOpen('music','Music','help'))return;
 row(score?'pause':'play',score?'Stop the generated score':'Play the generated score',()=>{closeMenu();if(score)stopScore();else startScore();soundButton();showPlayer()},score?'On':'');
 el('p','A score generated for each space. It retunes as you move between spaces.');
 el('hr');el('div','Spotify','sub');
 if(spot?.refresh){
  if(spot.now)row('wave',spot.now.name,()=>{},spot.now.playing?'Playing':'Paused');
  else el('p','Nothing is playing in Spotify. Start something in the Spotify app and it appears in the space.');
  row('close','Unlink Spotify',()=>{closeMenu();spotForget();notice('Spotify unlinked')},'','danger');return
 }
 el('p','Link your Spotify account to see what is playing and control it from the space. The music plays in the Spotify app.');
 if(framed){el('p','Linking works when 0ni is opened from its own address, not inside another page.');return}
 let id=field('input','Spotify client ID',spot?.clientId||'');id.maxLength=64;id.autocomplete='off';id.spellcheck=false;
 el('p','Redirect address to add to your Spotify app:');
 let addr=el('div','','addr');el('code',spotRedirect(),'',addr);
 let copy=el('button','Copy','pill',addr);copy.onclick=()=>navigator.clipboard?.writeText(spotRedirect()).then(()=>notice('Address copied'),()=>notice('Copy the address by hand.'));
 let go=el('button','Link Spotify','pill primary');
 go.onclick=()=>{let v=id.value.trim();if(!/^[0-9a-f]{32}$/i.test(v)){notice('Enter the 32-character client ID from your Spotify app.');id.focus();return}spotLink(v)};
 id.onkeydown=e=>{if(e.key==='Enter')go.click()}
}

// Controls, selection, and camera navigation.
let menuName='',pinch=null,objectURL=null,token=0,dbPromise=null,ambient=false,audioCtx,voices=null,fieldX=0,fieldY=0,spin=1;
const pointers=new Map();
function bind(){
 control('sound','mute','Music',toggleAmbient);
 control('help','help','Controls (H)',help);
 control('expand','expand','Full screen (F)',fullscreen);
 control('add','plus','Add object (N)',addMenu,'Add object');
 control('back','return','Return to the previous space (Esc)',back,'<span>Return</span>');bindMore();
 $('home').onclick=recenter;$('where').onclick=$('locator').onclick=travel;
 $('restore').onchange=()=>{let f=$('restore').files[0];$('restore').value='';if(f)openCopy(f)};
 $('files').onchange=()=>{importFiles([...$('files').files]);$('files').value=''};
 document.addEventListener('fullscreenchange',()=>control('expand',document.fullscreenElement?'shrink':'expand',document.fullscreenElement?'Exit full screen':'Full screen (F)',fullscreen));
 document.addEventListener('pointerdown',e=>{
  if(!menu.hidden&&e.target!==scene&&!menu.contains(e.target)&&!e.target.closest('#add,#where,#locator,#help,#sound'))closeMenu();
 });
 scene.onpointerdown=down;scene.onpointermove=pointerMove;scene.onpointercancel=cancelDrag;scene.onpointerup=release;
 scene.oncontextmenu=e=>{e.preventDefault();let o=hit(e.clientX,e.clientY);if(o&&mode==='space')select(o,false)};
 scene.onwheel=e=>{
  e.preventDefault();if(!menu.hidden||mode!=='space'&&!docMode())return;
  let d=clamp(e.deltaY*(e.deltaMode?15:1),-200,200);
  if(drag&&(drag.o||drag.b)){depth(d*.016);return}
  if(!drag)dolly(-d*.017);
 };
 scene.onpointerleave=()=>{if(!drag)hover=null};
 window.addEventListener('keydown',keydown);window.addEventListener('keyup',e=>pressed.delete(e.key.toLowerCase()));
 window.addEventListener('blur',()=>{pressed.clear();cancelDrag();save()});

 window.addEventListener('dragover',e=>{e.preventDefault();if(mode==='space'&&menu.hidden)$('drop').hidden=false});
 window.addEventListener('dragleave',e=>{if(!e.relatedTarget)$('drop').hidden=true});
 window.addEventListener('drop',e=>{e.preventDefault();$('drop').hidden=true;if(mode==='space'){closeMenu();importFiles([...e.dataTransfer.files],e.clientX,e.clientY)}});
}
function rebuildTrail(){stack=state.trail.map(from=>({from}))}
function fullscreen(){
 try{let task=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();task?.catch(()=>notice('Full screen is unavailable in this browser.'))}
 catch{notice('Full screen is unavailable in this browser.')}
}
function closeMenu(){
 menu.hidden=true;menuName='';menu.replaceChildren();for(let id of ['help','where','add'])$(id).setAttribute('aria-expanded','false')
}
function closeOrOpen(id,title,where){
 if(menuName===id){closeMenu();return false}
 closeMenu();pressed.clear();menuName=id;
 menu.hidden=false;menu.className=where;menu.innerHTML='<div class="head"><h2 id="menuTitle"></h2><button class="close" aria-label="Close">'+icon('close')+'</button></div>';
 $('menuTitle').textContent=title;menu.querySelector('.close').onclick=closeMenu;
 if($(id))$(id).setAttribute('aria-expanded','true');menu.scrollTop=0;return true
}
function el(tag,txt,cls,parent=menu){
 let e=document.createElement(tag);if(txt)e.textContent=txt;if(cls)e.className=cls;parent.append(e);return e
}
function row(k,name,fn,extra='',cls=''){
 let b=el('button','','row '+cls);b.innerHTML=icon(k);el('span',name,null,b);if(extra)el('small',extra,null,b);b.onclick=fn;return b
}
function field(type,placeholder,value=''){
 let e=el(type);e.placeholder=placeholder;e.setAttribute('aria-label',placeholder);e.value=value;e.maxLength=type==='input'?65:50000;return e
}
function form(title,kind,onSave,val='',body=''){
 if(!vault){vaultForm();return}
 closeOrOpen('form',title,'center');
 let n=field('input',kind==='point'?'Location name':'Object name',val);
 let t=kind==='note'?field('textarea','Write a note',body):null;
 function commit(){
  if(!n.value.trim()){n.focus();notice('Enter a name first.');return}
  if(t&&!t.value.trim()){t.focus();notice('Write something to keep here.');return}
  let name=n.value.trim(),str=t?.value;closeMenu();onSave(name,str)
 }
 let submit=el('button',val?'Save changes':kind==='point'?'Save location':'Place in space','pill');
 submit.onclick=commit;n.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();if(t)t.focus();else commit()}};
 if(t)t.onkeydown=e=>{if(e.key==='Enter'&&(e.metaKey||e.ctrlKey))commit()};
 n.focus();n.select()
}
function help(){
 if(!closeOrOpen('help','Exploring 0ni','help'))return;
 for(let [n,v] of [
 ['Look around','Drag empty space'],['Move','Scroll, pinch or WASD'],['Teleport','Double-tap where to go'],['Observe','O or the eye'],['Rules of a space','R or the sliders'],['Music','Waveform button'],['Rise / descend','E / Q'],['Move faster','Hold Shift'],['Enter an object','Click or tap'],['Return / close','Esc'],['Place an object','Drop a file or press N'],['Reposition','Drag an object'],['Move inside','Drop it on a space'],['Change depth','Scroll while dragging'],['Select / group','Shift-click or hold'],['Travel','T or the compass'],['Recenter','Home or the 0ni mark']
 ]){let k=el('div','','keys');el('span',n,'',k);el('span',v,'',k)}
 el('hr');el('p','My universe opens a private space. Lock it before sharing this device. It locks automatically after 10 minutes without activity.');el('p','Your objects stay in this browser. Before clearing site data, use Add object → Keep a copy to export your universe.');el('p','Import a self-contained HTML file to view its code or run it. Only run files you trust.')
}
function addMenu(){
 if(!vault){vaultForm(firstForm(),()=>{if(mode==='space')addMenu()});return}
 if(mode!=='space'||!closeOrOpen('add','Add object','south'))return;
 deselect();
 row('upload','Import files',()=>{closeMenu();$('files').click()});
 row('note','Write a note',()=>form('New note','note',(name,text)=>place('note',name,{text})));
 row('gem','Create a space',()=>form('New space','space',name=>place('space',name)));
 row('group','Start a collection',()=>form('New collection','collection',name=>place('collection',name)));
 row('cube','Build',startBuild,'Forms');
 el('hr');row('drag','Arrange objects',()=>{closeMenu();arrange=true;toolbar()});
 row('download','Keep a copy',backups);
 el('p','Your files and layout are encrypted in this browser. Lock your universe when you finish.');storageLine()
}
const kindIcon=o=>({current:'wave',sound:'wave',audio:'wave',collection:'group',space:'gem',image:'image',video:'video',note:'note'}[o.kind]||'file');
function travel(){
 if(!closeOrOpen('where','Travel','north'))return;
 if(mode!=='space'){
  row('return','Return to '+space.name,back);
  if(live?.fileId)row('download','Save original file',()=>download(live));
  if(live?.kind==='note')row('edit','Edit note',()=>edit(live));return
 }
 if(world!=='root')row('return','Return to '+state.worlds[state.trail.at(-1)].name,back);
 row('travel',space.name,recenter,'Center');
 for(let s of space.spots){
  row('pin',s.name,()=>jump(s),s.custom?'Saved':'');
 }
 row('plus','Save current location',()=>form('Save location','point',name=>{
  space.spots.push({...structuredClone(cam),name,custom:true});save();notice('Location saved')
 }));
 if(space.items.length){
  el('hr');el('div','Objects here','sub');
  for(let o of space.items)row(kindIcon(o),o.name,()=>focus(o),'Locate')
 }
 if(space.spots.some(s=>s.custom)){
  el('hr');row('edit','Manage saved locations',()=>{
   closeOrOpen('spots','Saved locations','north');
   for(let s of space.spots.filter(s=>s.custom))row('remove',s.name,()=>{space.spots=space.spots.filter(v=>v!==s);save();closeMenu();notice('Location removed')},'Remove')
  })
 }
}
function pulse(x,y,length,kind,col,size){shift(x,y,length,kind,col,size)}
function jump(p,x=halfX,y=halfY){
 closeMenu();deselect();pressed.clear();drag=null;stopObserving();
 cam.pos=[...p.pos];cam.yaw=p.yaw;cam.pitch=p.pitch;
 dirty=true;orient();pulse(x,y,G?760:950,3);save();hints()
}
function focus(o){
 let d=(o.kind==='space'?13:7)*o.scale*min(1,F/(H*.87));
 jump({pos:add(o.at||o.pos,[0,0,-max(5,d)]),pitch:0,yaw:0})
}
function recenter(){if(mode!=='space'){back();return}jump(origin())}
function groupMembers(o){return o.group?space.items.filter(p=>p.group===o.group):[o]}
function toolbar(){
 let bar=$('selection');bar.replaceChildren();bar.hidden=!selected.length&&!arrange;
 hints();if(bar.hidden)return;
 function button(label,shape,fn){let b=el('button','','',bar);b.innerHTML=shape?icon(shape):'';if(label)b.append(label);b.onclick=fn;return b}
 if(!selected.length)el('span','Select objects to move or group','',bar).style.margin='0 8px';
 if(selected.length>0){
  let grouped=selected[0].group&&selected.every(p=>p.group===selected[0].group);
  if(selected.length>1)button(grouped?'Ungroup':'Group','group',()=>{
    let g=grouped?null:uid();for(let p of selected)p.group=g;save();notice(grouped?'Objects ungrouped':'Objects move together');deselect()
  });
  else button('Edit','edit',()=>options(selected[0]));
  button('Nearer','',()=>nudge(-1.2));button('Farther','',()=>nudge(1.2));
  if(vault){button('','movein',()=>moveMenu([...selected])).title='Move to…';button('','remove',()=>removeMany([...selected])).title='Remove'}
 }
 let b=button('','close',deselect);b.setAttribute('aria-label','Finish arranging')
}
function deselect(){selected=[];arrange=false;toolbar()}
function select(o,multi=true){
 let group=groupMembers(o);
 if(!multi)selected=group;
 else if(selected.includes(o))selected=selected.filter(a=>!group.includes(a));
 else selected.push(...group);
 arrange=true;toolbar()
}
function options(o){
 if(!vault){vaultForm();return}
 if(!closeOrOpen('options',o.name,'center'))return;
 row('edit',o.kind==='note'?'Edit note':'Rename',()=>edit(o));
 row('travel','Center on object',()=>focus(o));
 let tunes=state.worlds[o.id]?.items.filter(i=>i.kind==='audio')||[];
 if(tunes.length)row('wave','Play the music inside',()=>{closeMenu();playTrack(tunes,0)},tunes.length+' track'+(tunes.length>1?'s':''));
 if(o.fileId)row('download','Save original file',()=>download(o));
 row('movein','Move to…',()=>moveMenu(groupMembers(o)));
 row('remove','Remove from space',()=>{
  closeOrOpen('confirm','Remove '+o.name+'?','center');
  el('p',state.worlds[o.id]?'The space and everything inside it will be removed from this browser.':'This removes the object from this browser.');
  el('hr');row('remove','Remove object',()=>{erase(o);space.items=space.items.filter(a=>a!==o);closeMenu();deselect();labels();save()},'','danger');
  row('return','Cancel',closeMenu)
 },'','danger')
}
function erase(o){
 if(o.fileId&&vault)vault.deletes.push(o.fileId);
 if(state.worlds[o.id]){for(let item of state.worlds[o.id].items)erase(item);delete state.worlds[o.id]}
}
function edit(o){
 form(o.kind==='note'?'Edit note':'Rename object',o.kind,(name,text)=>{
  o.name=name;if(o.kind==='note')o.text=text;if(state.worlds[o.id])state.worlds[o.id].name=name;
  if(mode!=='space'){back()}deselect();labels();save()
 },o.name,o.text)
}
function hit(x,y){
 for(let i=screenItems.length-1;i>=0;i--){
  let p=screenItems[i];if(((x-p.x)/(p.w+9))**2+((y-p.y)/(p.h+9))**2<1.1)return p.o
 }return null
}
function quiet(){hint.classList.add('dim');clearTimeout(hintTimer);hintTimer=setTimeout(()=>hint.classList.remove('dim'),2200)}
function dolly(d){refineAt=performance.now()+144;cam.pos=add(cam.pos,mul(forward,d*stride()));quiet();later()}
function nudge(amount){
 if(!selected.length)return;
 amount=max(amount,2.35-min(...selected.map(o=>camera(o.pos)[2])));
 for(let o of selected)o.pos=add(o.pos,mul(forward,amount));save()
}
function down(e){
 if(!menu.hidden){closeMenu();return}if(e.button!==0)return;scene.setPointerCapture(e.pointerId);pointers.set(e.pointerId,[e.clientX,e.clientY]);scene.focus({preventScroll:true});
 if(mode==='current'){spin*=-1;return}
 if(mode!=='space'&&!docMode())return;
 if(pointers.size===2){
  if(drag)clearTimeout(drag.timer);
  pinch=spacing();drag=null;return
 }
 let x=e.clientX,y=e.clientY,b=building&&mode==='space'?pickBuild(x,y):null,o=mode==='space'&&!building?hit(x,y):null;
 drag={x,y,o,b,sx:x,sy:y,moved:false,id:e.pointerId,shift:e.shiftKey};
 if(b){drag.depth=camera(b.pos)[2];drag.start=ray(x,y,drag.depth);drag.from=[...b.pos];return}
 if(o){
  let members=selected.includes(o)?[...selected]:groupMembers(o);
  drag.items=members.map(v=>[v,[...v.pos]]);drag.depth=camera(o.pos)[2];drag.start=ray(x,y,drag.depth);
  drag.timer=setTimeout(()=>{if(drag&&!drag.moved){drag.hold=true;select(o,true)}},500)
 }
}
function spacing(){let [a,b]=[...pointers.values()];return hypot(a[0]-b[0],a[1]-b[1])}
function change(){
 let offset=sub(ray(drag.x,drag.y,drag.depth),drag.start);
 if(drag.b){drag.b.pos=add(drag.from,offset);let e=builds.get(drag.b.id);if(e)e.M=buildModel(drag.b);if(!G)syncBuilds();return}
 for(let [o,p] of drag.items)o.pos=add(p,offset);
 // Over a space or collection, letting go moves what you carry inside it.
 dropTarget=null;let moving=drag.items.map(i=>i[0]);
 for(let i=screenItems.length-1;i>=0;i--){let p=screenItems[i];if(moving.includes(p.o)||!['space','collection'].includes(p.o.kind))continue;if(((drag.x-p.x)/(p.w+9))**2+((drag.y-p.y)/(p.h+9))**2<1){dropTarget=p.o;break}}
}
function depth(d){
 drag.depth=max(2.7,drag.depth+d);drag.moved=true;clearTimeout(drag.timer);change()
}
function pointerMove(e){
 let x=e.clientX,y=e.clientY;
 if(pointers.has(e.pointerId))pointers.set(e.pointerId,[x,y]);
 if(mode==='current'){fieldX=2*x/W-1;fieldY=2*y/H-1;return}
 if(mode==='sound'){strength=clamp(1-y/H);if(voices)voices.filter.frequency.setTargetAtTime(350+strength*2800,audioCtx.currentTime,.14);return}
 if(mode!=='space'&&!docMode())return;
 if(pinch!=null&&pointers.size>=2){let d=spacing();dolly((d-pinch)*.045);pinch=d;return}
 if(!drag){hover=mode==='space'?hit(x,y):null;scene.style.cursor=hover?'pointer':'grab';return}
 if(drag.id!==e.pointerId)return;
 if(!drag.moved&&hypot(x-drag.sx,y-drag.sy)<5)return;
 drag.moved=true;clearTimeout(drag.timer);quiet();
 let dx=x-drag.x,dy=y-drag.y;drag.x=x;drag.y=y;
 scene.style.cursor='grabbing';
 if(drag.o||drag.b){change()}
 else{
  cam.yaw-=dx*.0029;cam.pitch=clamp(cam.pitch+dy*.0029,-1.535,1.535);orient();later()
 }
}
function cancelDrag(){if(drag)clearTimeout(drag.timer);drag=null;pinch=null;dropTarget=null;pointers.clear();scene.style.cursor='grab'}
function release(e){
 pointers.delete(e.pointerId);
 if(pinch!==null){if(pointers.size<2)pinch=null;save();return}
 if(!drag||drag.id!==e.pointerId)return;
 let d=drag,target=dropTarget;cancelDrag();if(d.hold&&!d.moved)return;
 if(d.b){if(!d.moved){buildSel=d.b.id;buildBar()}else save();return}
 if(d.moved&&target&&d.o){let list=d.items.map(i=>i[0]);for(let [o,p] of d.items)o.pos=p;worldFor(target);moveTo(list,target.id,target.name);return}
 if(d.moved){
  save();if(d.o)notice(!vault?'Open My universe to keep your layout.':d.items.length>1?'Group placed':'Object placed')
 }else if(d.o)activate(d.o,d.shift);
 else{
  let now=performance.now();
  if(lastTap&&now-lastTap.t<360&&hypot(d.sx-lastTap.x,d.sy-lastTap.y)<36){lastTap=null;teleport(d.sx,d.sy);return}
  lastTap={t:now,x:d.sx,y:d.sy};
  if(building&&buildSel){buildSel=null;buildBar()}
  else if(arrange||selected.length)deselect()
 }
}
function keydown(e){
 let k=e.key.toLowerCase();
 if(k==='escape'){
  if(!menu.hidden)closeMenu();else if(building)endBuild();else if(arrange)deselect();else if(world!=='root'||mode!=='space')back();return
 }
 if(e.ctrlKey||e.altKey||e.metaKey||e.target.closest('input,textarea,video,audio'))return;
 if(k==='h'||k==='?'){help();return}
 if(k==='t'){travel();return}
 if(k==='r'&&mode==='space'){rulesMenu();return}
 if(!menu.hidden)return;
 if(k==='o'&&mode==='space'){startObserving();return}
 if(k==='f'){fullscreen();return}
 if(k==='home'){e.preventDefault();recenter();return}
 if(mode!=='space'&&!docMode())return;
 if(k==='n'&&mode==='space'){addMenu();return}
 if(['w','a','s','d','q','e','arrowup','arrowdown','arrowleft','arrowright','shift'].includes(k)){e.preventDefault();pressed.add(k)}
}
function move(dt){
 if(!pressed.size||mode!=='space'&&!docMode()||drag)return;
 let key=(a,b)=>Number(pressed.has(a))-Number(pressed.has(b));
 let u=key('d','a'),v=key('e','q'),w=key('w','s'),ya=key('arrowright','arrowleft'),pi=key('arrowup','arrowdown');
 if(!(u||v||w||ya||pi))return;
 cam.yaw+=ya*dt*1.28;cam.pitch=clamp(cam.pitch+pi*dt*1.23,-1.535,1.535);orient();
 let delta=add(add(mul(right,u),mul(forward,w)),[0,v,0]);
 cam.pos=add(cam.pos,mul(unit(delta),dt*(pressed.has('shift')?60:6.4)*stride()));quiet();later()
}
// Layers retain camera poses and a dim, frozen view of the world outside.
function capture(){
 let s=surface(min(scene.width,1360),min(scene.width,1360)*H/W);s.getContext('2d').drawImage(scene,0,0,s.width,s.height);return s
}
function activate(o,modifier){
 if(arrange||modifier){select(o,true);return}
 enter(o)
}
function enter(o){
 let at=screenItems.find(s=>s.o===o);
 closeMenu();cancelDrag();pressed.clear();hover=null;selected=[];stopObserving();
 // The object you chose expands: its own environment unfolds from it around you.
 if(o.kind==='space'||o.kind==='collection')pulse(at?.x,at?.y,1750,1,glowOf(o),at?min(.5,at.h/H*1.4):.12);
 stack.push({from:world});
 if(o.kind==='collection'||o.kind==='space'){
  if(!state.worlds[o.id])state.worlds[o.id]={name:o.name,items:[],cam:origin(),spots:[],color:(abs(hash(o.id))%81)-41};
  state.trail.push(world);initSpace(o.id);if(G){G.formAt=performance.now()+380;G.formLen=2300}save();return
 }
 live=o;mode=o.kind;dirty=true;screenItems=[];$('labels').replaceChildren();$('where').firstElementChild.textContent=o.name;document.title=vault?'0ni · Private universe':'0ni · '+o.name;
 $('back').hidden=false;$('add').hidden=true;$('locator').hidden=true;$('observe').hidden=true;
 viewer.hidden=!isDoc(o.kind);if(isDoc(o.kind)){openSheet(o);viewer.prepend(player)}player.hidden=false;hints();showContent(o,++token)
}
function back(){
 closeMenu();cancelDrag();pressed.clear();
 if(!stack.length)return;
 if(docMode()&&sheet&&!sheet.done){
  if(!sheet.closing){sheet.closing=performance.now();let s=sheet;setTimeout(()=>{if(sheet===s){s.done=true;back()}},reduced?0:440)}
  return
 }
 token++;let from=stack.pop().from,wasSpace=mode==='space',left=world;sheet=null;
 if(mode==='space')state.trail.pop();
 else{
  $('sound').hidden=false;if(mode==='sound'&&voices)stopTone();
  viewer.querySelectorAll('video,audio').forEach(e=>{e.pause();e.removeAttribute('src');e.load()});
  if(objectURL)URL.revokeObjectURL(objectURL);objectURL=null;
  viewer.replaceChildren();viewer.hidden=true;player.replaceChildren();player.hidden=true;dock();live=null;
 }
 initSpace(from);
 if(wasSpace){
  // Leaving: the space you were in collapses back into its object, which stays where it was.
  let o=space.items.find(i=>i.id===left),p=o&&camera(posOf(o)),q=p&&p[2]>.8?project(p):null;
  if(G)G.formAt=0;
  pulse(q?clamp(q[0],0,W):halfX,q?clamp(q[1],0,H):halfY,1300,2,o?glowOf(o):undefined,q&&o?min(.4,F/q[2]*(o.scale||1)/H*2):.12)
 }
 save()
}
function place(kind,name,more={},at=null){
 let o=obj(uid(),name,kind,at||safeSpot(),kind==='space'?.66:kind==='collection'?1.17:1.4,more);
 space.items.push(o);labels();save();hints();
 if(!at)notice('Placed. Drag to reposition.');
 return o
}
function safeSpot(){
 let candidates=[[.32,.28],[.68,.28],[.32,.68],[.68,.68],[.5,.37],[.5,.68],[.175,.48],[.825,.48]],best,dist=-Infinity;
 let levels=1+floor(space.items.length/7);
 for(let i=1;i<=levels*12;i++){
  let a=i*2.399963,rad=.36*sqrt(i/(levels*12));candidates.push([.5+rad*cos(a),.46+.87*rad*sin(a)])
 }
 for(let [u,v] of candidates){
  let a=ray(W*u,H*v,11.4),d=min(...space.items.map(o=>{
   let q=camera(o.pos);if(q[2]<.1)return Infinity;let p=project(q);return hypot(p[0]-u*W,p[1]-v*H)-F/q[2]*o.scale
  }));
  if(d>dist){dist=d;best=a}
 }
 return best
}
function fileKind(f){
 if(/\.html?$/i.test(f.name)||f.type==='text/html')return 'html';
 for(let s of ['image','audio','video','text'])if(f.type.startsWith(s+'/'))return s;
 if(/\.pdf$/i.test(f.name))return 'pdf';
 if(/\.(js|ts|md|py|html?|yaml|xml|css|json|csv|log|c|cpp|h|java|rs|rb|php|go|txt|sh|jsx|tsx|toml|yml)$/i.test(f.name))return 'text';
 return 'file'
}
async function importFiles(files,x,y){
 if(!files.length)return;
 if(!vault){vaultForm(firstForm(),()=>notice('Drop your files again inside your private universe.'));return}
 const owner=vault;
 deselect();let dest=space,count=0,failed=0;
 for(let file of files){
  if(space!==dest||mode!=='space')break;
  let id=uid(),kind=fileKind(file);
  try{
   await fileOp('put',id,file);
   if(owner!==vault)break;
   if(space!==dest||mode!=='space'){await fileOp('delete',id);break}
   let spot=x!==undefined&&count===0?ray(x,y,10):safeSpot();
   place(kind,file.name,{fileId:id,bytes:file.size,mime:file.type},spot);count++
  }catch(e){failed++}
 }
 if(vault!==owner)return;
 notice(failed?count+' placed. '+failed+' failed. Check available browser storage.':count+' object'+(count===1?'':'s')+' placed')
}
async function thumbnail(o){
 if(o.loading)return;transient(o,'loading',true);
 let url;try{
  let file=await fileOp('get',o.fileId);if(!file)return;
  url=URL.createObjectURL(file);let img=new Image();img.src=url;await img.decode();
  let w=min(640,img.width),canvas=surface(w,max(1,round(w*img.height/img.width)));canvas.getContext('2d').drawImage(img,0,0,w,canvas.height);
  transient(o,'img',canvas)
 }catch{}finally{if(url)URL.revokeObjectURL(url);o.loading=false}
}
async function download(o){
 try{
  let file=await fileOp('get',o.fileId);if(!file)throw Error();
  takeCopy(file,file.name||o.name)
 }catch{notice('This browser no longer has the original file.')}
}
function playButton(k,name,fn){
 let b=el('button','','',player);b.innerHTML=icon(k);b.setAttribute('aria-label',name);b.title=name;b.onclick=fn;return b
}
async function showContent(o,ticket){
 if(o.kind==='current'){
  fieldX=fieldY=0;el('span','Move to bend the field · Tap to reverse','',player);return
 }
 if(o.kind==='sound'){
  if(voices)stopTone();
  $('sound').hidden=true;let enabled=startTone(true);
  let b=playButton(enabled?'pause':'play',enabled?'Pause':'Play',()=>{
   if(voices){stopTone();enabled=false}else enabled=startTone(true);
   b.innerHTML=icon(enabled?'pause':'play');b.title=enabled?'Pause':'Play';b.setAttribute('aria-label',b.title)
  });
  el('span','Move vertically to shape the sound','',player);
  return
 }
 if(o.kind==='note'){el('pre',o.text,'note',viewer);playButton('edit','Edit note',()=>edit(o));return}
 if(o.art){
  let image=el('img','','',viewer);image.alt=o.name;image.src=textures[o.art].src;player.hidden=true;return
 }
 el('span',o.name,'',player);playButton('download','Save original file',()=>download(o));
 try{
  let file=await fileOp('get',o.fileId);if(token!==ticket)return;if(!file)throw Error();
  if(o.kind==='html'){let txt=await file.text();if(ticket===token)htmlExperiment(file,txt,ticket);return}
  if(o.kind==='text'){
   let txt=await file.slice(0,2000000).text();if(token!==ticket)return;
   el('pre',txt+(file.size>2000000?'\n\nPreview limited to 2 MB. Save the original for the full file.':''),'',viewer);return
  }
  if(o.kind==='file'){el('pre',file.name+'\n'+(file.type||'File')+' · '+(file.size/1024).toFixed(1)+' KB\n\nSave a copy to open it in its original app.','note',viewer);return}
  objectURL=URL.createObjectURL(o.kind==='pdf'?new Blob([file],{type:'application/pdf'}):file);
  if(o.kind==='pdf'){renderPdf(file,ticket);return}
  let media=el(o.kind==='image'?'img':o.kind,'','',viewer);
  media.onerror=()=>{if(ticket!==token)return;media.remove();el('pre','This browser cannot preview the file. Save a copy to open it locally.','note',viewer)};
  if(o.kind==='image')media.alt=o.name;
  else{media.controls=true;media.playsInline=true;if(voices)stopTone()}
  media.src=objectURL;
  if(o.kind==='audio'){
   let keep=playButton('wave','Keep playing while exploring',()=>{let list=space.items.filter(i=>i.kind==='audio'),at=media.currentTime;media.pause();back();playTrack(list,list.indexOf(o),at)});
   keep.append('Keep playing')
  }
 }catch{if(token===ticket)el('pre','This browser no longer has the file. Import it again from the original.','note',viewer)}
}
// A slowly detuned chord and independently modulated partials. Audio starts on user interaction.
function startTone(deep){
 try{
  audioCtx??=new (window.AudioContext||window.webkitAudioContext)();let a=audioCtx;a.resume();
  let bus=a.createGain(),filter=a.createBiquadFilter();filter.type='lowpass';filter.frequency.value=deep?1600:470;
  bus.gain.value=0;bus.gain.setTargetAtTime(deep?.23:.108,a.currentTime,.48);bus.connect(filter);filter.connect(a.destination);
  let sources=[],hz=live?.id==='echo'?82.405:65.4064;
  for(let [i,h] of (deep?[1,1.5,2,2.004,2.5,3,4.006,4.5,6,8]:[1,1.5,2,2.005,3,4]).entries()){
   let osc=a.createOscillator(),g=a.createGain(),lfo=a.createOscillator(),m=a.createGain(),vol=.18/(1+i*.31);
   osc.type=deep&&i>4?'triangle':'sine';osc.frequency.value=hz*h;g.gain.value=vol;
   lfo.frequency.value=.027+i*.013;m.gain.value=vol*.87;lfo.connect(m);m.connect(g.gain);
   osc.connect(g);g.connect(bus);osc.start();lfo.start();sources.push(osc,lfo)
  }
  voices={sources,filter,bus};return true
 }catch{notice('Sound is unavailable in this browser.');return false}
}
function stopTone(){
 if(!voices)return;
 let t=audioCtx.currentTime,{sources,bus,filter}=voices;
 bus.gain.setTargetAtTime(0,t,.065);sources.forEach(s=>s.stop(t+.42));voices=null;
 setTimeout(()=>{filter.disconnect();bus.disconnect()},800)
}
function toggleAmbient(){musicMenu()}


// A binary .0ni archive holds a manifest followed by original files, without base64 overhead.
// Each restore becomes its own collection, with fresh identities to keep the existing spaces intact.
function takeCopy(blob,filename){
 let url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=filename;
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000)
}
function backups(){
 if(!closeOrOpen('backup','Keep a copy','center'))return;
 el('p','Export your files, notes and layout as an encrypted .0ni backup. You will need your current passphrase to open it.');
 el('hr');row('download','Export universe',archive);
 row('upload','Open a saved copy',()=>{$('restore').click()});
 el('p','Opening a copy places it inside a new collection here. Your current spaces stay intact.')
}
async function archive(){
 let v=vault;if(!v)return;
 closeMenu();notice('Preparing your copy…');
 try{
  let snapshot=JSON.parse(JSON.stringify(state.worlds)),parts=[];
  for(let w of Object.values(snapshot))for(let item of w.items)if(item.fileId){
   let f=await fileOp('get',item.fileId);if(!f)throw Error();
   item.filename=f.name;item.bytes=f.size;item.mime=f.type;parts.push(f)
  }
  let data=new TextEncoder().encode(JSON.stringify(snapshot));
  let head=new Uint8Array([48,110,105,1,0,0,0,0]);new DataView(head.buffer).setUint32(4,data.length);
  const packed=await cryptBlob(v.key,'0ni/backup/2',new Blob([head,data,...parts]),false,v);
  if(v!==vault)return;
  takeCopy(new Blob([new Uint8Array([48,110,105,2]),v.salt,packed],{type:'application/octet-stream'}),'0ni-'+new Date().toISOString().slice(0,10)+'.0ni');
  notice('Universe copy prepared')
 }catch{notice('Could not include every file. No partial copy was saved.')}
}
async function restoreCopy(file){
 let owner=vault;if(!owner)return;
 let dest=space,attempted=[],temp={},groups=new Map(),refs=new Map(),parents=new Set();
 closeMenu();notice('Opening your copy…');
 try{
  const require=ok=>{if(!ok)throw Error()};
  let h=new DataView(await file.slice(0,8).arrayBuffer());require(h.getUint32(0)===0x306e6901);
  let offset=8+h.getUint32(4);require(offset<=file.size&&offset<33554432);
  let input=JSON.parse(await file.slice(8,offset).text());
  const position=p=>{require(Array.isArray(p)&&p.length===3&&p.every(u=>Number.isFinite(u)&&abs(u)<1e9));return p};
  function pose(p){require(Number.isFinite(p.yaw)&&Number.isFinite(p.pitch));return {pos:position(p.pos),yaw:p.yaw,pitch:p.pitch}}
  for(let [id,w] of Object.entries(input)){require(id.length<120&&Array.isArray(w.items)&&Array.isArray(w.spots));refs.set(id,uid())}
  require(refs.has('root'));let binaries=[];
  const clean=u=>String(u||'Untitled').slice(0,180);
  for(let [id,w] of Object.entries(input)){
   let layout=w.layout||id;
   let s={name:clean(w.name),cam:pose(w.cam),color:Number.isFinite(w.color)?w.color:0,layout:clean(layout),spots:w.spots.map(v=>({...pose(v),custom:!!v.custom,name:clean(v.name)})),items:[]};
   temp[refs.get(id)]=s;
   for(let o of w.items){
    require(['image','text','note','collection','space','file','sound','current','pdf','audio','video','html'].includes(o.kind));
    let subspace=refs.get(o.id);
    if(subspace){require(o.id!=='root'&&!parents.has(o.id)&&['space','collection'].includes(o.kind));parents.add(o.id)}
    let item=obj(subspace||uid(),clean(o.name),o.kind,position(o.pos),clamp(Number(o.scale)||1,.1,10));
    if(o.group){if(!groups.has(o.group))groups.set(o.group,uid());item.group=groups.get(o.group)}
    if(o.text)item.text=String(o.text).slice(0,50000);
    if(o.art&&['sky','alpine','moon'].includes(o.art))item.art=o.art;
    if(o.fileId){
     require(Number.isSafeInteger(o.bytes)&&o.bytes>=0&&offset+o.bytes<=file.size);
     let f=new File([file.slice(offset,offset+o.bytes)],clean(o.filename||o.name),{type:String(o.mime||'')});
     item.fileId=uid();item.bytes=f.size;item.mime=f.type;item.kind=fileKind(f);binaries.push([item.fileId,f]);offset+=f.size;
    }
    s.items.push(item)
   }
  }
  require(offset===file.size&&parents.size===refs.size-1);
  let seen=new Set(),visit=[refs.get('root')];
  while(visit.length){let id=visit.pop();require(!seen.has(id));seen.add(id);for(let o of temp[id].items)if(temp[o.id])visit.push(o.id)}
  require(seen.size===refs.size);
  for(let [id,f] of binaries){require(owner===vault);attempted.push(id);await fileOp('put',id,f,owner)}
  require(space===dest&&mode==='space');
  let link=obj(refs.get('root'),'Saved universe','collection',safeSpot(),1.13);
  temp[link.id].name=link.name;
  Object.assign(state.worlds,temp);space.items.push(link);
  labels();hints();await save();if(owner===vault&&!owner.failed)notice('Saved universe added as a collection')
 }catch(e){if(owner!==vault)return;for(let id of attempted)fileOp('delete',id,null,owner).catch(()=>{});notice('Could not open this copy. Check the file and browser storage.')}
}
function htmlExperiment(file,txt,ticket){
 let source=el('pre',txt.length>2000000?txt.slice(0,2000000)+'\n…':txt,'',viewer),frame;
 let run=playButton('play','Run HTML',toggle);run.append('Run HTML');
 function toggle(){
  if(frame){frame.remove();frame=null;source.hidden=false;run.innerHTML=icon('play')+'Run HTML';run.setAttribute('aria-label','Run HTML');return}
  if(ticket!==token)return;
  frame=document.createElement('iframe');frame.setAttribute('sandbox','allow-scripts');frame.setAttribute('referrerpolicy','no-referrer');
  frame.title=file.name;
  frame.srcdoc='<!DOCTYPE html><meta http-equiv="Content-Security-Policy" content="default-src &#39;none&#39;\x3b script-src &#39;unsafe-inline&#39; blob: data:\x3b style-src &#39;unsafe-inline&#39; data:\x3b img-src blob: data:\x3b media-src blob: data:\x3b font-src data:\x3b base-uri &#39;none&#39;\x3b form-action &#39;none&#39;">'+txt;
  source.hidden=true;viewer.append(frame);run.innerHTML=icon('file')+'Code';run.setAttribute('aria-label','View code')
 }
}


// Only the public sample is available on startup. A vault has no remote user record.
// Its name locates a local record. Its passphrase derives a nonextractable key in memory.
let vault=null,lastActive=0,activityTimer,authAttempt=0;
const enc=new TextEncoder(),dec=new TextDecoder(),randBytes=n=>crypto.getRandomValues(new Uint8Array(n));
const hex=data=>Array.from(new Uint8Array(data),v=>v.toString(16).padStart(2,'0')).join('');
const uid=()=>hex(randBytes(16));
const privateDB='0ni.sealed.v2';
function storage(){
 if(!dbPromise)dbPromise=new Promise((resolve,reject)=>{
  let request=indexedDB.open(privateDB,1);
  request.onupgradeneeded=()=>request.result.createObjectStore('sealed');
  request.onsuccess=()=>resolve(request.result);request.onerror=request.onblocked=()=>reject(Error('Storage unavailable'))
 }).catch(e=>{dbPromise=null;throw e});
 return dbPromise
}
async function transact(write,job){
 const db=await storage();
 return new Promise((resolve,reject)=>{
  let tx=db.transaction('sealed',write?'readwrite':'readonly'),s=tx.objectStore('sealed'),req;
  tx.oncomplete=()=>resolve(req?.result);tx.onabort=()=>reject(tx.error||Error('A newer copy is open elsewhere.'));
  try{req=job(s,tx)}catch(e){tx.abort();reject(e)}
 })
}
const record=k=>transact(false,s=>s.get(k));
async function derive(pass,salt){
 let material=await crypto.subtle.importKey('raw',enc.encode(pass),'PBKDF2',false,['deriveKey']);
 return crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',iterations:600000,salt},material,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])
}
async function seal(key,context,bytes){
 const iv=randBytes(12);
 const body=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:enc.encode(context)},key,bytes);
 return new Blob([iv,body])
}
async function unseal(key,context,blob){
 const data=new Uint8Array(await blob.arrayBuffer());
 return crypto.subtle.decrypt({name:'AES-GCM',iv:data.subarray(0,12),additionalData:enc.encode(context)},key,data.subarray(12))
}
// Bounded chunks allow audio, video and full backups. Bind the order, length, purpose
// and random record ID to each authenticated chunk.
async function cryptBlob(key,purpose,input,reading=false,owner=vault){
 const block=4*1024*1024;
 const tag=reading?new Uint8Array(await input.slice(0,16).arrayBuffer()):randBytes(16);
 const step=reading?block+28:block,start=reading?16:0,count=Math.ceil((input.size-start)/step);
 if(count<1)throw Error('Empty record');
 let parts=reading?[]:[tag],context=purpose+'/'+hex(tag)+'/'+count+'/';
 for(let i=0;i<count;i++){
  if(!owner||vault!==owner)throw Error('Locked');
  const part=input.slice(start+i*step,start+(i+1)*step);
  parts.push(reading?await unseal(key,context+i,part):await seal(key,context+i,await part.arrayBuffer()))
 }
 return new Blob(parts)
}
async function fileOp(action,id,file,v=vault){
 if(!v||v!==vault)throw Error('Locked');
 const index='file/'+v.id+'/'+id;
 if(action==='delete')return transact(true,s=>s.delete(index));
 if(action==='put'){
  const info=enc.encode(JSON.stringify([file.name,file.type]));
  let header=new Uint8Array(4);new DataView(header.buffer).setUint32(0,info.length);
  let blob=await cryptBlob(v.key,index,new Blob([header,info,file]),false,v);
  if(v!==vault)throw Error('Locked');
  return transact(true,s=>s.add(blob,index))
 }
 const sealed=await record(index);if(!sealed)return;
 const raw=await cryptBlob(v.key,index,sealed,true,v);
 const length=new DataView(await raw.slice(0,4).arrayBuffer()).getUint32(0);
 const [name,type]=JSON.parse(await raw.slice(4,4+length).text());
 if(v!==vault)throw Error('Locked');
 return new File([raw.slice(4+length)],name,{type})
}
function makeVault(id,salt,key,rev=0){
 return {id,salt,key,rev,pending:Promise.resolve(),latest:'',deletes:[],failed:false}
}
async function persist(v,raw,removed=[]){
 const {id,salt,key,rev}=v;
 const box=await seal(key,'layout/'+id+'/'+(rev+1),enc.encode(raw));
 await transact(true,(s,tx)=>{
  const next={salt,box,rev:rev+1};
  if(!rev)return s.add(next,id);
  let prev=s.get(id);
  prev.onsuccess=()=>{
   if(prev.result?.rev!==rev){tx.abort();return}
   s.put(next,id);
   for(let file of removed)s.delete('file/'+id+'/'+file)
  }
 });
 v.rev++;v.failed=false
}
function save(){
 clearTimeout(pendingSave);
 let v=vault;if(!v)return;
 let raw=JSON.stringify(state);
 if(raw===v.latest&&!v.deletes.length)return v.pending;
 v.latest=raw;
 let deletes=v.deletes.splice(0);
 v.pending=v.pending.then(()=>persist(v,raw,deletes)).then(()=>{
  if(v===vault)warning('')
 }).catch(()=>{
  v.failed=true;v.latest='';v.deletes.push(...deletes);
  if(v===vault)warning('Changes are unsaved. Export a copy and check browser storage or other open tabs.')
 });
 return v.pending
}
function vaultButton(){
 $('private').hidden=false;
 let label=vault?'Lock':'My universe';
 control('private',vault?'locked':'private',vault?'Lock universe':'My universe',vault?()=>lockVault():()=>vaultForm(),'<span>'+label+'</span>');
 $('private').classList.toggle('inside',!!vault)
}
function firstForm(){
 try{return localStorage.getItem('0ni.hasSealed')?'open':'create'}catch{return 'create'}
}
function vaultForm(which=firstForm(),after=null){
 closeMenu();cancelDrag();if(vault)return;
 const create=which==='create',attempt=++authAttempt;
 closeOrOpen('vault',create?'Create your universe':'Open your universe','center');
 if(!window.crypto?.subtle||!window.indexedDB){el('p','Private storage needs HTTPS and browser storage. The public world is still available.');return}
 el('p',create?'Choose a name and a unique passphrase. Your files and spaces are encrypted in this browser.':'Enter the name and passphrase you used in this browser.','vaultIntro');
 const name=field('input','Universe name');name.autocomplete='off';name.autocapitalize='none';name.spellcheck=false;
 const pass=field('input',create?'Passphrase (12+ characters)':'Passphrase');pass.type='password';pass.maxLength=512;pass.autocomplete='off';
 let again;
 if(create){again=field('input','Repeat passphrase');again.type='password';again.maxLength=512;again.autocomplete='off'}
 let err=el('div','','formError');err.setAttribute('role','alert');
 let go=el('button',create?'Create universe':'Unlock universe','pill primary');
 let swap=el('button',create?'Open an existing universe':'Create a new universe','swap');
 swap.onclick=()=>vaultForm(create?'open':'create',after);
 el('hr');el('p',create?'There is no password reset. Keep both details safe. Export a copy before changing devices or clearing browser data.':'Each browser has separate storage. To import a backup on a new device, create a universe here first.');
 function active(){return name.isConnected&&attempt===authAttempt&&!vault}
 async function submit(){
  if(go.disabled||!active())return;
  let label=name.value.trim().normalize('NFC').toLowerCase();
  let phrase=pass.value;
  if(!label||!phrase){err.textContent='Enter a name and passphrase.';return}
  if(create&&Array.from(phrase.trim()).length<12){err.textContent='Use at least 12 characters.';return}
  if(create&&phrase!==again.value){err.textContent='The passphrases do not match.';return}
  go.disabled=true;go.textContent=create?'Creating…':'Opening…';err.textContent='';
  try{
   let id=hex(await crypto.subtle.digest('SHA-256',enc.encode('0ni/local/'+label)));
   let row=await record(id);
   if(create&&row){err.textContent='This name is in use on this device. Choose another or unlock it.';return}
   let salt=row?.salt||randBytes(16),key=await derive(phrase,salt);phrase='';
   if(!active())return;
   const v=makeVault(id,salt,key,row?.rev||0);
   let data;
   if(create){
    data=mode==='space'?JSON.parse(JSON.stringify(state)):seed();
    v.latest=JSON.stringify(data);await persist(v,v.latest)
   }else{
    try{
     data=JSON.parse(dec.decode(await unseal(key,'layout/'+id+'/'+v.rev,row.box)));
     v.latest=JSON.stringify(data)
    }catch{err.textContent='Could not unlock this universe. Check the name, passphrase and browser.';pass.value='';pass.focus();return}
   }
   if(!active())return;
   pass.value='';if(again)again.value='';name.value='';
   try{localStorage.setItem('0ni.hasSealed','1')}catch{}
   switchWorld(data,v);notice(create?'Private universe created':'Universe unlocked');
   try{navigator.storage?.persist?.()}catch{}
   if(after)after()
  }catch(e){if(active())err.textContent='Could not access private storage. Check browser permissions and free space.'}
  finally{if(active()){go.disabled=false;go.textContent=create?'Create universe':'Unlock universe'}}
 }
 go.onclick=submit;
 for(let f of [name,pass,again].filter(Boolean))f.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();if(f===name)pass.focus();else if(create&&f===pass)again.focus();else submit()}};
 name.focus()
}
function switchWorld(data,v){
 clearTimeout(pendingSave);clearTimeout(toastTimer);clearInterval(activityTimer);token++;authAttempt++;
 closeMenu();pressed.clear();cancelDrag();
 if(voices)stopTone();stopTrack(true);sheet=null;
 $('sound').hidden=false;soundButton();showPlayer();
 viewer.querySelectorAll('video,audio').forEach(e=>{e.pause();e.removeAttribute('src');e.load()});
 if(objectURL)URL.revokeObjectURL(objectURL);objectURL=null;
 for(let id of ['files','restore'])$(id).value='';
 viewer.replaceChildren();viewer.hidden=true;player.replaceChildren();player.hidden=true;dock();live=null;
 $('toast').textContent='';$('selection').hidden=true;$('selection').replaceChildren();
 $('drop').hidden=true;selected=[];arrange=false;stack=[];ghost=null;hover=null;warning('');
 under.clearRect(0,0,W,H);ctx.clearRect(0,0,W,H);
 state=data;vault=v;lastActive=Date.now();
 stopObserving();initSpace(state.current);rebuildTrail();vaultButton();pulse();if(G){G.formAt=performance.now()+300;G.formLen=2200}
 if(vault)activityTimer=setInterval(checkIdle,7000);
}
function lockVault(silent=false){
 let v=vault;if(!v)return;
 save();switchWorld(seed(),null);
 if(!silent)notice('Universe locked');
 v.pending.then(()=>{if(!vault&&v.failed)warning('Your latest changes could not be saved.')})
}
function checkIdle(){
 if(vault&&Date.now()-lastActive>=600000)lockVault()
}
function installPrivacy(){
 vaultButton();
 for(let event of ['pointerdown','pointermove','keydown','wheel','touchstart'])document.addEventListener(event,()=>{
  if(vault){checkIdle();lastActive=Date.now()}
 },{capture:true,passive:true});
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden){
   save();if(vault)document.body.classList.add('curtain');
   if(menuName==='vault'||menuName==='restorePass')closeMenu()
  }else{checkIdle();document.body.classList.remove('curtain')}
 });
 window.addEventListener('pagehide',()=>{closeMenu();lockVault(true)});
 window.addEventListener('pageshow',()=>{document.body.classList.remove('curtain')})
}
async function openCopy(blob){
 let v=vault;if(!v||!blob)return;
 let head=new Uint8Array(await blob.slice(0,20).arrayBuffer());
 if(v!==vault)return;
 if(head[0]!==48||head[1]!==110||head[2]!==105||![1,2].includes(head[3])){notice('Choose a valid .0ni file.');return}
 if(head[3]===1){restoreCopy(blob);return}
 let salt=head.slice(4);
 closeOrOpen('restorePass','Unlock saved copy','center');
 el('p','Enter the passphrase of the universe that created this backup.');
 let p=field('input','Backup passphrase');p.type='password';p.autocomplete='off';p.maxLength=512;
 let err=el('div','','formError');err.setAttribute('role','alert');
 let go=el('button','Open copy','pill primary');
 go.onclick=async()=>{
  if(!p.value||go.disabled)return;
  go.disabled=true;go.textContent='Opening…';
  try{
   let key=await derive(p.value,salt);p.value='';
   let plain=await cryptBlob(key,'0ni/backup/2',blob.slice(20),true,v);
   if(v===vault&&p.isConnected)await restoreCopy(plain)
  }catch{err.textContent='Check the backup passphrase and file.';go.disabled=false;go.textContent='Open copy'}
 };
 p.onkeydown=e=>{if(e.key==='Enter')go.click()};p.focus()
}


