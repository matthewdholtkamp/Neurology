"""MkDocs hook for the figures, references and section navigation of The Long Answer."""
import html
import re
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit

from bs4 import BeautifulSoup
from mkdocs.exceptions import PluginError

ASSETS = "../../assets/autoregulation/"
SOURCES = Path(__file__).with_name("study")


def esc(value):
    return html.escape(str(value))


def ext(url, label):
    return f'<a href="{esc(url)}" target="_blank" rel="noopener noreferrer">{label} ↗</a>'


# The row number is the citation number. A sixth column adds a library link.
def bibliography(name):
    rows = [line.split("\t") for line in (SOURCES / name).read_text(encoding="utf-8").splitlines()]
    for n, row in enumerate(rows, 1):
        if len(row) not in (5, 6) or not all(url.startswith("https://") for url in row[4:]):
            raise PluginError(f"Invalid study reference in {name} at row {n}")
    return rows


refs = bibliography("references.tsv")


def cite(n, sources=refs):
    if not 1 <= n <= len(sources):
        raise PluginError(f"Missing study reference {n}")
    year, author = sources[n - 1][:2]
    return (f'<button class="cite" type="button" data-ref="{n}" '
            f'aria-label="Source {n}, {esc(author)}, {esc(year)}">{n}</button>')


def cites(*numbers, sources=refs):
    return '<sup>' + ''.join(cite(n, sources) for n in numbers) + '</sup>'


def ref(i, sources=refs):
    year, author, title, body, url, *library = sources[i - 1]
    alternate = ""
    if library:
        link = library[0]
        host = urlsplit(link).hostname
        if host in ("doi.org", "www.ahajournals.org") or "/PMC6633368/" in link:
            label = "Published correction"
        elif body.startswith("Accepted manuscript"):
            label = "Accepted manuscript"
        elif body.startswith("Preprint"):
            label = "Preprint"
        elif host == "pmc.ncbi.nlm.nih.gov":
            label = "Full text at PMC"
        elif host == "pubmed.ncbi.nlm.nih.gov":
            label = "PubMed record"
        elif host == "braintrauma.org":
            label = "Guideline PDF"
        else:
            label = "Full text PDF" if urlsplit(link).path.lower().endswith(".pdf") else "Full text"
        alternate = " " + ext(link, label)
    return (f'<div class="ref" id="r{i}"><span class="refn">{i:02}</span><div>'
            f'<b>{esc(author)} · {esc(year)}</b><h4>{ext(url, esc(title))}</h4>'
            f'<p>{esc(body)}{alternate}</p></div></div>')


def buttons(group, items):
    controls = ''.join(
        f'<button type="button" aria-pressed="{str(i == 0).lower()}">{label}</button>'
        for i, label in enumerate(items)
    )
    return (f'<div class="options" data-switch="{group}" role="group" '
            f'aria-label="{group.capitalize()} options">{controls}</div>')


def figure(kind, title, content, caption, refids):
    # Number figures by reading order when the Markdown is rendered.
    return ('<figure class="plate" id="figNUMBER"><div class="figtop">'
            f'<span>Fig. NUMBER</span><span>{kind}</span></div><h4>{title}</h4>{content}'
            f'<figcaption>{caption} {cites(*refids)}</figcaption></figure>')


def plot(key, label):
    fallback = (SOURCES / f"default-{key}.svg").read_text(encoding="utf-8").strip()
    fallback = re.sub(r'aria-label="[^"]*"', lambda _: f'aria-label="{esc(label)}"', fallback, count=1)
    return f'<div class="plot" id="{key}">{fallback}</div>'


def table(headers, rows, details='Show data'):
    head = ''.join(f'<th>{cell}</th>' for cell in headers)
    body = ''.join('<tr>' + ''.join(f'<td>{c}</td>' for c in row) + '</tr>' for row in rows)
    return (f'<details class="raw"><summary>{details}</summary><table><thead><tr>{head}</tr>'
            f'</thead><tbody>{body}</tbody></table></details>')


def photo(name, alt):
    return (f'<button class="photo {name}" aria-label="Enlarge · {esc(alt)}">'
            f'<img loading="lazy" src="{ASSETS}{name}.jpg" alt="{esc(alt)}">'
            '<span aria-hidden="true">⤢</span></button>')


def disclosure(question, answer):
    return f'<details class="dig"><summary>{question}</summary><p>{answer}</p></details>'


