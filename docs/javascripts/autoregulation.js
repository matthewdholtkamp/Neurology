'use strict';
const data = JSON.parse(document.getElementById('plot-data').textContent);
const $=k=>document.getElementById(k), all=s=>[...document.querySelectorAll(s)];
const C='var(--teal)',W='var(--warm)',B='var(--blue)',G='var(--hair)',P='var(--panel)',M='var(--mut)';
const state={curve:0,old:0,strand:0,prx:0,dot:0};
const line=(x,y,a,b,c=G,w=1,d='')=>'<line x1="'+x+'" x2="'+a+'" y1="'+y+'" y2="'+b+'" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+d+'"/>';
const dot=(x,y,r,c=C,s=P,b=1.4)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+b+'"/>';
const path=(d,c,w=2,dash='',fill='none')=>'<path fill="'+fill+'" d="'+d+'" stroke="'+c+'" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="'+dash+'" stroke-width="'+w+'"/>';
const tx=(x,y,t,cls='',pos='start')=>'<text class="'+cls+'" x="'+x+'" y="'+y+'" text-anchor="'+pos+'">'+t+'</text>';
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const poly=p=>'M'+p.map(t=>t.join(',')).join(' L');
function frame(k,h){
 const el=$(k),w=el.clientWidth||560,svg=el.querySelector('svg');
 svg.setAttribute('viewBox','0 0 '+w+' '+h);
 return {w,h,send:s=>svg.innerHTML=s};
}
function coords(id,lim=80){
 const {w,h,send}=frame(id,$(id).clientWidth<480?268:322);
 const narrow=w<480,l=33,r=w-14,t=38,bot=h-48;
 const x=v=>l+(r-l)*v/200,y=v=>bot-(bot-t)*v/lim;
 let s=tx(0,15,'CBF  ·  mL/100 g/min','hl');
 for(let v=0;v<=lim;v+=20)s+=line(l,y(v),r,y(v))+tx(l-9,y(v)+4,v,'','end');
 for(let v=0;v<=200;v+=narrow?50:25)s+=tx(x(v),bot+19,v,'','middle');
 s+=tx((r+l)/2,h-3,'Mean arterial pressure  ·  mm Hg','hl','middle');
 return {w,h,x,y,s,narrow,send};
}
function renderDots(){
 let {x,y,s,narrow,send}=coords('dots');
 const k=state.curve,j=state.dot;
 if(k!==1)s+=path('M'+x(34)+','+y(30)+' Q'+x(36)+','+y(55)+' '+x(55)+','+y(55)+' L'+x(174)+','+y(55),B,2.2);
 if(k>0)s+=path(poly([[15,12],[60,50],[150,50],[187,78]].map(([a,b])=>[x(a),y(b)])),W,2.6,'6 5');
 if(k===1){
   s+=tx(x(105),y(60),'Assumed plateau','ochre','middle');
   $('dotinfo').innerHTML='<b>The familiar teaching sketch.</b> The bends at 60 and 150 are illustrative. The high-pressure upturn came later. Select Overlay to see where the measurements stop.';
 }else{
   const [a,b,g]=data.dots[j];
   data.dots.forEach(([m,q],i)=>{s+='<g class="point" data-pt="'+i+'"><title>Group '+(i+1)+' · MAP ≈ '+m+' · CBF ≈ '+q+'</title>'+dot(x(m),y(q),narrow?4.6:5.9,C)+dot(x(m),y(q),8,'transparent','none',0)+'</g>'});
   const d=k===2&&a>=150?1:-1;
   s+=line(x(a),y(b)+8*d,x(a),y(b)+22*d,M,1)+dot(x(a),y(b),6,B,P,2)+dot(x(a),y(b)+29*d,11,B,B,1)+'<text text-anchor="middle" x="'+x(a)+'" y="'+(y(b)+29*d+4)+'" style="fill:'+P+';font-weight:650">'+(j+1)+'</text>';
   if(k===2)s+=tx(x(124),y(17),'Dashed = teaching curve','ochre','middle');
   $('dotinfo').innerHTML='<b>Group '+(j+1)+' · '+g+'</b><br>MAP ≈ '+a+' mm Hg &nbsp; · &nbsp; CBF ≈ '+b+' mL/100 g/min';
 }
 document.querySelector('.keys').hidden=k===1;
 all('[data-dot]').forEach((b,i)=>b.setAttribute('aria-pressed',i===j));
 send(s);
}
function renderOld(){
 let {w,x,y,s,narrow,send}=coords('old');
 const both=state.old;
 if(both){
  data.old.forEach(([g,k,n,a,b,c,d],i)=>{
   const cl=i===3?W:C;
   s+=line(x(a),y(c),x(b),y(d),cl,2)+dot(x(a),y(c),5,P,cl,2)+dot(x(b),y(d),5.1,cl);
   let sy=i===0?y(d):y(c),sx=i===0?x(b):x(a),dy=[31,-15,-13,-13,-16][i],dx=[0,-14,6,0,-12][i];
   if(i===0)s+=line(sx,sy+6,sx,sy+18,M);
   s+=tx(sx+dx,sy+dy,g,'hl','middle');
  });
  $('oldinfo').innerHTML='<b>Open dot → solid dot.</b> Pressure and flow fell in every group. The line in orange is group ID, malignant hypertension. The lines connect observed endpoints only.';
 }else{
  const xx=q=>x(q*1.75);
  s='';
  const l=31,r=w-12,b=narrow?215:265,t=35,z=q=>l+(q-20)*(r-l)/80;
  s+=tx(0,15,'CBF  ·  mL/100 g/min','hl');
  for(let v=0;v<=50;v+=10){let yy=b-(b-t)*v/50;s+=line(l,yy,r,yy)+tx(l-9,yy+4,v,'','end')}
  for(let v=20;v<=100;v+=20)s+=tx(z(v),b+20,v,'','middle');
  s+=tx((l+r)/2,b+42,'Mean arterial pressure  ·  mm Hg','hl','middle');
  data.old.forEach(([g,k,n,a,p,c,d],i)=>{
    const yy=b-(b-t)*d/50,xx=z(p),dy=[-26,31,33,-26,-32][i],dx=[-1,-1,9,0,0][i];
    s+=line(xx,yy,xx+dx,yy+dy-4,M)+dot(xx,yy,6,i===3?W:C)+tx(xx+dx,yy+dy+(dy<0?-2:6),g,'hl','middle')
  });
  $('oldinfo').innerHTML='<b>IB and ID are 60 mm Hg apart.</b> The older normotensive group averaged 29 mm Hg and the malignant hypertension group 89. Both were symptomatic. Switch views to add baseline measurements.';
 }
 send(s)
}
function fixed(){
 const {w,h,send}=frame('fick',212);
 const x=i=>10+i*(w-20)/100;
 let a=seq(101,i=>[x(i),176-124*(1-Math.exp(-i/14))]),v=seq(101,i=>[x(i),176-124*Math.pow(1-Math.exp(-i/24),1.85)]);
 let f=line(10,175,w-10,175)+tx(4,20,'Tracer concentration','hl')+tx(w-10,201,'Elapsed time →','','end');
 f+=path(poly([...a,...v.slice().reverse()])+'Z','none',0,'','var(--soft)')+path(poly(a),C,3)+path(poly(v),W,3,'6 4');
 send(f);
 const step=frame('step',183);
 let x2=t=>8+(step.w-17)*t/100;
 let p=seq(101,i=>[x2(i),i<19?37:i<23?37+(i-19)*23:129]);
 let q=seq(101,i=>[x2(i),i<20?43:i<26?43+(i-20)*16:47+92*Math.exp(-(i-26)/14)]);
 step.send(line(x2(19),25,x2(19),152,M,1,'3 4')+tx(x2(19),16,'Cuff release','hl','middle')+path(poly(p),C,2.7)+path(poly(q),W,2.7,'6 4')+tx(step.w-6,176,'Time →','','end'));
}
function renderLimits(){
 const {w,send}=frame('strand',310);
 const x=t=>10+(w-28)*(t-20)/120;
 let s='';
 for(let i=20;i<=140;i+=20)s+=line(x(i),25,x(i),260,G,1,'3 5')+tx(x(i),281,i,'','middle');
 data.limits.forEach(([name,n,a,b,c,d],i)=>{
  const y=17+i*87;
  const lab=['Normal BP','Treated severe HTN','Poorly controlled or untreated'][i];
  s+=tx(0,y,lab+' · n = '+n,'hl');
  [[a,b,C],[c,d,W]].forEach(([v,sd,co],j)=>{
    if(state.strand>0&&state.strand!==j+1)return;
    const cy=y+23+j*26;
    s+=line(x(v-sd),cy,x(v+sd),cy,co,2)+dot(x(v),cy,5.8,co);
    for(const end of [x(v-sd),x(v+sd)])s+=line(end,cy-5,end,cy+5,co,2);
    const right=x(v+sd)<w-40;
    s+=tx(x(right?v+sd:v-sd)+(right?8:-8),cy+4,v,j?'ochre':'teal',right?'start':'end')
  });
 });
 document.querySelector('#strand + .legend').hidden=state.strand!==0;
 send(s+tx(w/2,305,'Mean pressure  ·  mm Hg','hl','middle'));
}
function renderPrx(){
 const {w,send}=frame('prx',260);
 const k=state.prx, j=Math.sin;
 const a=seq(40,i=>85+(k===2?.14*Math.sin(i*2.7):4*j(i/3)+j(i*1.5)+2*j(i/6)));
 const b=seq(40,i=>16+(k===2?.12*j(i*1.6):(k===1?.32:-.29)*(a[i]-85)+.93*j(i*.92)+.45*j(i*1.4)));
 const avg=v=>v.reduce((a,b)=>a+b,0)/v.length;
 const prod=(a,b)=>a.reduce((s,v,i)=>s+(v-avg(a))*(b[i]-avg(b)),0);
 const cor=prod(a,b)/Math.sqrt(prod(a,a)*prod(b,b));
 let s='';
 [a,b].forEach((row,r)=>{
  const middle=r?16:85,unit=r?4:8,cy=65+r*115,l=30,x=i=>l+i*(w-l-10)/39;
  for(let t=-1;t<=1;t++)s+=line(l,cy+t*38,w-6,cy+t*38)+tx(22,cy+t*38+4,middle-t*unit,'','end');
  s+=tx(0,14+r*115,r?'ICP  ·  mm Hg':'MAP  ·  mm Hg',r?'ochre':'teal')+path(poly(row.map((v,i)=>[x(i),cy-38*(v-middle)/unit])),r?W:C,2.6);
 });
 send(s+tx(28,245,'0 s')+tx(w-6,245,'200 s','','end'));
 $('prxout').innerHTML='<b>Example PRx = '+cor.toFixed(2)+'</b> &nbsp; '+['Opposing slow waves are compatible with a compensatory volume response. Flow remains unmeasured.','The pressures move together. Consider impaired reactivity, shared artifacts and interventions.','Both signals barely vary. A computable correlation alone is a poor reason to change treatment.'][k];
}
const draw={old:renderOld,curve:renderDots,strand:renderLimits,prx:renderPrx};
function redraw(){Object.values(draw).forEach(fn=>fn());fixed()}
let previous=-1;
const size=new ResizeObserver(()=>{const w=$('dots').clientWidth;if(w!==previous&&w>0){previous=w;redraw()}});
size.observe($('dots'));
all('details').forEach(el=>el.addEventListener('toggle',()=>{if(el.open&&el.querySelector('.plot'))redraw()}));
all('[data-switch]').forEach(g=>[...g.children].forEach((b,i)=>b.onclick=()=>{
 const k=g.dataset.switch;state[k]=i;
 [...g.children].forEach((e,j)=>e.setAttribute('aria-pressed',i===j));draw[k]();
}));
function inspect(j){state.dot=j;renderDots()}
all('[data-dot]').forEach((el,i)=>el.onclick=()=>inspect(i));
$('dots').onclick=e=>{let p=e.target.closest('[data-pt]');if(p)inspect(Number(p.dataset.pt))};
function flow(){
 const p=+$('dp').value/100,r=+$('rad').value/100,ratio=p*r**4;
 $('dpOut').textContent=Math.round(p*100)+'%';$('radOut').textContent=(r*100).toFixed(1)+'%';
 $('substitution').textContent=p.toFixed(2)+' × '+r.toFixed(3)+'⁴ ≈ '+ratio.toFixed(3);
 $('flowOut').textContent=(100*ratio).toFixed(1)+'%';
 $('resistanceOut').textContent=(100/r**4).toFixed(1)+'%';
 $('flow').style.width=100*ratio/4+'%';
 const target=Math.round(100*p)+'% of baseline';
 const change=(100*Math.abs(r-1)).toFixed(1);
 const result=r===1?'Both sliders are at baseline.':'A '+change+'% '+(r>1?'increase':'decrease')+' in radius brings flow back to baseline, within rounding.';
 $('solveOut').textContent=Math.abs(r-p**(-.25))<0.00051?result:
  'To restore flow, resistance needs to reach '+target+'. Try '+(ratio<1?'widening':'narrowing')+' the tube.';
}
$('solve').onclick=()=>{$('rad').value=(100*(+$('dp').value/100)**(-.25)).toFixed(1);flow()};
$('resetflow').onclick=()=>{$('dp').value=70;$('rad').value=100;flow()};
$('dp').oninput=$('rad').oninput=flow;
$('atHeart').onclick=$('atTragus').onclick=hydro;
function hydro(event){
 const slider=$('high'),preset=event?.type==='click';
 if(preset)slider.value=event.currentTarget===$('atHeart')?slider.min:slider.max;
 const cm=Number(slider.value),gap=Number(slider.max)-cm;
 const map=85-.74*cm,cpp=map-15;
 const location=cm===0?'At the heart':gap===0?'At the tragus':cm+' cm above the heart';
 $('mapMarker').classList.toggle('snap',preset);
 $('mapMarker').setAttribute('transform','translate(272 '+(170-7*cm)+')');
 $('heartLabel').textContent=cm===0?'Heart (MAP)':'Heart';
 $('hOut').textContent=cm+' cm up';
 slider.setAttribute('aria-valuetext',location+', MAP '+map.toFixed(1)+' mm Hg');
 $('atHeart').setAttribute('aria-pressed',cm===0);
 $('atTragus').setAttribute('aria-pressed',gap===0);
 $('displayMAP').textContent=map.toFixed(1);
 $('displayCPP').textContent=cpp.toFixed(1);
 $('lvlout').dataset.aligned=gap===0?'yes':'no';
 $('lvlout').innerHTML=gap===0?
   '<b>Both at the tragus.</b> CPP reads '+cpp.toFixed(1)+' mm Hg. Moving the transducer corrected the reading. His pressure stayed the same.':
   '<b>Mixed levels.</b> MAP is measured '+gap+' cm below the tragus. The displayed CPP is '+(.74*gap).toFixed(1)+' mm Hg above the tragus-level estimate.';
}
$('high').oninput=hydro;
const els=all('article > section'),navlinks=all('.toc a');
let mark=-1;
function highlight(){
 const y=document.documentElement.scrollTop;let ix=0;
 els.forEach((s,j)=>{if(s.getBoundingClientRect().top<126)ix=j});
 if(mark!==ix){navlinks.forEach((a,j)=>{a.classList.toggle('mark',ix===j);if(ix===j)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});$('jump').selectedIndex=ix;mark=ix}
 $('prog').style.width=Math.min(100,y/Math.max(1,document.documentElement.scrollHeight-innerHeight)*100)+'%';
}
$('jump').onchange=e=>{location.hash=e.target.value;e.target.blur()};
addEventListener('scroll',highlight,{passive:true});
addEventListener('resize',highlight);
all('dialog').forEach(d=>{d.querySelector('.close').onclick=()=>d.close();d.onclick=e=>{if(e.target===d)d.close()}});
all('[data-ref]').forEach(e=>e.onclick=()=>{
 const id='r'+e.dataset.ref,copy=$(id).cloneNode(true);copy.removeAttribute('id');
 $('note').replaceChildren(copy);$('see').href='#'+id;$('source').showModal();
});
$('see').onclick=()=>$('source').close();
all('.photo').forEach(btn=>btn.onclick=()=>{
 const im=btn.querySelector('img'),big=$('bigimg').firstElementChild;
 big.src=im.src;big.alt=im.alt;$('imgname').textContent=im.alt;
 $('piccredit').innerHTML=btn.classList.contains('cube')?document.querySelector('.sourcefoot').innerHTML:btn.closest('figure').querySelector('figcaption').innerHTML.split('<sup>')[0];
 $('zoom').showModal();
});
$('bigimg').onclick=()=>$('zoom').close();
hydro();flow();redraw();highlight();

