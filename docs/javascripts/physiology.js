// Self-contained teaching models. All inputs are fictional and local.
(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const num = id => Number(byId(id).value);
  const n = (v, places = 1) => v.toFixed(places);

  function model(id, render) {
    const first = byId(id);
    if (!first) return;
    const fig = first.closest('figure');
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

  function choose(name, lessons, paint) {
    const group = document.querySelector('[data-switch="' + name + '"]');
    if (!group) return;
    const fig = group.closest('figure');
    const buttons = [...group.querySelectorAll('button')];
    const update = i => {
      buttons.forEach((b, j) => b.setAttribute('aria-pressed', String(i === j)));
      fig.querySelector('.result').textContent = lessons[i];
      if (paint) paint(fig, i);
    };
    buttons.forEach((b, i) => b.addEventListener('click', () => update(i)));
    update(0);
  }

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
    'Early. Few left-sided branches are visible. Timing and poor filling are hard to separate.',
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
})();