license=ext('https://creativecommons.org/licenses/by-sa/4.0/','CC BY-SA 4.0')
wm='https://commons.wikimedia.org/wiki/File:'
credit='Antonino Paolo Di Giovanna · '+license
dots=[[32,29,'Severe drug-induced hypotension'],[35,31,'Severe drug-induced hypotension'],[57,57,'Moderate drug-induced hypotension'],[64,59,'Moderate drug-induced hypotension'],[84,54,'Pregnant women without hypertension'],[87,54,'Healthy young men'],[120,53,'Drug-induced hypertension'],[130,53,'Hypertensive pregnancy'],[134,57,'Essential hypertension'],[153,57,'Essential hypertension'],[173,56,'Essential hypertension']]
b54=[['IA','Younger normotensive',7,84,35,45.6,31.3],['IB','Older normotensive',10,79,29,48.3,29],['IC','Essential hypertension',8,113,47,47.9,29.1],['ID','Malignant hypertension',7,179,89,60.3,35.1],['IE','Postural hypotension',5,103,50,55.8,35.1]]
st=[['Normotensive',10,73,9,43,8],['Treated severe hypertension',9,96,17,53,18],['Untreated or poorly controlled severe hypertension',13,113,17,65,10]]
fig={}
fig['curve']=figure('Historical reconstruction','Eleven groups, one very familiar line',
 buttons('curve',['1959 points','Teaching curve','Overlay'])+plot('dots','Approximate pressure and flow for eleven published group means, with a selectable textbook comparison')+
 '<div class="readout" id="dotinfo" aria-live="polite"></div><div class="keys" aria-label="Inspect a group">'+''.join(f'<button data-dot="{j}">{j+1}</button>' for j in range(11))+'</div>'+
 table(['Dot','Group','MAP','CBF'],[[i+1,row[2],row[0],row[1]] for i,row in enumerate(dots)],'Inspect the coordinates and units'),
 'Approximate means read from a scan of Lassen’s Fig. 1, p. 197. MAP in mm Hg and CBF in mL/100 g/min. The solid line sketches the original drawing. The dashed teaching curve is conceptual. Neither line is a fitted patient response.',[1,2,27])
fig['old']=figure('Human data · 1954','Five groups at the onset of symptoms',
 buttons('old',['Clinical signs','Before vs. during'])+plot('old','Pressure and flow in five groups before and during symptomatic hypotension')+
 '<div id="oldinfo" class="readout" aria-live="polite"></div>'+
 table(['Group','n','MAP','CBF'],[[g+' · '+k,num,f'{ma} → {mb}',f'{fa:.1f} → {fb:.1f}'] for g,k,num,ma,mb,fa,fb in b54],'Read Tables IA–IE as paired means'),
 'Redrawn from group means in Finnerty et al., pp. 1228–29. MAP is carotid-level pressure in mm Hg. CBF is mL/100 g/min. Connecting lines link two means, not a measured trajectory. The group names follow the original terminology.',[3])
fig['fick']=figure('Method · schematic','The jugular blood catches up',
 plot('fick','Arterial tracer rises ahead of jugular venous tracer. Shaded area represents the time integral of the concentration difference.')+
 '<div class="legend"><span>Arterial blood</span><span>Jugular blood</span></div>',
 'Illustrative tracer uptake with arbitrary concentrations and elapsed time. The shaded area represents the time integral of the arterial minus jugular concentration. No patient data.',[4])
fig['vessel']=figure('Isolated rat cerebral artery','One pressure, two very different lumens',
 '<div class="lumens">'+''.join(f'<div><div class="cross"><span style="width:{d/196*95:.2f}%"></span></div><b>{d} µm</b><small>{t}</small></div>' for d,t in [(196,'Calcium-free, relaxed'),(115,'Active tone')])+'</div>',
 'At 60 mm Hg inside the isolated artery, active tone reduced mean diameter by 41% relative to full relaxation. The experiment shows how much the radius can change at one pressure. Lumens to scale, walls schematic.',[12])
