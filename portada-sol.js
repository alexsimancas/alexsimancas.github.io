// Cover of days-evenings.html: the sun you drag between Days and Evenings. Needs applyWorld() and buildMotion() from the page.
(()=>{
// t goes from before sunrise (0) to night (1). RISE and SET are the moments the sun sits on the horizon.
const RISE=.07,SET=.93,DAY=.33,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const $=i=>document.getElementById(i),cover=$('top'),sun=$('sun'),root=document.documentElement,gd=$('gd'),ge=$('ge'),time=$('time'),cv=$('c'),g=cv.getContext('2d'),dv=$('disc'),d=dv.getContext('2d');
// a page shown in Spanish gets the sentence written in Spanish (castellano.js sets data-es), before anything splits it into words
if(root.dataset.es==='1'){const h=cover.querySelector('h1'),bd=h.querySelector('[data-go="days"]'),be=h.querySelector('[data-go="evenings"]');bd.textContent='días';be.textContent='tardes';h.replaceChildren('Soy Alex. Me paso los ',bd,' encajando ilustraciones en una cuadrícula y las ',be,' dibujando fuera de ella.')}
const chalk=new Image();chalk.src='prototype-img/cover/chalk-line.png';
let intro=false,T=9,fast=1,lift=0,over=false,mark=0,look=[0,0],lean=[0,0],mine=false,stale=false,begun=false;let CELL=64,M=24,W,H,D,Y,CX,RX,RY,small,t=0,goal=0,v=0,held=false,used=false,boil=false,trace=0,raf=0,was=0,sx,sy,R;
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)};
const SAY=[[7,'still drawing'],[9,'coffee'],[13.5,'grids'],[15,'lunch'],[18.5,'more grids'],[20.5,'pencils out'],[25,'drawing']];
const hour=()=>t<RISE?5.5+t/RISE:t>SET?20.5+(t-SET)/(1-SET)*2.5:6.5+(t-RISE)/(SET-RISE)*14;
function size(){D=Math.min(devicePixelRatio||1,2);W=Math.max(280,cover.clientWidth);H=Math.max(400,cover.clientHeight);for(const c of [cv,dv]){c.width=W*D;c.height=H*D}small=W<768||W<H;M=parseFloat(getComputedStyle(cover).getPropertyValue('--spacing-padding-layout-default'))||24;if(W<768)M=16;CELL=(W-M*2)/Math.round((W-M*2)/(small?36:64));
 Y=Math.round(H*(small?.6:.66));
 // phone: the horizon goes lower, so the sentence ends near the bottom and no empty band is left before the next section
 const h1=cover.querySelector('h1');if(W<768&&h1){Y=Math.round(Math.max(Y,H-h1.offsetHeight-32-48));cover.style.setProperty('--line',Y+'px')}else cover.style.removeProperty('--line');CX=W/2;const big=BIG();RX=small?W*.37:W/2-big-M;RY=Y-(small?168:168);sketch();const b=BIG();ge.style.left=at(SET)[0]+'px';ge.style.width=b*2+'px';ge.style.height=b+'px';const [x,y]=home(),r=SMALL();gd.style.cssText+=';left:'+x+'px;top:'+(y-r)+'px;bottom:auto;width:'+r*2+'px;height:'+r*2+'px'}
