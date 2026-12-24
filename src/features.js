
// ===== Rules of the space =====
// Each space keeps its own reality: light, how the environment shifts, gravity, distance,
// the state of its surfaces, and whether objects keep still or move on their own.
const ruleSets=[
 ['atmosphere','Atmosphere',[['void','Void'],['concrete','Concrete'],['abyss','Abyss'],['origin','Origin']],
  {void:'Cold grey-blue haze. Distance turns to air.',concrete:'Pale monochrome stone in flat white light.',abyss:'Near darkness, lit from far away.',origin:'The original 0ni sky.'}],
 ['shift','Environment',[['still','Still'],['slow','Shifting'],['restless','Restless']],
  {still:'Nothing moves but you.',slow:'Distant structures drift and turn; now and then one reconfigures.',restless:'The surroundings never settle.'}],
 ['gravity','Gravity',[['none','None'],['falling','Falling'],['rising','Rising']],
  {none:'Loose fragments hang where they are.',falling:'Loose fragments fall through the space.',rising:'Loose fragments rise.'}],
 ['distance','Distance',[['true','True'],['stretched','Stretched'],['folded','Folded']],
  {true:'Distance is what it seems.',stretched:'The farther you go, the farther it gets.',folded:'Space folds: it repeats, and every direction leads back here.'}],
 ['surfaces','Surfaces',[['solid','Solid'],['ghost','Ghost'],['shifting','Unstable']],
  {solid:'Surfaces are solid.',ghost:'Every surface is half there.',shifting:'Surfaces fade in and out of existence.'}],
 ['objects','Objects',[['fixed','Fixed'],['drifting','Drifting'],['orbiting','Orbiting'],['fading','Fading']],
  {fixed:'Your objects stay exactly where you put them.',drifting:'Objects drift around where you left them.',orbiting:'Your arrangement turns slowly, as one.',fading:'Objects appear only as you come near.'}],
];
function rulesMenu(refresh=false){
 if(refresh===true&&menuName==='rules')closeMenu();
 if(mode!=='space'||!closeOrOpen('rules','Rules of '+space.name,'help'))return;
 let r=rulesOf(world);
 for(let [key,name,opts,about] of ruleSets){
  let box=el('div','','rule');el('div',name,'sub',box);
  let seg=el('div','','seg',box);seg.setAttribute('role','group');seg.setAttribute('aria-label',name);
  for(let [v,label] of opts){
   let b=el('button',label,v===r[key]?'on':'',seg);b.setAttribute('aria-pressed',v===r[key]);
   b.onclick=()=>{setRule(key,v);rulesMenu(true)}
  }
  el('small',about[r[key]],'',box)
 }
 if(!G){el('hr');el('p','Atmosphere, environment, gravity and surfaces need a browser with WebGL 2.')}
 el('hr');el('p',vault?'Rules are saved with this space.':'Open My universe to keep the rules you set.')
}
function setRule(key,v){
 space.rules={...(space.rules||{}),[key]:v};
 if(G){
  let before=G.cur.sig;G.cur=wdOf(world);
  if(G.cur.sig!==before){G.formAt=performance.now();G.formLen=1800;syncBuilds()}
 }
 dirty=true;save()
}
const stride=()=>{let r=rulesOf(world);return r.distance==='stretched'?1/(1+hypot(...cam.pos)/110):1};
function posOf(o){
 let p=o.pos,r=G?.cur?.rules||rulesOf(world),ph=o.phase||0;
 if(r.objects==='drifting')p=add(p,[sin(time*.21+ph*5)*.8,sin(time*.17+ph*7)*.5,cos(time*.19+ph*3)*.8]);
 else if(r.objects==='orbiting'){
  let c=space.items.reduce((s,i)=>add(s,i.pos),[0,0,0]).map(v=>v/max(1,space.items.length)),a=time*.035,v=sub(p,c);
  p=add(c,[v[0]*cos(a)+v[2]*sin(a),v[1],v[2]*cos(a)-v[0]*sin(a)])
 }
 if(r.distance==='folded'&&G)p=p.map((x,i)=>x+FOLD*round((cam.pos[i]-x)/FOLD));
 return p
}
function presence(o,z){
 let r=G?.cur?.rules||rulesOf(world),v=r.objects==='fading'?clamp(1.3-z/24,.06,1):1;
 if(G&&mode==='space'){
  let now=performance.now();
  if(!o.occT||now>o.occT){
   transient(o,'occT',now+180+Math.random()*120);
   let d=sub(o.at||o.pos,cam.pos),L=hypot(...d);
   transient(o,'occ',L>2&&!!glRay(cam.pos,mul(d,1/L),L-1.4*(o.scale||1)))
  }
  transient(o,'occA',mix(o.occA??1,o.occ?.28:1,.2));v*=o.occA
 }
 return v
}
function glowOf(o){return o.kind==='sound'||o.kind==='audio'?[.62,.55,1]:o.kind==='collection'?[.62,.8,1]:o.kind==='space'?[.5,.82,1]:[.8,.9,1]}