fig['radius']=figure('Hagen–Poiseuille · Model','How much dilation would keep flow steady?',
 '''<div class="formula tubeLaw">
 <div role="math" aria-label="Flow equals pi times radius to the fourth power times pressure drop, divided by eight times viscosity times length">Q = <span class="fraction"><span>π r⁴ ΔP</span><span>8 η L</span></span></div>
 <div class="relative">Flow relative to baseline<b id="substitution"></b></div></div>
 <div class="slider"><label for="dp">Driving pressure (ΔP)</label><output for="dp" id="dpOut"></output><input id="dp" type="range" min="50" max="150" step="5" value="70"></div>
 <div class="slider"><label for="rad">Vessel radius (r)</label><output for="rad" id="radOut"></output><input id="rad" type="range" min="75" max="125" value="100" step=".1"></div>
 <div class="pipe"><div class="water" id="flow"></div></div><div class="ticks" aria-hidden="true"><span>0</span><b>100%</b><span>400%</span></div>
 <div class="tubeResults" aria-live="polite" aria-atomic="true"><div class="flex formulaend"><span>Flow (Q)</span><strong id="flowOut"></strong></div>
 <div class="flex formulaend"><span>Resistance (R)</span><strong id="resistanceOut"></strong></div></div>
 <div class="act"><button class="primary" id="solve">Restore baseline flow</button><button class="ghost" id="resetflow">Reset</button></div><p id="solveOut" class="readout"></p>''',
 'Each setting represents steady, fully developed laminar flow of a Newtonian fluid through one rigid, uniform, circular tube. Length and viscosity stay fixed. All percentages compare with baseline. Cerebral vessels branch, pulsate and change tone. This model cannot predict an individual patient’s CBF.',[41,44])
fig['atlas']=figure('Anatomy · two scales','From the circle of Willis to one millimeter of cortex',
 '<div class="atlas"><div>'+photo('gray','Human cerebral arteries viewed from beneath the brain')+'<b>Human brain · inferior view</b><p>The circle links proximal inflow routes. It tells us little about local reserve.</p></div><div>'+photo('cortex','Two-photon image of mouse cortical vessels, color coded by depth')+'<b>Mouse cortex · surface to 1 mm</b><p>Color marks depth in the projection. It does not encode flow or oxygenation.</p></div></div>',
 ext(wm+'Arteries_beneath_brain_Gray_closer.jpg','Gray’s Anatomy, plate 516')+' · Public domain. '+ext(wm+'Blood_vessels-MIP.jpg','Two-photon projection')+' · '+credit+'. Open either image to enlarge.',[9])
fig['height']=figure('Interactive model · hydrostatics','One arterial line, two reference levels',
 '''<div class="levelControl">
 <label for="high">Move the MAP transducer</label><output for="high" id="hOut">0 cm up</output>
 </div>
 <div id="levelpic">
 <input id="high" type="range" min="0" max="20" step="1" value="0" aria-orientation="vertical" aria-describedby="levelHelp">
 <svg viewBox="0 0 440 200" role="img" aria-label="The tragus and ICP reference stay 20 centimeters above the heart. The MAP transducer starts at heart level.">
 <g fill="none" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">
 <path transform="translate(0 -18)" d="M12 47C7 24 43 20 42 43C42 54 32 56 30 64C28 74 15 72 16 62M19 43Q18 34 27 35C36 36 36 46 29 49Q23 51 24 56" stroke="var(--blue)"/>
 <path transform="translate(0 36)" d="M26 151C-9 127 15 103 26 119C39 103 60 127 26 151Z" stroke="var(--warm)"/>
 </g>
 <text class="landmark" x="54" y="37">Tragus (ICP)</text>
 <text class="landmark" id="heartLabel" x="54" y="177">Heart (MAP)</text>
 <path d="M199 30H335" stroke="var(--blue)" stroke-width="2" stroke-dasharray="5 5"/>
 <path d="M199 170H335" stroke="var(--warm)" stroke-width="2" stroke-dasharray="5 5"/>
 <path d="M272 30V170" stroke="var(--track)" stroke-width="13" stroke-linecap="round"/>
 <path d="M337 30h14M337 65h8M337 100h14M337 135h8M337 170h14" stroke="var(--mut)" stroke-width="2"/>
 <g text-anchor="end"><text x="435" y="37">20 cm</text><text x="435" y="107">10 cm</text><text x="435" y="177">0 cm</text></g>
 <circle cx="198" cy="30" r="8" fill="var(--blue)" stroke="var(--panel)" stroke-width="2"/>
 <circle cx="198" cy="170" r="8" fill="var(--warm)" stroke="var(--panel)" stroke-width="2"/>
 <g id="mapMarker" transform="translate(272 170)">
 <rect x="-53" y="-25" width="106" height="50" rx="13" fill="var(--warm)" stroke="var(--panel)" stroke-width="3"/>
 <path d="M-33 -13v26M-40 -6l7 -7 7 7M-40 6l7 7 7 -7" fill="none" stroke="var(--paper)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
 <text x="12" y="8" text-anchor="middle">MAP</text>
 </g></svg>
 </div>
 <div id="levelHelp">Drag MAP along the scale or choose a level.</div>
 <div class="options levelBtns" role="group" aria-label="MAP transducer position">
 <button type="button" id="atHeart" aria-pressed="true">Heart level</button>
 <button type="button" id="atTragus" aria-pressed="false">Tragus level</button>
 </div>
 <div class="levels" role="group" aria-label="Monitor readings in millimeters of mercury">
 <div>MAP<b id="displayMAP">85.0</b></div><span>−</span><div>ICP<b>15</b></div><span>=</span><div>Displayed CPP<b id="displayCPP">70.0</b></div>
 </div>
 <p class="readout" id="lvlout" aria-live="polite" aria-atomic="true"></p>''',
 '<b>Hydrostatics · ΔP = ρgΔh.</b> Multiply fluid density (ρ) by gravity (g) and vertical rise (Δh). Each centimeter up lowers the reading by about 0.74 mm Hg. The patient stays still. The EVD reference stays at the tragus. All pressures are in mm Hg.',[13,14,34,35,46])