// the evening sun: scribbled in with the chalk of my own signature (a clean stretch of the 3000 px drawing, laid flat). Three takes, so the line is alive
let takes=[],ghost=null;const draw=(q,r,th)=>{const pad=28,n=(r+pad)*2,c=document.createElement('canvas');c.width=c.height=n*D;const x=c.getContext('2d');x.setTransform(D,0,0,D,n/2*D,n/2*D);let z=77+q*13;const R=()=>(z=z*16807%2147483647)/2147483647;let off=R()*200;
 // the texture runs along the line without a break, in thin slices laid edge to edge ('lighter' adds the two halves of a shared
 // edge, so no joint shows). Soft bends are rounded; at a sharp corner the chalk turns on the spot
 const stroke=(P,w)=>{const e=w*2/chalk.height,L=P.length-1,dir=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0]),turn=(a,b)=>(b-a+Math.PI*3)%(Math.PI*2)-Math.PI;
  const put=(x0,y0,a,n)=>{const sw=n/e;x.save();x.translate(x0,y0);x.rotate(a);x.drawImage(chalk,off/e%(chalk.width-sw),0,sw,chalk.height,-n/2,-w,n,w*2);x.restore()};
  const soft=P.map((p,i)=>i&&i<L&&Math.abs(turn(dir(P[i-1],p),dir(p,P[i+1])))<.8?dir(P[i-1],P[i+1]):null);x.globalCompositeOperation='lighter';
  for(let i=1,was=null;i<=L;i++){const a=P[i-1],b=P[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]),to=dir(a,b),A=soft[i-1]??to,B=soft[i]??to;if(!l)continue;
   if(was!==null&&soft[i-1]===null){const z=turn(was,A),m=Math.floor(Math.abs(z)/.15);for(let j=1;j<=m;j++)put(a[0],a[1],was+z*j/(m+1),1.5)}was=B;
   const at=f=>{const u=f*f,c=u*f,h=[2*c-3*u+1,c-2*u+f,3*u-2*c,c-u];return[0,1].map(n=>h[0]*a[n]+h[1]*l*[Math.cos(A),Math.sin(A)][n]+h[2]*b[n]+h[3]*l*[Math.cos(B),Math.sin(B)][n])};
   const k=Math.max(1,Math.ceil(l/3));for(let j=0,p=a;j<k;j++){const n=at((j+1)/k),s=Math.hypot(n[0]-p[0],n[1]-p[1]);put((p[0]+n[0])/2,(p[1]+n[1])/2,dir(p,n),s+.25);off+=s;p=n}}
  x.globalCompositeOperation='source-over'};
 const C=(a,k)=>[Math.cos(a)*k,Math.sin(a)*k];
 if(q===9){for(let i=0,s0=Math.PI*.985;s0<Math.PI*2.02;i++){const P=[],len=(small?.11:.085)+R()*.05;for(let a=0;a<=len;a+=.02)P.push(C(s0+a,r*(1+Math.sin((s0+a)*3)*.008)));stroke(P,th*.62);s0+=len+(small?.1:.05)+R()*.03}return c}
 for(const [k,s0] of [[r*.985,-2.2],[r*.965,.7],[r*1.005,2.4]]){const P=[];for(let a=0;a<6.6;a+=.09)P.push(C(s0+a,k+Math.sin(a*1.3+q*.5+s0)*r*.016+(R()-.5)*1.6));stroke(P,th)}
 for(const [an,gap,reach] of [[-.8,1.25,.97],[-.62,2.6,.9]]){const P=[];for(let v=-r*reach,d=1;v<r*reach;v+=th*gap*(.45+R()*1.15),d=-d){const h=Math.sqrt(Math.max(0,r*r*.95-v*v)),u=d*h*(.9+R()*.13),w=v+(R()-.5)*th*1.6,bow=(R()-.5)*r*.07;const pt=(u,w)=>[u*Math.cos(an)-w*Math.sin(an),u*Math.sin(an)+w*Math.cos(an)];if(P.length)P.push(pt(0,w+bow));P.push(pt(u,w))}stroke(P,th*(.85+R()*.3))}
 x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-in';x.fillStyle='#D40000';x.fillRect(0,0,c.width,c.height);return c};
