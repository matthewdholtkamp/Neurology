"""Build navigation from the same headings, order sets and tables as the article."""
import html
import json
import re
from pathlib import Path
from urllib.parse import unquote

from bs4 import BeautifulSoup
from markdown.extensions.toc import slugify
from mkdocs.exceptions import PluginError

ROOT = Path(__file__).resolve().parent.parent
LINKS = json.loads((ROOT / "tools/navigation.json").read_text(encoding="utf-8"))
GROUPS = json.loads((ROOT / "tools/topic-groups.json").read_text(encoding="utf-8"))
DECISIONS = json.loads((ROOT / "tools/decision-links.json").read_text(encoding="utf-8"))
ICONS = json.loads((ROOT / "tools/icons.json").read_text(encoding="utf-8"))
TOOLS = {item["key"]: item for item in LINKS["tools"]}
START = {item["href"].split("#")[0]: item["href"].split("#")[1] for item in LINKS["calls"]}
START.update({
    "presentation/dizziness/": "the-bedside-flow",
    "seizure/asm/": "the-working-formulary",
    "military/tricare/": "start-here",
})
TITLES = {
    "stroke/": "Acute ischemic stroke", "seizure/": "Seizure & status",
    "neurocritical-care/coma-workup/": "Coma", "neurocritical-care/ams-workup/": "Altered mental status",
    "headache/": "Headache triage", "presentation/acute-weakness/": "Acute weakness",
    "presentation/dizziness/": "Dizziness & vertigo", "military/tricare/": "TRICARE",
}
DIRECT = {"stroke/": ["nihss", "thrombolysis", "stroke-bp"],
          "seizure/": ["status", "keppra-load", "keppra-maintenance"],
          "neurocritical-care/coma-workup/": ["gcs", "eeg"],
          "headache/migraine/": ["migraine-acute", "migraine-prevention", "migraine-er"],
          "seizure/asm/": ["keppra-load", "keppra-maintenance"]}
# Only actual doses, thresholds and scales belong in these menus. Empty
# means the page has no local regimen. Keep all workflow steps in Sections.
REFERENCES = {
    "presentation/tremor/": [
        ("essential-tremor-treatment", "Essential tremor · propranolol and primidone")],
    "presentation/sleep/": [
        ("restless-legs-syndrome", "RLS · iron thresholds and gabapentin enacarbil"),
        ("dream-enactment-and-other-parasomnias", "REM sleep behavior disorder · melatonin")],
    "presentation/gait-ataxia/": [
        ("note-step-1-get-the-fall-story", "Orthostatic BP · timing and thresholds"),
        ("pots", "POTS · standing heart rate thresholds")],
    "presentation/lumbar-puncture/": [
        ("anticoagulants-and-platelets", "LP · bleeding risk and platelets"),
        ("note-step-2-prepare-and-measure", "Opening pressure · technique and IIH thresholds"),
        ("read-the-csf", "CSF counts and glucose ratio")],
    "presentation/eeg/": [
        ("does-it-meet-seizure-criteria", "Electrographic seizure and status thresholds"),
        ("ictal-interictal-continuum", "Ictal-interictal continuum criteria")],
    "presentation/incidental-mri/": [],
    "presentation/transient-amnesia/": [],
}
catalog = []
destinations = {}


def on_pre_build(config):
    catalog.clear()
    destinations.clear()
    for group in ("calls", "tools", "symptoms", "tests", "lookups", "military", "visits", "intents"):
        catalog.extend(LINKS[group])


def text(node):
    return " ".join(node.get_text().replace("¶", "").split())