// ===== Temporary platforms =====
// Where you land in open space, a fractured, half-ghostly platform forms beneath you,
// and dissolves once you leave it.
function groundAt(pos){
 if(!G)return;
 let now=performance.now();for(let e of G.ephemera)if(!e.dying)e.dying=now;
 let r=generator(floor(Math.random()*1e9)),arr=[];batch=arr;
 platform(add(pos,[0,-1.8,0]),5.5+r()*4,r,(r()-.5)*.1,true);
 for(let i=0;i<7;i++)sliver(add(pos,[(r()-.5)*9,-2.4-r()*3,(r()-.5)*9]),.2+r()*.5,r()*6,r,1.1);
 batch=buildings;
 G.ephemera.push({mesh:glMesh(arr),born:now+260,pos})
}
function tendGround(){
 if(!G)return;let now=performance.now();
 for(let e of G.ephemera)if(!e.dying&&hypot(...sub(cam.pos,e.pos))>16)e.dying=now
}

// ===== Observe =====
// Let go: the view drifts through the space on its own, the interface fades, the music goes on.
let observing=null;
function startObserving(){
 if(mode!=='space'||observing)return;
 closeMenu();deselect();endBuild();pressed.clear();
 observing={t:0,speed:0,check:0,avoid:0};
 document.body.classList.add('observing');notice('Observing. Touch anywhere to return.')
}
function stopObserving(){if(!observing)return;observing=null;document.body.classList.remove('observing');save();hints()}
function observe(dt){
 if(!observing)return;
 let o=observing;o.t+=dt;o.speed=min(1,o.speed+dt*.22);o.check-=dt;
 if(o.check<=0){o.check=.5;let h=G?glRay(cam.pos,forward,30):null;o.avoid=h?(o.avoid||(Math.random()<.5?-1:1)):0}
 cam.yaw+=(.045*sin(o.t*.071)+.025*sin(o.t*.023+1)+o.avoid*.32)*dt*o.speed;
 cam.pitch=mix(cam.pitch,.1*sin(o.t*.043)+(o.avoid?.08:0),min(1,dt*.35));
 orient();cam.pos=add(cam.pos,mul(forward,dt*1.7*o.speed*stride()));
 dirty=true
}