function sketch(){if(!chalk.complete||!chalk.width)return;[ghost,...takes]=[9,0,1,2].map(q=>draw(q,BIG(),small?7:11))}
const BIG=()=>small?Math.min(W*.27,H*.2):Math.min(W*.17,H*.36),SMALL=()=>CELL*1.5;
const at=u=>{const a=Math.PI*(1-clamp((u-RISE)/(SET-RISE)));return[CX+RX*Math.cos(a),Y-RY*Math.sin(a),Math.sin(a)]};
// it glides along the arc; only its resting place by day sits exactly on the grid
const home=()=>{const [x,y]=at(DAY);return[M+(Math.round((x-M)/CELL-.5)+.5)*CELL,Y-(Math.round((Y-y)/CELL-.5)+.5)*CELL]};
const target=()=>{const [x,y]=at(t),[dx,dy]=at(DAY),w=ease(1-Math.abs(t-DAY)/.26),[gx,gy]=home();return[x+(gx-dx)*w,y+(gy-dy)*w]};
// The way in, in seconds. A blank page and only the ball, with the grid engraved on it: it rises very close to the camera,
// turning, and goes to its place in one single movement. Then the grid comes off the ball and becomes the grid of the page.
const LAND=2.3,SHOW=2,OPEN=1.95,END=3.7,out=(x,n=3)=>1-(1-clamp(x))**n,both=x=>{x=clamp(x);return x<.5?4*x**3:1-(2-2*x)**3/2},mix=(a,b,k)=>a+(b-a)*k,RAD=Math.PI/180;
function enter(fx,fy,fR){const far=small?W*.8:Math.max(W*.46,H*.6),e=both((T-.35)/(LAND-.35)),up=mix(H+far*1.05,H*.56,out(T/1.5,4));
 return[mix(W/2,fx,e),mix(up,fy,e),far*(fR/far)**e]}
// a point of the engraved grid, on a ball of radius 1: longitude and latitude, plus how much it is still turning
function globe(lon,lat,spin=0,tip=0){const k=1-out(T/2.6,3),a=lon+k*7.5+spin,q=-.5*k-tip,r=.42*k,X=Math.cos(lat)*Math.sin(a),y0=Math.sin(lat),z0=Math.cos(lat)*Math.cos(a),y1=y0*Math.cos(q)-z0*Math.sin(q);
 return[X*Math.cos(r)-y1*Math.sin(r),X*Math.sin(r)+y1*Math.cos(r),y0*Math.sin(q)+z0*Math.cos(q)]}
// every line of the page's grid, with its place on the page and its place on the ball
function lines(x,top){const L=[],N=48,cols=Math.round((W-M*2)/CELL),rows=Math.round((Y-top)/CELL);
 for(let i=0;i<=cols;i++){const X=M+i*CELL,P=[];for(let s=0;s<=N;s++)P.push([X,mix(top,Y,s/N),(X-x)/CELL*30*RAD,(s/N-.5)*Math.PI]);L.push(P)}
 for(let j=0;j<rows;j++){const Q=top+j*CELL,P=[];for(let s=0;s<=N*2;s++){const X=mix(M,W-M,s/N/2);P.push([X,Q,(X-x)/CELL*30*RAD,((j+.5)/rows-.5)*Math.PI])}L.push(P)}return L}