fig['rate']=figure('Human data · 1989','A pressure step at three CO₂ levels',
 '<div class="unit">Early rate of regulation, per second</div><div class="bars">'+''.join(f'<div><span>{lab}</span><div><i style="width:{v*250:.1f}%"></i></div><b>{v:.2f}</b></div>' for lab,v in [('Hypocapnia',.38),('Normocapnia',.20),('Hypercapnia',.11)])+'</div>'+
 '<div class="unit">What the first few seconds can hide</div>'+plot('step','Conceptual rapid drop in arterial pressure and transient decline then partial recovery of velocity')+'<div class="legend"><span>Pressure</span><span>MCA velocity</span></div>',
 'Bars are reported early rates of relative resistance adjustment normalized to the pressure step. Higher is faster. Curves below the bars are teaching sketches with separate normalized baselines, not digitized recordings.',[15])
fig['strand']=figure('Human data · 1976','Which lower limit?',
 buttons('strand',['Both endpoints','Autoregulation','Symptoms'])+plot('strand','Mean pressures and one standard deviation for three groups at autoregulatory and clinical endpoints')+'<div class="legend"><span>Lower limit</span><span>Mild symptoms</span></div>'+
 table(['Group','n','Lower limit','Symptoms'],[[a,b,f'{c} ± {d}',f'{e} ± {f}'] for a,b,c,d,e,f in st],'Read numerical values'),
 'Pressure in mm Hg. Dots show means and whiskers show ±1 SD, not confidence intervals. Treated patients had previously severe hypertension. These are historical experimental findings, never treatment targets.',[18])
fig['prx']=figure('Interactive model · synthetic traces','A correlation can’t tell you what moved the pressure',
 buttons('prx',['Opposite','Together','Little variation'])+plot('prx','Illustrative time series of slow mean arterial pressure and intracranial pressure waves')+'<div class="readout" id="prxout" aria-live="polite"></div>',
 'Synthetic 40-pair example using five-second bins. The two pressure axes have different scales in mm Hg. The coefficient is calculated from the displayed example series. No clinical cutoffs are implied.',[20,26])
fig['trials']=figure('Clinical trials · 90 days','What was randomized?',
 '<div class="unit">Functional independence · modified Rankin Scale 0–2</div>'+
 ''.join(f'<div class="trial"><b>{trial}</b><p>{desc}</p><div class="bars trialbar">'+''.join(f'<div><span>{lab}</span><div><i style="width:{v}%"></i></div><b>{v:.1f}%</b></div>' for lab,v in pairs)+'</div></div>' for trial,desc,pairs in [
 ('OPTIMAL-BP · 2023','24 h · Systolic BP below 140 versus 140–180 mm Hg.',[('Intensive',39.4),('Conventional',54.4)]),
 ('HOPE · 2026','72 h · Systolic BP 140–160 for mTICI 2b or 100–140 for 2c/3 versus below 180 mm Hg. The experimental protocol allowed pressors.',[('Grade-guided',60),('Control',47.1)])]),
 'Trial arms, not prescribing guidance. Each track runs from 0 to 100%. Compare within trials only. Published absolute differences were −15.1 percentage points (95% CI −26.2 to −3.9) and +13.3 (4.1 to 22.6), respectively. Reported estimates can differ from subtraction of raw percentages.',[24,25])
