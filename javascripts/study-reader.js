// Shared reading controls, source notes and image inspection.
(() => {
'use strict';
const $ = id => document.getElementById(id);
const all = selector => [...document.querySelectorAll(selector)];

// Native print previews hide the body of a closed disclosure. Restore the reader's place afterward.
let closedForReading;
window.addEventListener('beforeprint', () => {
  if (closedForReading) return;
  closedForReading = all('article details:not([open])');
  closedForReading.forEach(item => { item.open = true; });
});
window.addEventListener('afterprint', () => {
  (closedForReading || []).forEach(item => { item.open = false; });
  closedForReading = undefined;
});

// Each illustrated comparison works independently. Unenhanced HTML includes all views.
all('.labSet').forEach(set=>{
  const controls=set.querySelector('.labTabs');
  const buttons=[...controls.querySelectorAll('button')];
  const frames=[...set.querySelectorAll('.labFrame')];
  if (!buttons.length || buttons.length!==frames.length) return;
  function show(index){
    frames.forEach((frame,i)=>{
      frame.hidden=i!==index;
      buttons[i].setAttribute('aria-pressed',String(i===index));
    });
  }
  buttons.forEach((button,i)=>button.addEventListener('click',()=>show(i)));
  show(0);
  set.classList.add('isReady');
  controls.hidden=false;
});
// Return a model to the worked example without losing the reader's place.
all('.plate').forEach(fig=>{
  if (!fig.querySelector('.dial, #csf, #volume-step, #drain-height')) return;
  const inputs=[...fig.querySelectorAll('input[type=range]')];
  const reset=document.createElement('button');
  reset.type='button';
  reset.className='reset-model';
  reset.textContent='Reset example';
  reset.setAttribute('aria-label','Reset example · '+fig.querySelector('h4').textContent);
  reset.onclick=()=>{
    inputs.forEach(el=>{el.value=el.defaultValue});
    fig.querySelector('[data-mode] button')?.click();
    inputs[0].dispatchEvent(new Event('input',{bubbles:true}));
  };
  fig.querySelector('figcaption,.panelSource').before(reset);
});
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
 $('piccredit').innerHTML=btn.closest('.heroimg')?document.querySelector('.sourcefoot').innerHTML:btn.closest('figure').querySelector('figcaption').innerHTML.split('<sup>')[0];
 $('zoom').showModal();
});
$('bigimg').onclick=()=>$('zoom').close();
 const rail=document.querySelector('.contents');
 let last=-1;
 function follow(){
   if(!rail.clientHeight||last===mark||mark<0)return;
   last=mark;
   const callback=document.querySelector('.to-bed'),later=mark >= els.findIndex(section => section.id === 'callback');
   callback.href=later?'#call':'#callback';callback.textContent=later?'Return to the call ↑':'Jump to the callback ↓';
   const a=navlinks[mark],r=rail.getBoundingClientRect(),s=a.getBoundingClientRect();
   if(s.bottom>r.bottom-6||s.top<r.top+6)rail.scrollTop+=s.top-r.top-rail.clientHeight*.38;
 }
 addEventListener('scroll',follow,{passive:true});
 addEventListener('resize',follow);
 highlight();
 follow();
})();