// the same lines going all the way round the ball: twelve from pole to pole, and one for each row of the page
function wires(rows){const L=[];for(let i=0;i<12;i++){const P=[];for(let s=0;s<=48;s++)P.push([0,0,(i+.5)*30*RAD,(s/48-.5)*Math.PI]);L.push(P)}for(let j=0;j<rows;j++){const P=[];for(let s=0;s<=96;s++)P.push([0,0,s/48*Math.PI,((j+.5)/rows-.5)*Math.PI]);L.push(P)}return L}
function paint(){const alt=at(t)[2];let [x,y]=target();sx=x;sy=y;R=(SMALL()+(BIG()-SMALL())*ease(1-alt/.62))*(1+.06*lift);
 const fx=home()[0];if(intro)[x,y,R]=enter(x,y,R);
 // how far the blind is down
 const past=t<RISE?1-t/RISE:t>SET?(t-SET)/(1-SET):0,night=past?Y+(H-Y)*ease(past):t<.5?0:y*ease((.8-alt)/.3);cover.style.setProperty('--night',past>=1?'100%':night+'px');
 const roll=(Math.min(t,SET)-SET)*Math.PI*2.6;
 const take=takes.length&&takes[still?0:Math.floor(performance.now()/280)%3];d.setTransform(D,0,0,D,0,0);d.clearRect(0,0,W,H);
 d.save();d.beginPath();d.rect(0,take?night:0,W,Math.max(0,(intro?H:Y)-(take?night:0)));d.clip();d.fillStyle='#D40000';d.beginPath();d.arc(x,y,R,0,7);d.fill();d.restore();
 if(take&&night>y-R-30){const k=(take.width/D)*R/BIG();d.save();d.beginPath();d.rect(0,0,W,Math.min(night,Y+8));d.clip();d.translate(x,y);d.rotate(roll);d.drawImage(take,-k/2,-k/2,k,k);d.restore()}
 boil=night>y-R;
 const pLine=out((T-SHOW)/.9),open=(T-OPEN)/(END-OPEN-.1),pGoal=both((T-SHOW-.7)/.95);
 g.setTransform(D,0,0,D,0,0);g.clearRect(0,0,W,H);g.strokeStyle=g.fillStyle='#fff';
 {const first=Y-Math.floor((Y-(small?104:80))/CELL)*CELL,top=Math.min(Math.max(night,first-1),Y);
 // engraved on the ball, only the side that faces us: on the way in, and again whenever it is touched or on the move. It rolls as it goes
 const white=Math.max(1-clamp(open/.3),mark);if(white){const spin=(intro?0:(x-fx)/R)+lean[0];d.save();d.beginPath();d.arc(x,y,R-Math.max(1.5,R*.008),0,7);d.clip();if(!intro){d.beginPath();d.rect(0,night,W,Math.max(0,Y-night));d.clip()}d.strokeStyle='#fff';d.globalAlpha=white;d.lineWidth=Math.max(1,R*.008);d.beginPath();for(const P of wires(Math.round((Y-first)/CELL))){let pen=false;for(const p of P){const [a,b,c]=globe(p[2],p[3],spin,lean[1]);if(c<.02){pen=false;continue}pen?d.lineTo(x+a*R,y+b*R):d.moveTo(x+a*R,y+b*R);pen=true}}d.stroke();d.restore()}
 if(open<1){const L=lines(fx,first),e=out(open,4);
  // and coming off it, until it lies flat on the page
  if(open>0){g.save();g.beginPath();g.rect(0,0,W,Y);g.clip();g.globalAlpha=mix(.45,.11,clamp(open*1.2));g.lineWidth=1;g.beginPath();for(const P of L)P.forEach((p,n)=>{const [a,b]=globe(clamp(p[2],-Math.PI/2,Math.PI/2),p[3]),X=mix(x+a*R,Math.round(p[0])+.5,e),Q=mix(y+b*R,Math.round(p[1])+.5,e);n?g.lineTo(X,Q):g.moveTo(X,Q)});g.stroke();g.restore()}}
 else{g.save();g.beginPath();g.rect(0,top,W,Y-top);g.clip();g.globalAlpha=.11;for(let i=M;i<=W-M+1;i+=CELL)g.fillRect(Math.round(i),0,1,Y);for(let j=Y-CELL;j>0;j-=CELL)g.fillRect(M,Math.round(j),W-M*2,1);g.restore()}}
 // the path shows only while the sun is in your hand
 trace+=((held?1:0)-trace)*.15;if(trace>.02){g.globalAlpha=.5*trace;g.lineWidth=1;g.beginPath();for(let i=0;i<=200;i++){const [px,py]=at(DAY+(SET-DAY)*i/200);if(Math.hypot(px-at(SET)[0],py-Y)<BIG()+8)break;i?g.lineTo(px,py):g.moveTo(px,py)}g.stroke();g.globalAlpha=1}
 // the two places it can rest, as dashed outlines. The dashes are drawn one by one: Safari on iPhone ignored setLineDash here
 const nearE=t>SET-.2,b=BIG();gd.classList.toggle('off',t<.6);ge.classList.toggle('off',nearE||t<.12||T<SHOW+1.2);
 if(!intro&&t>.6)cover.classList.add('told');
 const oD=clamp((t-.6)/.12),oE=clamp((SET-.16-t)/.1)*clamp((t-.12)/.1);
 if(oD){g.globalAlpha=oD;g.lineWidth=2;const [hx,hy]=home(),hr=SMALL(),n=Math.round(Math.PI*hr/8),st=Math.PI*2/n;g.beginPath();for(let i=0;i<n;i++){const a=i*st;g.moveTo(hx+hr*Math.cos(a),hy+hr*Math.sin(a));g.arc(hx,hy,hr,a,a+st/2)}g.stroke()}
 if(oE&&ghost){g.globalAlpha=oE;const k=ghost.width/D;g.save();g.beginPath();g.rect(0,0,W,Y-1);g.clip();if(pGoal<1){g.beginPath();g.moveTo(at(SET)[0],Y);g.arc(at(SET)[0],Y,b*2,Math.PI*.97,Math.PI*(.97+1.06*pGoal));g.clip()}g.drawImage(ghost,at(SET)[0]-k/2,Y-k/2,k,k);g.restore()}g.globalAlpha=1;
 // the horizon: ruled by day, by hand at night
 const k=past?ease(past*1.6):0;if(k<1){g.globalAlpha=1-k;g.fillRect(x*(1-pLine),Y-1,x*pLine+(W-x)*pLine,2)}if(k&&chalk.complete&&chalk.width){g.globalAlpha=k;const ch=14,tw=chalk.width*ch/chalk.height;for(let i=0;i<W;i+=tw)g.drawImage(chalk,i,Y-ch/2,tw+.5,ch)}g.globalAlpha=1;
 const grab=Math.max(48,R);sun.style.width=sun.style.height=grab*2+'px';sun.style.transform='translate('+(x-grab)+'px,'+(y-grab)+'px)';sun.style.clipPath=y+grab>Y+24?'inset(-8px -8px '+Math.max(0,y+grab-Y-24)+'px -8px)':'none';sun.style.setProperty('--k',(R/grab).toFixed(3));sun.classList.toggle('beat',!touched&&!intro&&!held&&Math.abs(goal-DAY)<.002&&Math.abs(t-DAY)<.01);
 const h=hour(),m=Math.floor(h*6+.001)*10;time.textContent=''+String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')+', '+SAY.find(s=>h<s[0])[1];
 const w=night>Y*.98||past?'evenings':'days';
 // the sun decides which world is below, but not during the way in
 if(!intro&&document.body.dataset.world!==w){mine=true;applyWorld(w);mine=false;stale=true}
 sun.setAttribute('aria-valuenow',Math.round(t*100));sun.setAttribute('aria-valuetext',time.textContent)}