def prepare_article(page):
    doc = BeautifulSoup(page.content, "html.parser")
    ids = {el["id"] for el in doc.select("[id]")}

    # Make every alternative readable on mobile, via Find and in print.
    for tabs in doc.select(".tabbed-set"):
        labels = tabs.select(".tabbed-labels label")
        blocks = tabs.select(".tabbed-content > .tabbed-block")
        if len(labels) != len(blocks) or not labels:
            raise PluginError(f"Unmatched tab labels in {page.url}")
        for label, block in zip(labels, blocks):
            heading = doc.new_tag("h3", id=label["for"])
            heading.extend(list(label.contents))
            block.insert_before(heading)
        for el in tabs.select("input, .tabbed-labels"):
            el.decompose()

    # Keep the table and native headers. Its phone layout repeats the column label.
    for table in doc.select("table"):
        headers = [text(th) for th in table.select("thead th")]
        if not headers:
            continue
        wrapper = doc.new_tag("div", attrs={"class": "tablebox"})
        table.wrap(wrapper)
        table["class"] = [*table.get("class", []), "matrix"]
        for th in table.select("thead th"):
            th["scope"] = "col"
        for tr in table.select("tbody tr"):
            for title, cell in zip(headers, tr.find_all("td", recursive=False)):
                cell["data-col"] = title

    for item in doc.select("div.admonition"):
        title = item.find(class_="admonition-title", recursive=False)
        if not title:
            continue
        title["role"] = "heading"
        title["aria-level"] = "3"
        if item.has_attr("id"):
            continue
        name = text(title)
        anchor = "note-" + slugify(name, "-")[:72].rstrip("-")
        if page.url == "stroke/intracerebral-hemorrhage/" and name == "Blood pressure in spontaneous ICH":
            # Keep existing bookmarks working after the order set was retitled.
            anchor = "note-bp-aim-near-140-in-eligible-mild-to-moderate-ich"
        if page.url == "seizure/" and "orderset" in item["class"]:
            if name.startswith("Step 1 — First-line benzodiazepine"):
                anchor = "status-first-line"
            elif name.startswith("Step 2 — Still seizing"):
                anchor = "status-second-line"
            elif name.startswith("Step 3 — Both treatment lines failed"):
                # Preserve bookmarks to the old time-based heading.
                anchor = "note-step-3-refractory-status-40-min-or-2-lines-failed-anesthetize-ceeg"
        unique = anchor
        suffix = 1
        while unique in ids:
            suffix += 1
            unique = f"{anchor}-{suffix}"
        ids.add(unique)
        item["id"] = unique

    sections = []
    doses = []
    for el in doc.select("h2[id], h3[id], .admonition[id]"):
        classes = el.get("class", [])
        heading = el.select_one(".admonition-title") or el
        label = text(heading).replace("🚩", "").replace("📚", "").strip()
        if "admonition" in classes and not (
            set(classes) & {"orderset", "military", "danger", "warning"} or "TRICARE" in label
        ):
            continue
        entry = {"id": el["id"], "label": label,
                 "priority": bool(re.match(r"TRICARE|Military|Discover|Disposition|References|Primary sources|Build a usable", label))}
        sections.append(entry)
        if "orderset" in classes or re.search(r"\bdoses?\b|\bscales?\b|\bscor(e|ing)\b|formulary", label, re.I):
            doses.append(entry)

    if page.url in REFERENCES:
        doses = []
        for anchor, label in REFERENCES[page.url]:
            if anchor not in ids:
                raise PluginError(f"Missing reference {page.url}#{anchor}")
            doses.append({"id": anchor, "label": label})
    destinations[page.url] = ids
    title = text(doc.h1) if doc.h1 else page.title
    if not page.is_homepage:
        catalog.append({"href": page.url, "label": title, "topic": True})
        catalog.extend({"href": page.url + "#" + entry["id"], "label": entry["label"],
                        "note": title} for entry in sections)
    danger = doc.select_one(".danger[id]")
    review = doc.select_one(".reviewed-stamp")
    start = START.get(page.url) or next((e["id"] for e in sections
                if e["id"] in {"rapid-approach", "the-prescriptive-flow-what-i-want-done-in-order",
                               "what-to-do-in-order", "the-bedside-flow", "start-here"}), None)
    decisions = DECISIONS.get(page.url, {})
    return dict(content=str(doc), decisions=decisions, title=TITLES.get(page.url, title),
                reviewed=text(review) if review else "", start=start,
                disposition=next((e["id"] for e in sections if e["id"].startswith("disposition")), None),
                alert=danger["id"] if danger else None, sections=sections, dose_sections=doses,
                shortcuts=[TOOLS[k] for k in DIRECT.get(page.url, [])])


def topic_label(title):
    """Discard hierarchy markers when displaying the flat All topics index."""
    return re.sub(r"^[\s‐‑‒–—−-]+", "", html.unescape(title))


def on_page_context(context, page, config, nav):
    topics = []
    groups = []
    # Study pages are searchable but separate from clinical topic counts.
    if page.url.startswith("the-long-answer/"):
        doc = BeautifulSoup(page.content, "html.parser")
        destinations[page.url] = {node["id"] for node in doc.select("[id]")}
        catalog.append({"href": page.url, "label": page.title,
                        "note": "The Long Answer · Study", "aliases": page.meta.get("aliases", [])})
        for section in page.meta.get("study_sections", []):
            entry = {"href": page.url + "#" + section["id"], "label": section["label"],
                     "note": page.title + " · The Long Answer"}
            if section.get("aliases"):
                entry["aliases"] = section["aliases"]
            catalog.append(entry)
        return context
    if page.is_homepage:
        topics = [dict(label=topic_label(p.title), href=p.url) for p in nav.pages
                  if not p.is_homepage and not p.url.startswith("the-long-answer/")]
        # Sort en/em dashes like hyphens, but keep the spelling of the displayed label.
        topics.sort(key=lambda item: re.sub(r"[‐‑‒–—−]", "-", item["label"].casefold()))
        by_url = {p["href"]: p for p in topics}
        paths = [url for urls in GROUPS.values() for url in urls]
        if sorted(paths) != sorted(by_url):
            raise PluginError(f"Group every topic once. Check duplicates and {set(paths) ^ set(by_url)}")
        for label, paths in GROUPS.items():
            rows = [by_url[path] for path in paths]
            if paths[0] == "movement-disorder/":
                rows.extend(item for item in LINKS["lookups"] if item.get("note") == label)
            groups.append(dict(label=label, rows=rows))
    context.update(guide=prepare_article(page), links=LINKS, tools=TOOLS, icons=ICONS,
                   topics=topics, groups=groups)
    return context


def on_post_build(config):
    # Fail CI if a renamed heading would send a shortcut to a different place.
    for url, decisions in DECISIONS.items():
        for label, key in decisions.items():
            if key not in destinations.get(url, set()):
                raise PluginError(f"Invalid decision link {label} on {url}#{key}")
    for row in catalog:
        key, _, fragment = row["href"].partition("#")
        if key not in destinations or (fragment and unquote(fragment) not in destinations[key]):
            raise PluginError(f"Invalid Scutbook destination: {row['href']}")
    dest = Path(config.site_dir) / "search" / "shortcuts.json"
    dest.parent.mkdir(exist_ok=True)
    dest.write_text(json.dumps(catalog, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