// ===== Building =====
// Place concrete forms of your own: they stay exactly where you put them, like your objects.
const forms=[['slab','Slab'],['platform','Platform'],['ring','Ring'],['arch','Arch'],['stair','Stair'],['spire','Spire'],['monolith','Monolith'],['field','Shards']];
let builds=new Map(),buildSel=null,building=false;
function buildFaces(b){
 let r=generator(b.seed|0),arr=[];batch=arr;
 if(b.form==='slab')monolith([0,0,0],9,.7,6,0,0,r,1.05,1);
 else if(b.form==='platform')platform([0,0,0],11,r,0,false);
 else if(b.form==='ring')arch([0,0,0],4.2,.55,.8,[0,0,0],r,[[0,TAU-.002]],1.1,21);
 else if(b.form==='arch')arch([0,-3,0],6,.9,1.4,[0,0,0],r,[[0,PI]],1,21);
 else if(b.form==='stair')stair([0,-4,0],1.4,11,r);
 else if(b.form==='spire')monolith([0,0,0],.9,22,.9,0,0,r,1.2,1);
 else if(b.form==='monolith')monolith([0,0,0],3.2,9,2.2,0,0,r,1.1,1);
 else for(let i=0;i<26;i++)sliver([(r()-.5)*10,(r()-.5)*6,(r()-.5)*10],.3+r()*1.2,r()*6,r,1.2);
 batch=buildings;return arr
}
const buildModel=b=>rigid([0,0,0],b.yaw||0,0,b.pos,b.scale||1);
function buildFacesAll(sp){
 let out=[];
 for(let b of sp.builds||[]){let M=buildModel(b);for(let f of buildFaces(b))out.push({...f,p:f.p.map(q=>apply(M,q)),mid:apply(M,f.mid)})}
 return out
}
function syncBuilds(refresh=true){
 let list=space.builds||[],seen=new Set();
 for(let b of list){
  seen.add(b.id);let e=builds.get(b.id);
  if(!e||e.form!==b.form||e.seed!==b.seed){
   if(e&&G)glFree(e.mesh);
   let faces=buildFaces(b),lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];
   for(let f of faces)for(let q of f.p)for(let j=0;j<3;j++){lo[j]=min(lo[j],q[j]);hi[j]=max(hi[j],q[j])}
   let c=mul(add(lo,hi),.5);
   e={id:b.id,form:b.form,seed:b.seed,born:performance.now(),mesh:G?glMesh(faces):null,c,r:hypot(...sub(hi,c))};builds.set(b.id,e)
  }
  e.M=buildModel(b)
 }
 for(let [k,e] of builds)if(!seen.has(k)){if(G)glFree(e.mesh);builds.delete(k)}
 if(!G&&refresh){buildings=structuresOf(layout,generator(hash(layout))).concat(buildFacesAll(space));batch=buildings;dirty=true}
}
function startBuild(){
 if(!vault){vaultForm(firstForm(),()=>{if(mode==='space')startBuild()});return}
 closeMenu();deselect();building=true;buildSel=null;buildBar()
}
function endBuild(){if(!building)return;building=false;buildSel=null;$('selection').hidden=true;$('selection').replaceChildren();hints();save()}
function buildBar(){
 let bar=$('selection');bar.replaceChildren();bar.hidden=!building;if(!building)return;hints();
 const button=(label,shape,fn,title)=>{let b=el('button','','',bar);if(shape)b.innerHTML=icon(shape);if(label)b.append(label);b.title=title||label;b.setAttribute('aria-label',title||label);b.onclick=fn;return b};
 let b=buildSel&&(space.builds||[]).find(x=>x.id===buildSel);
 if(!b){
  for(let [f,name] of forms)button(name,'',()=>placeBuild(f));
 }else{
  button('','turn',()=>editBuild(b,{yaw:(b.yaw||0)+PI/12}),'Turn');
  button('','bigger',()=>editBuild(b,{scale:min(12,(b.scale||1)*1.25)}),'Larger');
  button('','smaller',()=>editBuild(b,{scale:max(.2,(b.scale||1)/1.25)}),'Smaller');
  button('Nearer','',()=>editBuild(b,{pos:add(b.pos,mul(forward,-2))}));
  button('Farther','',()=>editBuild(b,{pos:add(b.pos,mul(forward,2))}));
  button('','copy',()=>placeBuild(b.form,{...b,pos:add(b.pos,mul(right,3*(b.scale||1)))}),'Duplicate');
  button('','remove',()=>{space.builds=space.builds.filter(x=>x!==b);buildSel=null;syncBuilds();buildBar();save();notice('Removed')},'Remove');
  button('','back2',()=>{buildSel=null;buildBar()},'Place another form')
 }
 let done=button('','close',endBuild,'Finish building')
}
function buildSpot(){
 // In front of you, clear of what you have already built.
 let best=null,score=-Infinity,list=space.builds||[];
 for(let i=0;i<24;i++){
  let a=i*2.399963,r=.06*sqrt(i),d=16+(i%3)*3,p=ray(halfX+cos(a)*r*W,halfY*1.05+sin(a)*r*H*.6,d);
  let gap=min(40,...list.map(b=>hypot(...sub(b.pos,p))-8*(b.scale||1)))-i*.4;
  if(gap>score){score=gap;best=p}
 }
 return best
}
function placeBuild(form,from=null){
 let b={id:uid(),form,pos:from?from.pos:buildSpot(),yaw:from?from.yaw:cam.yaw,scale:from?from.scale:1,seed:floor(Math.random()*1e9)};
 space.builds=[...(space.builds||[]),b];buildSel=b.id;syncBuilds();buildBar();save();notice('Drag to move it. Scroll while dragging to change its depth.')
}
function editBuild(b,ch){Object.assign(b,ch);syncBuilds();save()}
function pickBuild(x,y){
 let best=null,bz=Infinity;
 for(let b of space.builds||[]){
  let e=builds.get(b.id);if(!e)continue;
  let p=camera(apply(e.M,e.c));if(p[2]<1)continue;
  let q=project(p),r=F/p[2]*e.r*(b.scale||1)*.8;
  if(hypot(q[0]-x,q[1]-y)<max(24,r)&&p[2]<bz){bz=p[2];best=b}
 }
 return best
}