function frame(now){const dt=was?now-was:16.7,n=clamp(Math.round(dt/16.7),1,30);was=now;
 if(T<END){T+=Math.min(dt,50)/1000*fast;if(T>=SHOW)root.classList.remove('opening');if(intro&&T>=LAND)intro=false;if(T>=END){words(false);root.classList.remove('arriving')}}
 if(!held&&goal>DAY&&goal<1)goal=goal>.46?1:DAY;
 for(let i=0;i<n;i++){if(held)t+=(goal-t)*.45;else{v=(v+(goal-t)*.02)*.78;t=clamp(t+v)}}
 const up=!still&&(over||held)?1:0;lift+=(up-lift)*(1-.82**n);if(Math.abs(up-lift)<.004)lift=up;const near=(v,to,k,e)=>Math.abs(to-v)<e?to:v+(to-v)*(1-k**n),on=!still&&(over||held||Math.abs(goal-t)>.01)?1:0;mark=near(mark,on,.86,.01);const to=over||held?look:[0,0];lean=lean.map((v,i)=>near(v,to[i],.85,.002));
 const busy=T<END||lift!==up||mark!==on||lean.some((v,i)=>v!==to[i])||held||trace>.02||Math.abs(goal-t)>.0003||Math.abs(v)>.0003;if(!busy){t=goal;v=0}paint();raf=busy?requestAnimationFrame(frame):0;if(!raf){was=0;settle()}}
// the scroll effects of the new world are rebuilt once the sun is still
const settle=()=>{if(stale&&!held){stale=false;buildMotion()}};
function set(u){goal=clamp(u);if(still){t=goal;paint();settle()}else if(!raf)raf=requestAnimationFrame(frame)}
const land=()=>{if(T>=END)return;intro=false;T=Math.max(T,LAND);root.classList.remove('opening','arriving')};
const use=()=>{used=true;land();cover.classList.add('used')};
// nobody has to wait: any key, wheel or touch hurries the way in
for(const e of ['wheel','keydown','pointerdown','touchstart'])addEventListener(e,()=>{if(intro)fast=3.5},{passive:true});
// the sentence comes up word by word, and goes back to plain text afterwards
function words(on){const h=cover.querySelector('h1');if(on){let i=0;for(const n of [...h.childNodes]){if(n.nodeType===3){const f=document.createDocumentFragment();n.data.split(/(\s+)/).forEach(w=>{if(!w.trim()){f.append(w);return}const s=document.createElement('span');s.className='wd';s.textContent=w;s.style.setProperty('--i',i++);f.append(s)});n.replaceWith(f)}else{n.classList.add('wd');n.style.setProperty('--i',i++)}}}
 else{h.querySelectorAll('.wd').forEach(s=>{if(s.tagName==='SPAN')s.replaceWith(s.textContent);else{s.classList.remove('wd');s.removeAttribute('style')}});h.normalize()}}