fig['questions']=''.join(disclosure(q,a) for q,a in [
 ('Bed 6 now has a CPP of 65. What would keep his flow unchanged?', 'His resistance would have to rise in the same proportion as his CPP, roughly 18%. The arterial line and ICP monitor can’t tell us whether it did. '+cites(9,41)),
 ('Two MAPs are 15 mm Hg apart. What should I check before blaming the brain?', 'The reference levels. A vertical difference of about 20 cm can account for nearly 15 mm Hg in a fluid-filled system. Verify leveling, waveform and timing before interpreting a change. '+cites(13,14)),
 ('A patient is talking normally. Have we proved the pressure is above the lower limit?', 'No. The pressure at the onset of symptoms was lower on average than the measured lower limit in all three groups in the 1976 study. A normal conversation does not measure reserve. '+cites(18))])
fig['refs']='<div class="refs">'+''.join(ref(i) for i in range(1,len(refs)+1))+'</div>'
root="../../"
def guide(path, name): return f'<a href="{root}{path}">{name} →</a>'
fig['numbers']='''<div class="chartline" aria-label="Initial readings in millimeters of mercury">
<div class="chartstrap"><span>Bed 6 &nbsp; / &nbsp; Fictional case</span><span>mm Hg</span></div>
<div class="vitals">
<div><b>85</b> MAP<small>Mean arterial pressure</small></div><i>−</i>
<div><b>15</b> ICP<small>Intracranial pressure</small></div><i>=</i>
<div><b>70</b> CPP<small>Cerebral perfusion pressure</small></div>
</div></div>'''
fig['map']='''<nav class="caseMap" aria-label="Four clinical questions">
<div class="routeTitle">Four questions for this call</div>'''+''.join(f'<a href="#{dest}"><em>{k}</em><span>{label}</span><b aria-hidden="true">↓</b></a>' for k,label,dest in [
('Pressure','Is his CPP really 70?','level'),('Flow','How much flow can he have at 55?','flow-case'),('Reserve','What if his vessels can’t dilate?','experiment'),('Monitoring','Can we trust his “optimal” CPP?','intensive')])+'''</nav>'''
fig['experiment']=figure('Illustrative model','How much flow is preserved?',
'''<div class="scenes" role="group" aria-label="Illustrative scenarios">'''+''.join(f'<button type="button" data-scene="{i}" aria-pressed="{str(i==0).lower()}">{name}</button>' for i,name in enumerate(['Healthy adult','Chronic hypertension','Severe TBI example','Large-vessel occlusion','Hypercapnia','Hypocapnia']))+'''</div>
<p id="setup"></p>
<div class="slider pressure"><label for="change">Local pressure gradient</label><output for="change" id="changeOut"></output><input id="change" type="range" min="-30" max="30" step="5" value="-20"></div>
<div class="extent"><span>−30%</span><button class="neutral" id="neutral" type="button">Baseline</button><span>+30%</span></div>
<div id="labNow" aria-live="polite" aria-atomic="true"></div><div class="visualPair">
<div class="profile">
<svg viewBox="0 0 154 154" id="arteriole" role="img" aria-label="Cross section of the model vessel and its remaining room for dilation">
 <circle cx="77" cy="77" r="74" fill="var(--tint)"/>
 <circle cx="77" cy="77" r="67" stroke="var(--mut)" fill="var(--panel)" stroke-dasharray="4 4" stroke-width="1.7"/>
 <circle id="lumen" cx="77" cy="77" r="53" fill="var(--teal)"/>
 <circle id="startRing" cx="77" cy="77" r="51" stroke="var(--warm)" fill="none" stroke-width="2.5"/>
</svg>
<div class="vkey"><span>Lumen now</span><span>Start</span><span>Maximum</span></div>
</div>'''+plot('response','Modeled flow versus pressure relative to the starting point')+'''</div>
<div id="interpret" class="labReport"></div>
<details class="raw assumptions"><summary>See the assumptions and the math</summary>
<p>Each example starts at its own baseline. The horizontal axis is the percentage change in the local driving pressure across one segment. The vertical axis is the change in flow from that example’s baseline. Zero means unchanged. Absolute starting flows can differ substantially.</p>
<p>Let p be the pressure gradient divided by its starting value. To maintain flow, the model asks for a radius of r₀ × p⁻¹⁄⁴. Radius cannot exceed the dashed circle. In the passive example radius stays fixed. Relative flow is p × (r/r₀)⁴. Length and viscosity stay constant.</p>
<p>The starting radii below are fractions of a schematic maximum. I picked them to make the mechanics visible. They have no diagnostic or dosing use. Actual responses vary within and between patients.</p>
<div id="modelParams"></div>
<p>The CO₂ examples change starting tone only. Each then holds CO₂ steady. The model has no time delay, collateral network, metabolic demand or intracranial volume response.</p>
</details>''',
'Examples use hypothetical vessel sizes and responses. The studies explain the physiology. The graph cannot set a patient’s treatment target.',[9,12,15,18,26,30])
bp='stroke/#blood-pressure-the-rules-change-by-pathway'
icp='neurocritical-care/increased-icp/'
scenarios=[
('Acute ischemic stroke','“His arm got weaker when his pressure fell.”',
'An occluded artery may leave downstream vessels fully dilated. A pressure drop can then reduce collateral flow. Reassess the deficit urgently with the stroke team, including reperfusion eligibility. That timing alone cannot establish the cause or justify a pressor.',
guide(bp,'Stroke BP pathways'),[9,30]),
('Intracerebral hemorrhage','“Do we leave the pressure up for perfusion?”',
'High systolic pressure can favor hematoma expansion. With a large bleed, rising ICP can also narrow the perfusion gradient. Use the hemorrhage pathway and account for severity. Check the presenting systolic pressure and the time to target, then reassess perfusion as pressure changes.',
guide('stroke/intracerebral-hemorrhage/#blood-pressure','ICH blood pressure')+' '+guide('stroke/intracerebral-hemorrhage/#anticoagulation-antiplatelet-reversal','Reversal'),[31]),
('Severe TBI','“Their CPPs are identical. Are they getting the same flow?”',
'At the same driving pressure, the vascular bed with higher resistance has lower flow. Check how the numbers were obtained, then compare trends, pupils, imaging and each patient’s goals.',
guide(icp+'#icp-monitoring-who-with-what-and-to-what-targets','ICP monitoring and targets'),[9,28,29]),
('Chronic hypertension','“Didn’t you just tell me lowering the pressure was dangerous?”',
'A sudden fall during an acute injury and gradual outpatient treatment ask different things of the circulation. Ask about the time course, the acute diagnosis and the long-term prevention plan.',
guide('stroke/prevention/','Stroke prevention'),[18,19]),
('Hyperventilation','“The ICP came down. Did we improve blood flow?”',
'Lower arterial CO₂ can constrict vessels and reduce both blood volume and flow. Check the gas and the reason for ventilation changes. A lower ICP alone cannot establish adequate oxygen delivery. Avoid routine prophylactic hyperventilation in severe TBI.',
guide(icp+'#management','Elevated ICP management'),[9,28]),
('After thrombectomy','“The artery is open. Can we use the same pressure goal for everyone?”',
'An angiogram shows how much territory reperfused. Regional injury and residual obstruction still vary. Check the reperfusion result and the treating team’s postprocedure order before interpreting a pressure change.',
guide(bp,'Blood pressure after thrombectomy'),[23,24,25,32])]
fig['uses']='<div class="practice">'+''.join(f'<div class="application"><div class="applabel">{title}</div><h3>{q}</h3><p>{explain} {cites(*nums)}</p><div class="applinks">{link}</div></div>' for title,q,explain,link,nums in scenarios)+'</div>'
fig['answer']='''<div class="answer"><div class="btag">Bed 6 &nbsp; / &nbsp; Repeat readings in mm Hg</div>
<div class="repeat"><span>Tragus MAP <b>70</b></span> − <span>ICP <b>15</b></span> = <span>CPP <b>55</b></span></div>
<blockquote>“No, don’t wean it. His repeat CPP is 55. His ordered minimum is 60. I’m coming to the bedside. Let’s follow his ordered titration protocol now, reassess his pressures and exam, and get the neurocritical care team involved.”</blockquote></div>'''
fig['handoff']='''<div class="bridge bed"><div class="btag">Later in bed 6 · Example handoff</div><p>“Bed 6, CPP goal 60–70. Both transducers at the tragus. The original 70 used heart-level MAP. Repeat CPP was 55. We deferred the wean and titrated norepinephrine per order. On recheck, MAP was 81, ICP 16 and CPP 65. Pupils and exam were unchanged. We’re following the trend.”</p></div>'''+guide(icp+'#icp-monitoring-who-with-what-and-to-what-targets','Open the bedside ICP guide')
fig['takeaways']='<ol class="takeaways">'+''.join(f'<li><a href="#{slug}">{title}</a> {v}</li>' for slug,title,v in [
 ('level','Hydrostatics.','The 20 cm height difference explains the missing 15 mm Hg. Leveling at the tragus corrected his CPP reading to 55.'),
 ('flow-case','Ohm’s law.','CBF ≈ CPP / CVR. Knowing his driving pressure still leaves us one measurement short. What determines resistance?'),
 ('laws','Laplace’s law.','For a given radius, more pressure across the wall means more tension. The muscle can respond by narrowing the lumen.'),
 ('poiseuille','Poiseuille’s law.','In one ideal tube, resistance varies as 1/r⁴. Small changes in radius matter. How much could his arteries still dilate?'),
 ('fick-method','Fick’s principle.','To estimate flow independently, follow a tracer into and out of the brain. A global estimate could still miss a threatened region.'),
 ('doppler','Continuity.','Flow equals mean speed times area. If we used Doppler after his CO₂ changed, could we count on the same area?')])+'</ol>'

