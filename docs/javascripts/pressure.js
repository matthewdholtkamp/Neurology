// Chapter 2. Models are illustrative. The two trial plots use published, aggregate data.
(() => {
  'use strict';
  const el = id => document.getElementById(id);
  const value = id => Number(el(id).value);
  const teal = 'var(--teal)', blue = 'var(--blue)', warm = 'var(--warm)';
  const lineColor = 'var(--hair)', ink = 'var(--ink)';
  const mode = {pvi: 0, pulse: 0, dose: 0, trial: 0};
  const svgNS = 'http://www.w3.org/2000/svg';

  function graph(id, height, description) {
    const svg = el(id);
    const width = Math.max(210, Math.floor(svg.parentElement.clientWidth));
    svg.setAttribute('viewBox', [0, 0, width, height].join(' '));
    svg.setAttribute('aria-label', description);
    svg.replaceChildren();
    function add(name, attrs) {
      const child = document.createElementNS(svgNS, name);
      for (const [k, v] of Object.entries(attrs)) child.setAttribute(k, v);
      svg.appendChild(child);
      return child;
    }
    function text(x, y, s, anchor = 'start', c = ink) {
      const label = add('text', {x, y, 'text-anchor': anchor});
      label.style.fill = c;
      label.textContent = s;
    }
    function line(x1, y1, x2, y2, stroke = lineColor, weight = 1, dash = '') {
      add('line', {x1, y1, x2, y2, stroke, 'stroke-width': weight, 'stroke-dasharray': dash});
    }
    function path(d, stroke, weight = 3) {
      add('path', {d, stroke, 'stroke-width': weight, fill: 'none', 'stroke-linejoin': 'round'});
    }
    return {w: width, add, text, line, path};
  }

  function budget() {
    const a = value('csf'), b = value('venous'), total = a + b;
    el('paid').textContent = total + ' mL';
    el('csf-value').textContent = a + ' mL';
    el('venous-value').textContent = b + ' mL';
    el('csf-bar').style.width = a * 5 + '%';
    el('venous-bar').style.width = b * 5 + '%';
    el('debt').textContent = total === 20
      ? 'The volumes balance. You still don’t know the ICP or how much reserve remains.'
      : (20 - total) + ' mL still unaccounted for. What else must leave or change volume?';
  }
  for (const [moved, other] of [['csf','venous'],['venous','csf']]) {
    el(moved).oninput = () => {
      if (value(moved) + value(other) > 20) el(other).value = 20 - value(moved);
      budget();
    };
  }

  function pvi() {
    const initial = mode.pvi ? 25 : 10;
    const volume = value('volume-step'), index = value('index-step');
    const pressure = (v, p) => p * 10 ** (v / index);
    const final = pressure(volume, initial);
    const description = 'From ' + initial + ' to ' + final.toFixed(1) + ' mm Hg. Increase of ' +
      (final - initial).toFixed(1) + ' mm Hg for ' + volume + ' mL.';
    const {w, add, text, line, path} = graph('pvi-chart', 256, description);
    const x = v => 34 + (w - 52) * v / 10, y = v => 209 - 2.2 * v;
    text(3, 15, 'ICP · mm Hg');
    for (let n = 0; n <= 80; n += 20) {
      line(x(0), y(n), x(10), y(n));
      text(x(0)-8, y(n)+4, n, 'end');
    }
    for (let n = 0; n <= 10; n += 2) text(x(n), 227, n, 'middle');
    text(w / 2, 249, 'Additional volume · mL', 'middle');
    for (const base of [10, 25]) {
      const selected = initial === base;
      const d = Array.from({length: 101}, (_, i) =>
        (i ? 'L' : 'M') + x(i / 10) + ' ' + y(pressure(i / 10, base))).join(' ');
      path(d, selected ? teal : 'var(--mut)', selected ? 3.5 : 1.5);
    }
    line(x(volume), y(final), x(volume), y(0), warm, 1.5, '4 4');
    add('circle', {cx:x(volume), cy:y(final), r:5.5, fill:warm, stroke:'var(--panel)', 'stroke-width':2});
    el('volume-out').textContent = volume + ' mL';
    el('index-out').textContent = index + ' mL';
    el('pvi-out').textContent = description + ' The thin curve shows the other starting pressure.';
  }

  function pulse() {
    const k = mode.pulse;
    const desc = [
      'P1 is tallest. The second and third peaks are easy to pick out.',
      'P2 exceeds P1. Reduced reserve is one possibility. Compare the arterial input and the trend.',
      'One broad wave. Forcing a ratio out of these shoulders gives a very precise description of where you decided to click.'
    ][k];
    const {w, text, line, path} = graph('pulse-chart', 206, desc);
    const x = p => 8 + p * (w - 16);
    const peaks = k === 0 ? [49, 83, 127] : [86, 44, 113];
    const [a,b,c] = peaks;
    line(8,175,w-8,175);
    text(8,14,'Relative pressure');
    text(w-8,197,'One heartbeat →','end');
    let d = 'M8 175 ';
    if (k === 2) {
      d += 'C' + x(.14) + ' 175 ' + x(.12) + ' 49 ' + x(.34) + ' 49 S' +
        x(.67) + ' 113 ' + x(.73) + ' 129 S' + x(.87) + ' 175 ' + x(1) + ' 175';
      text(x(.42),35,'Merged','middle',blue);
    } else {
      const pts = [[0,175],[.21,a],[.29,107],[.42,b],[.58,144],[.67,c],[1,175]];
      pts.slice(1).forEach(([px,py],i) => {
        const mid = x((pts[i][0]+px)/2);
        d += ' C' + mid + ' ' + pts[i][1] + ' ' + mid + ' ' + py + ' ' + x(px) + ' ' + py;
      });
      for (const [j, px] of [.21,.42,.67].entries()) text(x(px),peaks[j]-10,'P'+(j+1),'middle',blue);
    }
    path(d,teal);
    el('pulse-out').textContent = desc;
  }

  function dose() {
    const high = mode.dose === 1;
    const segments = high ? [[0,20,14],[20,40,26],[40,60,14]] : [[0,60,18]];
    const sum = fn => segments.reduce((n,[start,end,p]) => n+(end-start)*fn(p), 0);
    const desc = 'Mean ' + sum(p => p)/60 + ' mm Hg. Time above 22 is ' +
      sum(p => Number(p>22)) + ' min. Area above 22 is ' + sum(p=>Math.max(0,p-22)) + ' mm Hg·min.';
    const {w, add, text, line, path} = graph('dose-chart',215,desc);
    const x = t => 33 + t * (w-48) / 60, y = p => 175 - 4.9*p;
    text(4,14,'ICP · mm Hg');
    for (const n of [0,10,22,30]) {
      line(x(0),y(n),x(60),y(n),n===22 ? warm : lineColor,1.3,n===22 ? '4 4' : '');
      text(26,y(n)+4,n,'end',n===22 ? warm : ink);
    }
    for (const n of [0,20,40,60]) text(x(n),193,n,'middle');
    text(w/2,212,'Minutes','middle');
    let d = '';
    for (const [start,end,p] of segments) {
      if (p>22) add('rect',{x:x(start), y:y(p), width:x(end)-x(start), height:y(22)-y(p), fill:warm, opacity:.27});
      d += (d ? ' L' : 'M') + x(start) + ' ' + y(p) + ' H' + x(end);
      text(x((start+end)/2),y(p)-8,p,'middle',teal);
    }
    path(d,teal);
    el('dose-out').textContent = desc;
  }

  function drain() {
    const h = value('drain-height');
    const desc = h+' cm H₂O corresponds to about '+(h*.73556).toFixed(1)+' mm Hg of hydrostatic pressure. The monitor’s ICP is a different measurement.';
    const {w,add,text,line} = graph('evd-chart',219,desc);
    const x = Math.round(w*.67), y = n => 189 - n*6.1;
    text(4,16,'Drainage height');text(w-3,16,'cm H₂O','end');
    line(6,189,w-40,189,blue,1.8,'4 4');
    text(7,210,'Tragus · zero reference','start',blue);
    line(x,y(25),x,189,lineColor,12);
    for(let i=0;i<=25;i+=5){
      line(x+10,y(i),w-34,y(i));text(w-4,y(i)+4,i,'end');
    }
    line(x,189,x,y(h),teal,7);
    add('circle',{cx:x,cy:189,r:5,fill:blue});
    line(7,y(h),x,y(h),warm,2);
    text(7,y(h)-8,'Outlet · '+h+' cm','start',warm);
    add('circle',{cx:x,cy:y(h),r:5,fill:warm});
    el('height-out').textContent = h+' cm H₂O';
    el('evd-out').textContent = desc;
  }

  // Published percentages in arm order. Show all values as text alongside each bar.
  function bars(root, rows, maximum, groups) {
    root.replaceChildren();
    rows.forEach(([label, a, b]) => {
      const pair = document.createElement('div');
      pair.className = 'result-pair';
      const title = document.createElement('strong');
      title.textContent = label;
      const group = document.createElement('div');
      [a,b].forEach((v,i) => {
        const row = document.createElement('div');
        row.className = 'result-row';
        row.setAttribute('role','img');
        row.setAttribute('aria-label',groups[i]+', '+label+', '+v.toFixed(1)+' percent');
        row.innerHTML = '<span><i style="width:'+ (100*v/maximum) +'%"></i></span><b>'+v.toFixed(1)+'%</b>';
        group.append(row);
      });
      pair.append(title,group);
      root.append(pair);
    });
  }
  const groups = ['Decompression','Medical care'];
  const visits = [
    [[201,188],[26.9,8.5,21.9,15.4,23.4,4.0],[48.9,2.1,14.4,8.0,19.7,6.9]],
    [[194,179],[30.4,6.2,18.0,13.4,22.2,9.8],[52.0,1.7,14.0,3.9,20.1,8.4]]
  ];
  const outcomes = ['Death','Vegetative state','Lower severe disability','Upper severe disability','Moderate disability','Good recovery'];
  function trial() {
    const [[na,nb],a,b] = visits[mode.trial];
    bars(el('trial-results'),outcomes.map((label,i)=>[label,a[i],b[i]]),60,groups);
    el('trial-out').textContent = 'At '+ (mode.trial?12:6) +' months, mortality was ' +
      (b[0]-a[0]).toFixed(1)+' percentage points lower with surgery. Outcomes available for '+na+' surgical and '+nb+' medical patients.';
  }
  bars(el('asdh-results'),[['Additional cranial surgery by two weeks',14.6,6.9],['Wound complications',3.9,12.2]],20,['Flap replaced','Flap left off']);
  const draws = {pvi,pulse,dose,trial};
  for(const group of document.querySelectorAll('[data-mode]')) {
    const key = group.dataset.mode;
    const buttons = [...group.querySelectorAll('button')];
    buttons.forEach((button,i) => button.onclick = () => {
      mode[key] = i;
      buttons.forEach((item,j)=>item.setAttribute('aria-pressed', String(i===j)));
      draws[key]();
    });
  }
  el('volume-step').oninput = el('index-step').oninput = pvi;
  el('drain-height').oninput = drain;
  function redraw() { pvi(); pulse(); dose(); drain(); }
  budget(); trial(); redraw();
  let lastWidth = 0;
  new ResizeObserver(([entry]) => {
    const width = entry.contentRect.width;
    if (width !== lastWidth) { lastWidth = width; redraw(); }
  }).observe(document.querySelector('article'));
})();