// The sun follows the hand sideways and goes down on its own along the arc; on the evening side, pulling down (or up, to come back) works too.
// Close to the end it finishes by itself, so nobody has to reach the horizon. By day it only gives a little to the left: there is nothing there.
const read=e=>{const b=cover.getBoundingClientRect(),x=(e.clientX-grip[0]-b.left-CX)/RX,y=(Y-(e.clientY-grip[1]-b.top))/RY,turn=a=>RISE+(1-a/Math.PI)*(SET-RISE);
 let u=turn(Math.acos(clamp(x,-1,1)));if(x>0)u=Math[night0?'min':'max'](u,turn(Math.max(0,Math.atan2(y,x))));return u>.84?1:u<DAY?DAY-Math.min(.03,(DAY-u)*.15):u};
// it stays under the finger exactly where it was taken, and grows a little when you can take it
let grip=[0,0];const wake=()=>{if(!raf&&!still)raf=requestAnimationFrame(frame)};
// the sun beats softly at rest until someone first touches it (once per visit), so it reads as something you can press
let touched=!!sessionStorage.getItem('sun-touched');const touch=()=>{if(touched)return;touched=true;sessionStorage.setItem('sun-touched','1');sun.classList.remove('beat')};
sun.addEventListener('pointerdown',e=>{touch();if(e.button)return;const b=cover.getBoundingClientRect();held=true;night0=t>.6;v=0;goal=t;moved=0;from=[e.clientX,e.clientY];grip=[e.clientX-b.left-at(t)[0],e.clientY-b.top-at(t)[1]];flick=0;last=[e.clientX,e.timeStamp];face(e);sun.setPointerCapture(e.pointerId);wake()});
// the ball turns a little towards the hand
const face=e=>{const b=cover.getBoundingClientRect();look=[clamp((e.clientX-b.left-sx)/R,-1,1)*.5,clamp((e.clientY-b.top-sy)/R,-1,1)*.4]};
sun.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){over=true;wake()}});sun.addEventListener('pointerleave',()=>{over=false;wake()});
// a hand that stops halfway, or a release the browser never told us about: the sun finishes the trip by itself
sun.addEventListener('pointermove',e=>{if(!held){if(e.pointerType==='mouse'){over=true;face(e);wake()}return}if(e.pointerType==='mouse'&&!e.buttons){drop(e);return}const ms=e.timeStamp-last[1];if(ms>0){flick=flick*.4+(e.clientX-last[0])/ms*.6;last=[e.clientX,e.timeStamp]}moved=Math.max(moved,Math.hypot(e.clientX-from[0],e.clientY-from[1]));if(moved>6){use();set(read(e));clearTimeout(idle);idle=setTimeout(()=>drop({type:'idle',timeStamp:1/0}),350)}});sun.addEventListener('pointerup',e=>drop(e));sun.addEventListener('pointercancel',e=>drop(e));sun.addEventListener('lostpointercapture',e=>drop(e));addEventListener('blur',e=>drop(e));
let idle=0,flick=0,last=[0,0],night0=false,moved=0,from=[0,0];const drop=e=>{if(!held)return;held=false;clearTimeout(idle);if(moved<=6){if(e.type==='pointerup'){use();set(t>.6?DAY:1)}return}if(e.timeStamp-last[1]>80)flick=0;set(flick>.5?1:flick<-.5?DAY:goal>(night0?.8:.46)?1:DAY)};
sun.addEventListener('keydown',e=>{const k={ArrowLeft:DAY,ArrowDown:DAY,ArrowRight:1,ArrowUp:1,Home:DAY,End:1}[e.key];if(k===undefined)return;e.preventDefault();touch();use();set(k)});
cover.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>{use();set(b.dataset.go==='days'?DAY:1)}));
// the page calls this whenever the world changes somewhere else (switch, gate, links), so the sun always agrees with it
window.sunCover={show(world){if(mine)return;const to=world==='evenings'?1:DAY;size();v=0;stale=false;
 // the page's head decides if there is a way in (class "opening"): only when somebody arrives, not when they come back
 if(!begun&&to===DAY&&root.classList.contains('opening')){intro=true;T=-.25;fast=1;t=goal=DAY;words(true);paint();const go=()=>{if(intro&&!raf)raf=requestAnimationFrame(frame)};chalk.complete?go():(chalk.addEventListener('load',go),setTimeout(go,900))}else{root.classList.remove('opening','arriving');if(T<END){T=9;words(false)}intro=false;held=false;t=goal=to;paint()}begun=true}};