def study_blocks(filename, sources):
    """Each named HTML fragment is placed once by the chapter's Markdown."""
    content = (SOURCES / filename).read_text(encoding="utf-8")
    parts = re.split(r"<!-- block:(\w+) -->", content)
    names = parts[1::2]
    if parts[0].strip() or len(names) != len(set(names)) or "refs" in names:
        raise PluginError(f"Invalid or duplicate chapter block in {filename}")
    blocks = {key: value.strip() for key, value in zip(names, parts[2::2])}
    notes = ''.join(ref(i, sources) for i in range(1, len(sources) + 1))
    blocks["refs"] = f'<div class="refs">{notes}</div>'
    return blocks


def on_page_content(html, page, config, files):
    """Expand chapter-only blocks after native Markdown renders, before search indexing."""
    template = page.meta.get("template")
    if template == "autoregulation.html":
        page.meta["plot_data"] = dict(dots=dots, old=b54, limits=st)
        sources, blocks = refs, fig
    elif template == "intracranial-pressure.html":
        sources = bibliography("pressure.tsv")
        blocks = study_blocks("pressure-figures.html", sources)
        def pressure_svg(m):
            return (SOURCES / f"default-{m[1]}.svg").read_text(encoding="utf-8").strip()
        blocks = {k: re.sub(r'<svg id="([a-z]+-chart)"[^>]*></svg>', pressure_svg, v)
                  for k, v in blocks.items()}
    elif template == "physiology.html":
        stem = Path(page.file.src_path).stem
        sources = bibliography(stem + ".tsv")
        blocks = study_blocks(stem + "-figures.html", sources)
    else:
        return html
    page.meta["source_count"] = len(sources)
    used = set()
    number = slot = 0

    def block(match):
        nonlocal number, slot
        name = match[1]
        if name in used or name not in blocks:
            raise PluginError(f"Duplicate or missing study block: {name}")
        used.add(name)
        markup = blocks[name]
        if "figNUMBER" in markup:
            slot += 1
            markup = markup.replace("figNUMBER", f"fig{slot}", 1)
        if markup.startswith("<figure"):
            number += 1
            markup = markup.replace("Fig. NUMBER", f"Fig. {number:02}", 1)
        return markup

    html = re.sub(r"<p>\{\{(\w+)\}\}</p>", block, html)
    html = re.sub(r"\[@([0-9,]+)\]", lambda m: cites(*map(int, m[1].split(",")), sources=sources), html)
    if used != set(blocks) or "{{" in html or "[@" in html:
        raise PluginError(f"Unresolved chapter blocks: {used ^ set(blocks)}")
    cited = {int(n) for n in re.findall(r'data-ref="(\d+)"', html)}
    if cited != set(range(1, len(sources) + 1)):
        raise PluginError(f"Unused or missing references in {page.url}")

    # Align the rail, mobile selector and native heading links with the same anchors.
    parts = re.split(r'<h2 id="([^"]+)">', html)
    sections = page.meta["study_sections"]
    if parts[1::2] != [s["id"] for s in sections]:
        raise PluginError("Chapter headings and study_sections do not match")
    result = [parts[0]]
    for i, (s, content) in enumerate(zip(sections, parts[2::2]), 1):
        label, slug = esc(s["label"]), esc(s["id"])
        result.append(f'<section id="{slug}"><div class="topic">{i:02} &nbsp; / &nbsp; {label}</div>'
                      f'<h2 id="{slug}-title">{content}</section>')
    return "".join(result)


