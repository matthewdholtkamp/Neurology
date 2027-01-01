// Self-contained teaching models. All inputs are fictional and local.
(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const num = id => Number(byId(id).value);
  const n = (v, places = 1) => v.toFixed(places);

  function model(id, render) {
    const first = byId(id);
    if (!first) return;
    const fig = first.closest('.plate');
    const inputs = [...fig.querySelectorAll('input')];
    const update = () => {
      inputs.forEach(input => {
        const places = (input.step.split('.')[1] || '').length;
        input.labels[0].nextElementSibling.value = n(+input.value, places);
      });
      fig.querySelector('.result').textContent = render(fig);
    };
    inputs.forEach(input => input.addEventListener('input', update));
    update();
  }

  // A comparison keeps the alternatives visible while marking the selected case.
  function markCase(fig, index) {
    fig.querySelectorAll('.caseMarker').forEach(marker => {
      marker.classList.toggle('selected', Number(marker.dataset.case) === index);
    });
  }

  function choose(name, lessons, paint) {
    const group = document.querySelector('[data-switch="' + name + '"]');
    if (!group) return;
    const fig = group.closest('.plate');
    const buttons = [...group.querySelectorAll('button')];
    const update = i => {
      buttons.forEach((b, j) => b.setAttribute('aria-pressed', String(i === j)));
      fig.querySelector('.result').textContent = lessons[i];
      markCase(fig, i);
      if (paint) paint(fig, i);
    };
    buttons.forEach((b, i) => b.addEventListener('click', () => update(i)));
    update(0);
  }

  // Keep all cases readable in print and when JavaScript is unavailable.
  document.querySelectorAll('.plate .switches[hidden]').forEach(group => {
    const buttons = [...group.querySelectorAll('button[aria-controls]')];
    const panels = buttons.map(b => byId(b.getAttribute('aria-controls')));
    if (!buttons.length || panels.some(panel => !panel)) return;
    function select(index) {
      markCase(group.closest('.plate'), index);
      buttons.forEach((b, i) => {
        b.setAttribute('aria-pressed', String(i === index));
        panels[i].hidden = i !== index;
      });
    }
    buttons.forEach((b, i) => b.addEventListener('click', () => select(i)));
    select(0);
    group.hidden = false;
  });

  function stack(fig, values, limit) {
    fig.querySelectorAll('.amount i').forEach((bar, i) => {
      bar.style.width = (100 * values[i] / limit) + '%';
    });
  }

  model('redistribute', fig => {
    const cells = 80 + num('redistribute');
    const total = 100 + num('influx');
    stack(fig, [cells, total - cells], 120);
    return cells + ' mL inside + ' + (total - cells) + ' mL outside = ' + total + ' mL in tissue. ' +
      (total === 100 ? 'Redistribution alone adds no water.' : 'Only the incoming fluid increased the total.');
  });
  choose('aqp', [
    'Less swelling after acute water loading in mice lacking the channel. Entry was a problem here.',
    'More edema in mice lacking the channel during vasogenic injury. Clearance of excess fluid was impaired.'
  ]);
  model('delta', () => {
    const pressure = 19.33 * num('sigma') * num('delta');
    return n(pressure) + ' mm Hg of effective osmotic pressure difference. ' +
      (pressure ? 'The osmotic force favors movement toward blood.' : 'No net osmotic force from this solute.');
  });
model('hb', fig => {
    const bound = 1.34 * num('hb');
    const free = 0.003 * num('po');
    stack(fig, [bound, free], 24);
    return n(bound, 2) + ' bound + ' + n(free, 2) + ' dissolved = ' + n(bound + free, 2) + ' mL O₂/dL.';
  });
  model('cbf', fig => {
    const supplied = 11.42 * num('cbf') / 100;
    const demand = num('met');
    const fraction = demand / supplied;
    stack(fig, [Math.min(demand, supplied), Math.max(0, demand - supplied)], Math.max(demand, supplied));
    return 'Delivery ' + n(supplied, 2) + ' mL O₂/100 g/min. Required extraction ' + n(fraction * 100, 1) +
      (fraction >= 1 ? '%. Demand cannot be sustained at this flow and content.' : '%. Actual extraction is unknown.');
  });
  choose('venous', [
    '4 mL/dL removed. OEF 33%. CMRO₂ 2 mL O₂/100 g/min.',
    '6 mL/dL removed. OEF 50%. CMRO₂ 3 mL O₂/100 g/min.'
  ]);
  choose('thresholds', [
    'Baboon cortex. Evoked response failed around 15. A major potassium rise occurred at lower flows, median near 6.',
    'Awake monkeys. Irreversible injury below about 10–12 after 2–3 hours of occlusion.',
    'Awake monkeys. With permanent occlusion the reported injury boundary rose to roughly 17–18.'
  ], (fig, i) => {
    const [v, width, label] = [[15, 0.7, 'Response lost ≈15'], [11, 2, 'Injury ≈10–12'], [17.5, 1, 'Injury ≈17–18']][i];
    const x = 18 + v * 10.4;
    const rect = fig.querySelector('#marker rect');
    rect.setAttribute('x', x - width * 5.2);
    rect.setAttribute('width', width * 10.4);
    const text = fig.querySelector('#marker text');
    text.setAttribute('x', x);
    text.textContent = label;
  });
model('donor', fig => {
    const gradient = num('donor') - 25;
    const flow = gradient / num('resist');
    stack(fig, [flow], 40);
    return num('donor') + ' − 25 = ' + gradient + ' mm Hg. Flow index ' + n(flow) +
      (gradient ? '.' : '. No driving gradient remains.');
  });
  choose('phase', [
    'Early. Only a faint outline shows beyond the left M1 clot. Timing and poor filling are hard to separate.',
    'Later. Some branches beyond the left M1 occlusion are beginning to fill.',
    'Latest. More distal vessels are visible through delayed collateral filling. The left M1 remains blocked.'
  ], (fig, i) => {
    fig.querySelector('#late').setAttribute('opacity', [0.10, 0.45, 0.9][i]);
  });
  choose('bolus', [
    'Complete acquisition. The signal is back near its starting value.',
    'The scan stopped during washout. Inspect the acquisition before trusting the volumes.'
  ], (fig, i) => {
    fig.querySelector('#stop').setAttribute('transform', 'translate(' + (i ? 160 : 327) + ')');
    fig.querySelector('#tail').setAttribute('opacity', i ? 0 : 1);
  });
  model('core', fig => {
    const core = num('core');
    const delayed = num('delay');
    const diff = delayed - core;
    stack(fig, diff < 0 ? [0, 0] : [core, diff], 220);
    if (diff < 0) return 'The estimated core exceeds the delayed volume. The nested model breaks down. Review the maps and timing.';
    if (!core) return 'Difference ' + diff + ' mL. Ratio undefined at zero core. Review the actual maps.';
    const fails = [];
    if (core >= 70) fails.push('core ≥70 mL');
    if (diff < 15) fails.push('difference <15 mL');
    if (10 * delayed < 18 * core) fails.push('ratio <1.8');
    return 'Difference ' + diff + ' mL. Ratio ' + n(delayed / core, 2) + '. ' +
      (fails.length ? 'Missed historical criteria — ' + fails.join(', ') + '.' :
        'All three numerical DEFUSE 3 criteria met. Other criteria still apply.');
  });

  model('ko', fig => {
    const v = 61.5 * Math.log10(num('ko') / 140);
    fig.querySelector('#ek').setAttribute('cx', 24 + (120 + v) * 5);
    return 'Potassium equilibrium voltage ' + n(v) + ' mV. Resting membrane voltage remains unknown.';
  });
  choose('ion', ['Na⁺ · 1 × (−60 − 60) = −120 pA. Inward.', 'K⁺ · 1 × (−60 + 95) = +35 pA. Outward.', 'Na⁺ · 0 × (−60 − 60) = 0 pA. No current.']);
  model('charge', () => {
    const q = num('charge');
    return 'Safety factor ' + n(q / 10, 2) + '. ' + (q < 10 ? 'Next node fails.' : q === 10 ? 'Exactly at threshold.' : 'Above threshold.');
  });
  choose('heat', ['Animal preparation. Warming can block conduction in a single damaged fiber.', 'Three patients with MS. The rate of warming mattered as well as the temperature rise.', 'The scalp response can shrink while some impulses arrive earlier. Latency and amplitude answer different questions.']);

  choose('array', ['Both sites have a prominent field response.', 'The adjacent site has few local spikes despite its large field.'], (fig, i) => {
    ['rowA','rowB'].forEach((id,j) => {
      const y = 28 + 59 * j;
      let d = 'M100 ' + y;
      for (let k=1;k<236;k++) {
        const dy = i ? (k % (j ? 99 : 13) === 6 ? -20 : 0) : Math.sin(k/6) * 14;
        d += 'L' + (100+k) + ' ' + n(y+dy);
      }
      byId(id).setAttribute('d',d);
    });
  });
  model('cl', () => {
    const v = 61.5 * Math.log10(num('cl') / 130);
    return 'ECl = ' + n(v) + ' mV. ' + (v < -65 ? 'Pulls voltage down.' : 'Pulls voltage up. Shunting can still limit firing.');
  });
  choose('inter',['Early stimulation restrained seizures.','The same intervention could prolong seizure activity after a delay.','Increasing chloride extrusion prevented the delayed pro-seizure effect.']);
  choose('brake',['Four patients. A rise during seizures establishes an association.','Disrupting an acid sensor in mice altered termination. The manipulation supports a mechanism in that preparation.']);

  choose('aura',['A small positive edge appears near fixation.','A dim patch trails the advancing edge.','The disturbance reaches farther into the right field.'],(fig,i)=>{
    let d = '';
    for(let j=0;j<35;j++){
      const a=(j-17)*0.066,r=[32,58,86][i]*(j%2?0.82:1);
      d+=(j?'L':'M')+n(175+r*Math.cos(a))+' '+n(96+r*Math.sin(a));
    }
    byId('zig').setAttribute('d',d);
  });
  model('zoomfactor',()=> '6 mm divided by '+num('zoomfactor')+' mm/degree = '+n(6/num('zoomfactor'),2)+' degrees.');
  choose('instrument',['Regional flow. A moving area of reduced flow followed early increased flow.', 'Blood oxygenation signal. Three people, about 3.5 mm/min across visual cortex.', 'Implanted contacts. One attack with spreading suppression around 3 mm/min.']);
  choose('pain',['Headache overlaps aura.','Headache begins after the visual symptoms resolve.','No headache during this attack.'],(fig,i)=>byId('painline').setAttribute('d',['M145 61H336','M230 61H336',''][i]));

  model('elapsed', fig => {
    const a = 0.76*Math.exp(-num('elapsed')/3.6);
    const b = 0.24*Math.exp(-num('elapsed')/31);
    stack(fig,[a,b],a+b);
    return n(100*(a+b))+'% of modeled events are ongoing. Of those, '+n(100*b/(a+b))+'% belong to the longer component.';
  });
  choose('blocked',['Motor activity cannot be assessed reliably under neuromuscular blockade.','Obtain urgent EEG. An electrical seizure may still be present.']);
  choose('receptors',['Surface receptors face the cleft.','Some receptors have moved inside the cell.'],(fig,i)=>{
    fig.querySelectorAll('.channel').forEach((ch,j)=>ch.setAttribute('transform','translate(0 '+(i&&j%2?46:0)+')'));
  });
  choose('cap',['60 × 60 = 3,600 mg in the study regimen.','75 × 60 = 4,500 mg. Exactly at the cap.','80 × 60 = 4,800 mg before applying the cap. Study dose 4,500 mg.']);
  choose('recover',['IV load starts. He is still convulsing.','Last visible jerk. Begin tracking recovery now.','Load complete. Six minutes after the last jerk. He remains unresponsive and EEG is being arranged.']);

  model('lead', () => '40 − (' + num('lead') + ') = ' + (40-num('lead')) + ' µV.');
  model('counted', () => {
    const count = num('counted');
    let d = 'M12 35';
    const dx = 326/count;
    for(let i=0;i<count;i++) d+='l'+[dx*0.25,0, dx*0.15,-20, dx*0.15,28, dx*0.2,-8, dx*0.25,0].join(' ');
    byId('teeth').setAttribute('d', d);
    return count + ' / 10 = '+ n(count/10) + ' Hz. ' + (count>25?'Electrographic seizure by frequency.':count>10?'Ictal–interictal continuum.':'Outside the IIC under these assumptions.');
  });
  choose('hour',['One continuous 10-minute seizure meets status criteria. Only 16.7% of the hour is involved.','Three four-minute seizures total 12 minutes, or 20%. Status by cumulative burden.','18 minutes of IIC alone. Zero electrographic seizure minutes. No electrographic status.'],(fig,i)=>{
    const g=byId('bursts');
    g.replaceChildren();
    for (const [start,duration] of [[[9,10]],[[3,4],[24,4],[50,4]],[[20,18]]][i]) {
      const rect=document.createElementNS('http://www.w3.org/2000/svg','rect');
      for (const [attr,v] of Object.entries({x:18+start*5.2,y:18,width:duration*5.2,height:26,fill:i===2?'var(--warm)':'var(--teal)'})) rect.setAttribute(attr,v);
      g.append(rect);
    }
  });
  function paintBars(fig,scale,values) {
    fig.querySelectorAll('.livebar').forEach((bar,i)=>bar.setAttribute('width',334*values[i]/scale));
  }
  model('axonTravel',fig=>{
    const d=num('axonTravel');
    paintBars(fig,1.5,[d/10,d]);
    return 'Arrival at the cord in '+n(d/10,2)+' s and '+n(d,2)+' s. Gap '+n(d*0.9,2)+' s.';
  });
  model('vorFraction',fig=>{
    const supplied=7.5*num('vorFraction'), left=7.5-supplied;
    paintBars(fig,7.5,[supplied,left]);
    return 'Slow phase '+n(supplied,2)+'°. Correction '+n(left,2)+'°.';
  });
  model('junctionReserve',fig=>{
    const v=num('junctionReserve');
    paintBars(fig,30,[v,18]);
    return v+' ÷ 18 = '+n(v/18,2)+'. '+(v===18?'At threshold.':v>18?'Above threshold.':'Below threshold.');
  });
  model('pumpVolume',fig=>{
    const rate=6000/num('pumpVolume'), useful=6-0.15*rate;
    paintBars(fig,6,[useful,6-useful]);
    return n(rate)+' breaths/min. Effective ventilation '+n(useful,2)+' L/min. Model PaCO₂ '+n(168/useful,0)+' mm Hg.';
  });
  model('wristLoad',fig=>{
    const value=8/Math.sqrt(num('wristLoad'));
    paintBars(fig,8,[value,8]);
    return 'Fixed stiffness '+n(value,2)+' Hz. Matched change 8.00 Hz.';
  });
})();