(() => {
 const options=all('[data-scene]');
 const models=[
  [.80,'A vessel with room to dilate. It can adjust fully over the range shown.',
   'What would you want to know before assuming a patient has this much reserve?'],
  [.97,'One possible case of longstanding hypertension near the lower limit. Little dilation remains.',
   'A history of hypertension alone cannot locate this limit in a particular patient.'],
  [.84,'One possible response to severe TBI. This region is pressure-passive. Nearby vessels may still adjust.',
   'A fixed lumen illustrates lost reactivity. The patient’s diagnosis alone cannot predict this response or its duration.'],
  [1,'Downstream from an occlusion, this vessel has already used all its dilation to support flow.',
   'The pressure here is distal to the obstruction. An arm cuff cannot measure it.'],
  [.96,'High arterial CO₂ has already widened this vessel. Hold CO₂ there and vary the pressure.',
   'Some of the room to compensate was used before the pressure changed.'],
  [.70,'Low arterial CO₂ has narrowed this vessel. Hold CO₂ there and vary the pressure.',
   'Flow can be stable relative to a low starting value. That offers no guarantee of adequate oxygen delivery.']
 ];
 let active=0;
 $('modelParams').innerHTML='<table><thead><tr><th>Example</th><th>Start</th><th>Response</th></tr></thead><tbody>'+models.map(([r],i)=>'<tr><td>'+options[i].textContent+'</td><td>'+Math.round(r*100)+'%</td><td>'+(i===2?'Fixed':'Adjusts')+'</td></tr>').join('')+'</tbody></table>';
 function renderModel(){
   const [base,setup,note]=models[active],delta=Number($('change').value);
   const fmt=v=>v===0?'0%':(v<0?'−':'+')+Math.abs(v)+'%';
   const radius=v=>active===2?base:Math.min(1,base*(1+v/100)**(-.25));
   const q=v=>100*((1+v/100)*(radius(v)/base)**4-1);
   const rr=radius(delta),effect=q(delta);
   $('changeOut').textContent=fmt(delta);
   $('change').setAttribute('aria-valuetext',delta===0?'Starting pressure':Math.abs(delta)+' percent '+(delta>0?'higher':'lower')+' than at the start');
   $('setup').textContent=setup;
   $('lumen').setAttribute('r',rr*67);
   $('startRing').setAttribute('r',base*67);
   $('startRing').setAttribute('stroke-dasharray',base===1?'4 4':'none');
   $('startRing').setAttribute('stroke-dashoffset',base===1?'4':'0');
   const {w,h,send}=frame('response',204);
   const l=39,r=w-22,x=v=>l+(r-l)*(v+30)/60,y=v=>95-2*v;
   let s=tx(0,14,'Flow change','hl');
   for(const v of [-30,0,30]){
    s+=line(l,y(v),r,y(v),v?G:M,1,v?'':'5 4')+tx(l-6,y(v)+4,fmt(v),'','end');
    s+=tx(x(v),176,fmt(v),'','middle');
   }
   s+=line(x(0),27,x(0),156,G,1,'3 3');
   s+=path(poly(seq(241,i=>[x(i/4-30),y(q(i/4-30))])),C,3);
   s+=line(x(delta),y(effect),x(delta),156,W,1.6,'4 3')+dot(x(delta),y(effect),6.5,W,P,2);
   s+=tx((l+r)/2,200,'Pressure change','hl','middle');
   send(s);
   const change=delta===0?'At baseline':active===2?'Fixed lumen':rr===1?'Fully dilated':delta<0?'Wider lumen':'Narrower lumen';
   const flowText=delta===0?'starting flow':Math.abs(effect)<.005?'flow preserved':effect<0?'flow falls':'flow rises';
   const reserve=active===2?'No active response':rr===1?'Dilation exhausted':rr>.94?'Little room left':'Room to dilate';
   $('labNow').innerHTML='<strong>'+change+'</strong><span>'+flowText+'</span>';
   $('interpret').innerHTML='<b>'+reserve+'.</b> '+note;
   $('response').querySelector('svg').setAttribute('aria-label',options[active].textContent+' model. Pressure change '+fmt(delta)+'. '+flowText+'. '+reserve+'.');
 }
 options.forEach((btn,i)=>btn.addEventListener('click',()=>{active=i;options.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));renderModel()}));
 $('change').oninput=renderModel;
 $('neutral').onclick=()=>{$('change').value=0;renderModel()};
 new ResizeObserver(()=>{if($('response').clientWidth>0)renderModel()}).observe($('response'));
 renderModel();
 const rail=document.querySelector('.contents');
 let last=-1;
 function follow(){
   if(!rail.clientHeight||last===mark||mark<0)return;
   last=mark;
   const callback=document.querySelector('.to-bed'),later=mark>=11;
   callback.href=later?'#call':'#callback';callback.textContent=later?'Return to the call ↑':'Jump to the callback ↓';
   const a=navlinks[mark],r=rail.getBoundingClientRect(),s=a.getBoundingClientRect();
   if(s.bottom>r.bottom-6||s.top<r.top+6)rail.scrollTop+=s.top-r.top-rail.clientHeight*.38;
 }
 addEventListener('scroll',follow,{passive:true});
 addEventListener('resize',follow);
 follow();
})();