def on_post_build(config):
    """Check the finished links from templates and interactive figures, too."""
    root = Path(config.site_dir)
    render_atlas(root)
    targets = {}
    for path in (root / "the-long-answer").rglob("*.html"):
        source = path.relative_to(root).as_posix()
        doc = BeautifulSoup(path.read_text(encoding="utf-8"), "html.parser")
        for node in doc.select("a[href], img[src], script[src], link[rel=stylesheet]"):
            href = node.get("href") or node["src"]
            url = urlsplit(urljoin("/" + source, href))
            if url.scheme or url.netloc:
                continue
            target = root / unquote(url.path).lstrip("/")
            if target.is_dir():
                target = target / "index.html"
            if not target.is_file():
                raise PluginError(f"Missing study destination on {source}: {href}")
            if url.fragment:
                if target not in targets:
                    page = BeautifulSoup(target.read_text(encoding="utf-8"), "html.parser")
                    targets[target] = {element["id"] for element in page.select("[id]")}
                if unquote(url.fragment) not in targets[target]:
                    raise PluginError(f"Missing study anchor on {source}: {href}")

def render_atlas(root):
    """Index the actual figure anchors, including chapters with unnumbered comparisons."""
    folder = root / "the-long-answer"
    if not (folder / "index.html").is_file():
        return
    aliases = {
        "cerebral-autoregulation": "CPP CBF MAP",
        "intracranial-pressure": "ICP",
        "guillain-barre": "GBS Guillain Barre",
        "neuromuscular-junction": "myasthenia gravis MG",
        "vestibulo-ocular-reflex": "VOR HINTS",
        "lewy-bodies": "DLB",
        "frontotemporal-degeneration": "FTD bvFTD",
        "amyloid": "Alzheimer dementia",
    }
    chapters = []
    for path in folder.glob("*/index.html"):
        doc = BeautifulSoup(path.read_text(encoding="utf-8"), "html.parser")
        number = doc.select_one(".series").get_text(" ", strip=True).split()[-1]
        title = doc.h1.get_text(" ", strip=True)
        cards = []
        for i, figure in enumerate(doc.select("article figure"), 1):
            heading = figure.h4.get_text(" ", strip=True)
            kind = figure.select_one(".figtop span:last-child").get_text(" ", strip=True)
            category = figure.select_one("img")
            mode = "image" if category else "model" if figure.select_one(
                "input, .labSet, .switches, .options, .dial") else "diagram"
            extra = " ".join(a.get("alt", a.get("aria-label", "")) for a in
                             figure.select("svg[role=img],img[alt]"))
            query = " ".join((title, aliases.get(path.parent.name, ""), heading, kind, extra, figure.get_text(" ", strip=True)))
            link = esc(path.parent.name) + "/#" + esc(figure["id"])
            preview = ""
            if category and category.get("src", "").startswith("../../assets/"):
                preview = '<img loading="lazy" alt="" src="' + esc(category["src"][3:]) + '">'
            else:
                tile = f"assets/atlas/{path.parent.name}-{figure['id']}.jpg"
                if (root / tile).is_file():
                    preview = f'<img loading="lazy" decoding="async" alt="" src="../{esc(tile)}">'

            cards.append(
                f'<li data-kind="{mode}" data-terms="{esc(query)}"><a href="{link}">'
                f'<span class="order">{number}.{i:02}</span><span>{esc(heading)}'
                f'<small>{esc(kind)}</small></span>{preview}</a></li>')
        chapters.append((int(number), number, title, cards))
    chapters.sort()
    total = sum(len(row[3]) for row in chapters)
    options = "".join(f'<option value="{n}">{n} · {esc(title)}</option>'
                      for _, n, title, _ in chapters)
    panels = "".join(
        f'<section data-chapter="{n}"><h2><span>{n}</span>{esc(title)}</h2>'
        f'<ul>{"".join(cards)}</ul></section>' for _, n, title, cards in chapters)
    layout = (Path(__file__).parent / "study" / "atlas.html").read_text(encoding="utf-8")
    body = layout.replace("<!-- chapters -->", options).replace("<!-- entries -->", panels)
    body = body.replace("<!-- total -->", str(total))
    # Keep the same theme, site navigation and relative URL depth as the library.
    shell = (folder / "index.html").read_text(encoding="utf-8")
    shell = shell.replace("<title>The Long Answer", "<title>Figure atlas · The Long Answer")
    shell = shell.replace('the-long-answer/" rel="canonical"', 'the-long-answer/atlas.html" rel="canonical"')
    shell = shell.replace('the-long-answer/">\n  <link rel="icon"', 'the-long-answer/atlas.html">\n  <link rel="icon"')
    page = re.sub(r'<main id="chapters".*?</main>', lambda _: body, shell, count=1, flags=re.S)
    (folder / "atlas.html").write_text(page, encoding="utf-8")