chalk.onload=()=>{if(begun){sketch();paint()}};
new IntersectionObserver(([e])=>document.body.classList.toggle('at-cover',e.intersectionRatio>.35),{threshold:[0,.35,.5,1]}).observe(cover);
let rw=innerWidth,rh=innerHeight;addEventListener('resize',()=>{if(rw>=280&&innerWidth===rw&&small&&Math.abs(innerHeight-rh)<80)return;rw=innerWidth;rh=innerHeight;size();if(begun)paint()});
addEventListener('pagehide',()=>{try{sessionStorage.setItem('cover-y',scrollY)}catch(e){}});
// the chalk keeps moving a little while the evening sun is on screen
if(!still)setInterval(()=>{if(boil&&begun&&!raf&&!document.hidden&&scrollY<H)paint()},280);
// a page translator (Google, Safari) drops the spaces around the two underlined words: when that happens, put the gap back
{const h=cover.querySelector('h1');const gap=()=>h.querySelectorAll('.w').forEach(b=>{const p=b.previousSibling,n=b.nextSibling;b.style.marginLeft=p&&!/\s$/.test(p.textContent)?'.25em':'';b.style.marginRight=n&&!/^[\s.,;:!?]/.test(n.textContent)?'.25em':''});if(h){new MutationObserver(gap).observe(h,{childList:true,subtree:true,characterData:true});gap()}}
// a machine translation of this sentence comes out broken, because the two words cut it in three pieces.
// When the page is being translated into Spanish, show it written in proper Spanish instead, and leave it alone;
// when the translation is switched off, the English comes back
{const h=cover.querySelector('h1'),bd=h&&h.querySelector('[data-go="days"]'),be=h&&h.querySelector('[data-go="evenings"]');
 if(h&&bd&&be){const plain=t=>t.replace(/\s+/g,' ').trim(),EN=plain(h.textContent);let es=root.dataset.es==='1';
  const set=(a,d,b,e,c)=>{bd.textContent=d;be.textContent=e;h.replaceChildren(a,bd,b,be,c)};
  const check=()=>{const lang=(root.lang||'').toLowerCase(),moved=root.className.includes('translated')||plain(h.textContent)!==EN;
   const want=moved&&(lang.startsWith('es')||(!lang||lang.startsWith('en'))&&(navigator.language||'').toLowerCase().startsWith('es'));
   // the whole page comes back in our own Spanish (castellano.js); if that can't be, at least this sentence
   if(want&&!es&&!new URLSearchParams(location.search).get('lang')){try{if(!sessionStorage.getItem('castellano')){sessionStorage.setItem('castellano','1');es=true;location.reload();return}}catch(e){}}
   if(want&&!es){es=true;h.setAttribute('translate','no');set('Soy Alex. Me paso los ','días',' encajando ilustraciones en una cuadrícula y las ','tardes',' dibujando fuera de ella.')}
   else if(es&&lang.startsWith('en')&&!root.className.includes('translated')){es=false;h.removeAttribute('translate');set('I\u2019m Alex. I spend my ','days',' fitting illustrations into a grid, and my ','evenings',' drawing outside it.')}};
  new MutationObserver(check).observe(h,{childList:true,subtree:true,characterData:true});
  new MutationObserver(check).observe(root,{attributes:true,attributeFilter:['lang','class']})}}
})();