// ===== Moving files between spaces =====
let dropTarget=null;
function within(id,targetId){
 // Whether targetId lies inside the space id, at any depth.
 let seen=new Set(),todo=[id];
 while(todo.length){let w=state.worlds[todo.pop()];if(!w)continue;for(let o of w.items){if(o.id===targetId)return true;if(state.worlds[o.id]&&!seen.has(o.id)){seen.add(o.id);todo.push(o.id)}}}
 return false
}
function freeSpot(w){
 for(let i=0;i<400;i++){
  let a=i*2.399963,r=2.6*sqrt(i),p=[cos(a)*r,sin(a)*r*.55,15+(i%3)*.8];
  if(w.items.every(o=>hypot(...sub(o.pos,p))>2.6))return p
 }
 return [0,0,15]
}
function worldFor(o){return state.worlds[o.id]||(state.worlds[o.id]={name:o.name,items:[],cam:origin(),spots:[],color:(abs(hash(o.id))%81)-41})}
function moveTo(list,destId,destName){
 if(!vault){vaultForm();return}
 let dest=state.worlds[destId];if(!dest)return;
 let moved=list.filter(o=>o.id!==destId&&!within(o.id,destId)&&space.items.includes(o));
 if(!moved.length){notice('A space cannot be moved inside itself.');return}
 space.items=space.items.filter(o=>!moved.includes(o));
 for(let o of moved){o.pos=freeSpot(dest);dest.items.push(o)}
 deselect();labels();hints();save();
 notice((moved.length>1?moved.length+' objects':moved[0].name)+' moved to '+destName)
}
function moveMenu(list){
 if(!closeOrOpen('move',list.length>1?'Move '+list.length+' objects':'Move '+list[0].name,'center'))return;
 let parent=state.trail.at(-1),any=false;
 if(parent){row('return','Out to '+state.worlds[parent].name,()=>{closeMenu();moveTo(list,parent,state.worlds[parent].name)});any=true}
 for(let o of space.items)if((o.kind==='space'||o.kind==='collection')&&!list.includes(o)){row(kindIcon(o),o.name,()=>{closeMenu();worldFor(o);moveTo(list,o.id,o.name)},'Inside');any=true}
 if(world!=='root'&&parent!=='root'){row('travel',state.worlds.root.name,()=>{closeMenu();moveTo(list,'root',state.worlds.root.name)});any=true}
 if(!any)el('p','Create a space or a collection here first, then move objects into it.');
 el('hr');el('p','You can also drag an object onto a space or collection to move it inside.')
}
function removeMany(list){
 closeOrOpen('confirm','Remove '+list.length+' objects?','center');
 el('p','They are removed from this browser, with everything inside any spaces among them.');
 el('hr');row('remove','Remove '+list.length+' objects',()=>{for(let o of list)erase(o);space.items=space.items.filter(a=>!list.includes(a));closeMenu();deselect();labels();hints();save();notice('Removed')},'','danger');
 row('return','Cancel',closeMenu)
}
async function storageLine(){
 let p=el('p','');
 try{
  let e=await navigator.storage?.estimate?.(),kept=await navigator.storage?.persisted?.();
  if(e&&p.isConnected)p.textContent='Using '+(e.usage/1048576).toFixed(1)+' MB of storage'+(kept?', kept permanently by this browser.':'. The browser may clear it when space runs low: keep a copy.')
 }catch{}
}

// ===== Documents unfold from their object =====
function sheetFrom(o){
 let p=camera(o.at||o.pos),size=p[2]>.8?F/p[2]*(o.scale||1)*1.4:60;
 return {from:o.at||o.pos,s0:clamp(size/max(200,viewer.offsetWidth||400),.04,.5)}
}
function drawSheetEdge(){
 // The panel has depth: its edges are seen as it turns.
 let k=sheet?.cur;if(!k||!docMode())return;
 let {center,R,Dn,N,scale}=k,w=sheet.w/200*scale,h=sheet.h/200*scale,th=.07*scale;
 let corners=[[-w,-h],[w,-h],[w,h],[-w,h]].map(([a,b])=>add(center,add(mul(R,a),mul(Dn,b))));
 let backs=corners.map(p=>sub(p,mul(N,th)));
 let P=[...corners,...backs].map(p=>camera(p));if(P.some(p=>p[2]<.3))return;
 let S=P.map(project);
 c.save();c.globalAlpha=min(1,k.alpha*1.2);
 for(let i=0;i<4;i++){
  let j=(i+1)%4;path([S[i],S[j],S[j+4],S[i+4]]);
  fill(grad(S[i][0],S[i][1],S[j+4][0],S[j+4][1],'#9fc9ee55','#1b2a43ee','#0a1220f5'));stroke('#cfe6ff55',.8)
 }
 c.restore()
}

// ===== Controls added to the space =====
function bindMore(){
 control('rules','rules','Rules of this space (R)',()=>rulesMenu());
 control('observe','eye','Observe (O)',startObserving);
 for(let ev of ['pointerdown','keydown','wheel'])document.addEventListener(ev,e=>{
  if(!observing)return;
  if(ev==='keydown'&&['Shift','Control','Alt','Meta'].includes(e.key))return;
  stopObserving();e.stopPropagation();if(ev!=='keydown'||e.key!=='Escape')e.preventDefault()
 },{capture:true,passive:false});
}
