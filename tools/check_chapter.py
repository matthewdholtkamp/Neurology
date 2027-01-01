#!/usr/bin/env python3
"""Read-only structural review of one or more rendered Long Answer chapters."""
import argparse
import re
from copy import deepcopy
from collections import Counter
from pathlib import Path
from urllib.parse import unquote

from bs4 import BeautifulSoup


def inspect_chapter(doc):
    errors = []
    article = doc.find("article")
    if not article:
        return ["Expected a rendered chapter with an article element."], []
    ids = Counter(tag["id"] for tag in doc.select("[id]"))
    for key, count in ids.items():
        if count != 1:
            errors.append(f"Repeated id #{key}")
    for link in doc.select('a[href^="#"]'):
        if unquote(link["href"][1:]) not in ids:
            errors.append(f"Unknown anchor {link['href']}")

    series = doc.select_one(".series")
    number = series.get_text(" ", strip=True).split()[-1] if series else ""
    if number.isdigit() and int(number) >= 11 and re.search(
            rf"\b(?:Bed|Room) {int(number)}\b", article.get_text(" ")):
        errors.append("Introduce the patient by their situation instead of the chapter number.")
    for graph in article.select(".plot svg,svg[id$='-chart']"):
        if not (graph.get("viewBox") or graph.get("viewbox")) or not graph.select_one("path,rect,line,polyline,circle"):
            errors.append("Provide the populated starting graph for print and offline reading.")

    sections = [s.get("id") for s in article.find_all("section", recursive=False)]
    for required in ("call", "callback", "rounds", "glossary", "sources"):
        if required not in sections:
            errors.append(f"Missing section #{required}")
    if not sections or sections[0] != "call" or sections[-1] != "sources":
        errors.append("Check the opening call and closing sources.")
    if [a.get("href", "")[1:] for a in doc.select(".toc a")] != sections:
        errors.append("Desktop contents differ from chapter section order.")
    if [o.get("value") for o in doc.select("#jump option")] != sections:
        errors.append("Phone contents differ from chapter section order.")
    if not doc.select_one('#callback a[href="#call"]'):
        errors.append("Callback needs a link back to the original call.")

    # Each case link should lead forward without skipping the next case link.
    order = {id(tag): n for n, tag in enumerate(article.find_all(True))}
    links = article.select("a.continueCase")
    route = ["call"]
    if not article.select_one("#call a.continueCase"):
        errors.append("Missing patient route from the opening call.")
    for n, link in enumerate(links):
        href = link.get("href", "")
        dest = article.find(id=href[1:]) if href.startswith("#") else None
        if dest is None:
            errors.append(f"Missing patient destination {href!r}")
            continue
        route.append(dest["id"])
        if order[id(dest)] <= order[id(link)]:
            errors.append(f"Patient route goes backward at {href}")
        if n + 1 < len(links) and order[id(dest)] > order[id(links[n+1])]:
            errors.append(f"Patient route skips the next case step at {href}")
    if route[-1] != "callback":
        errors.append("Patient route should end at #callback.")

    # Check only the shape of the optional comparison. Scientific review stays manual.
    experiments = article.select("details.evidence")
    if not experiments:
        errors.append("Missing the optional original experiment comparison.")
    for block in experiments:
        if not block.find("summary") or len(block.select(".paired > div")) != 2:
            errors.append("Give the experiment a question and two labeled observations.")
        if not block.select_one(".cite") or not block.select_one('a[href^="https://"]'):
            errors.append("Link the experiment to its source and numbered note.")
        if block.select_one("a.continueCase") or block.find_parent(id="call"):
            errors.append("Keep the patient route and immediate answer outside the experiment.")

    notes = {ref.get("id") for ref in article.select("#sources .ref")}
    cited = {"r" + cite.get("data-ref", "") for cite in article.select(".cite")}
    if not notes or cited != notes:
        errors.append(f"Check source notes and citations {sorted(map(str, cited ^ notes))}")
    for ref in article.select("#sources .ref"):
        if not ref.select_one('h4 a[href^="https://"]'):
            errors.append(f"Missing source link in {ref.get('id')}")
    for n, fig in enumerate(article.find_all("figure"), 1):
        cap = fig.find("figcaption")
        if not cap or not cap.get_text(strip=True):
            errors.append(f"Figure {n} needs a caption.")
        if not fig.select_one(".cite, figcaption a[href]"):
            errors.append(f"Check source or model attribution on figure {n}.")
        if not has_visual(fig):
            errors.append(f"Figure {n} needs a drawing or data display. Use a comparison for prose.")
    for panel in article.select("aside.comparison"):
        if not panel.select_one(".panelSource .cite,.panelSource a[href]"):
            errors.append("A comparison needs its own source or model attribution.")
    for node in article.select("img, svg[role=img]"):
        desc = "alt" if node.name == "img" else "aria-label"
        if not node.get(desc, "").strip() and not node.get("aria-labelledby"):
            errors.append(f"Check accessible description for {node.name} {node.get('id', '')}.")
    for control in article.select('input[type="range"]'):
        if not (control.get("aria-label") or control.get("aria-labelledby")
                or control.find_parent("label") or (control.get("id") and
                article.find("label", attrs={"for": control["id"]}))):
            errors.append(f"Missing slider label for {control.get('id')}")
    info = [f"{len(sections)} sections, {len(article.find_all('figure'))} figures, {len(notes)} notes",
            "Patient route  " + " → ".join(route)]
    return errors, info


LIMITS = {"words": 4000, "figures": 8, "sources": 15, "investigations": 4}


def teaching_words(node):
    return sum(bool(re.search(r"\w", token)) for token in node.get_text(" ", strip=True).split())


def has_visual(fig):
    """An actual illustration or plotted comparison. Switches and prose alone do not count."""
    if fig.select_one("img[alt],canvas[aria-label],svg[role=img] path,svg[role=img] rect,"
                      "svg[role=img] circle,svg[role=img] polyline,svg[role=img] ellipse,"
                      ".plot svg[role=img],.measure i,.amount i,.budget-bar,.trialbar,"
                      ".lumens .cross,.pipe .water,.catbar"):
        return True
    # Named drawing surfaces populated by the interactive chapter scripts.
    return bool(fig.select_one("#levelpic,#arteriole,#pressure-plot,#pulse-plot"))


def depth(doc):
    """Count teaching material once, including collapsed explanations and captions."""
    article = deepcopy(doc.article)
    cited = {"r" + item.get("data-ref", "") for item in article.select(".cite")}
    links = {a["href"].rstrip("/") for a in article.select("#sources .ref h4 a[href]")
             if a.find_parent(class_="ref").get("id") in cited}
    figures = [fig for fig in article.select("figure") if has_visual(fig) and fig.select_one("figcaption")
               and fig.select_one(".cite, figcaption a[href]")]
    investigations = []
    for block in article.select("details"):
        if block.find_parent("details") or block.find_parent(id=["rounds", "sources", "glossary"]):
            continue
        summary = block.find("summary")
        if summary and block.select_one(".cite, a[href^='https://']"):
            body = teaching_words(block) - teaching_words(summary)
            if body >= 60:
                investigations.append(summary.get_text(" ", strip=True))
    for item in article.select("#sources,.sourcefoot,.end,.topic,.figtop,.headerlink,"
                               ".continueCase,script,style,.cite,.act,button,svg,noscript"):
        item.decompose()
    return dict(words=teaching_words(article), figures=len(figures),
                comparisons=len(article.select("aside.comparison")), sources=len(links), investigations=len(set(investigations)))


def gaps(counts):
    return [f"{k} {counts[k]} below {n}" for k, n in LIMITS.items() if counts[k] < n]


def on_post_build(config):
    """Enforce the same review checks on every rendered chapter."""
    from mkdocs.exceptions import PluginError
    issues = []
    for path in sorted((Path(config.site_dir) / "the-long-answer").glob("*/index.html")):
        slug = path.parent.name
        doc = BeautifulSoup(path.read_text(encoding="utf-8"), "html.parser")
        errors, _ = inspect_chapter(doc)
        if doc.article:
            errors.extend(gaps(depth(doc)))
        if errors:
            issues.append(slug + " — " + ", ".join(errors))
    if issues:
        raise PluginError("Review chapter depth and structure before release.\n" + "\n".join(issues))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("html", nargs="+", type=Path)
    parser.add_argument("--depth", action="store_true", help="Enforce the editorial minimums")
    args = parser.parse_args()
    failures = 0
    for filename in args.html:
        try:
            doc = BeautifulSoup(filename.read_text(encoding="utf-8"), "html.parser")
            errors, info = inspect_chapter(doc)
            if doc.article:
                counts = depth(doc)
                info.append("Teaching material  " + ", ".join(f"{k} {v}" for k, v in counts.items()))
                if args.depth:
                    errors.extend(gaps(counts))
        except (OSError, UnicodeError) as exc:
            errors, info = [str(exc)], []
        print(filename)
        for line in info:
            print("  " + line)
        for error in errors:
            print("  CHECK  " + error)
        failures += len(errors)
    print(f"{failures} structural findings. Medical evidence and teaching quality require separate review.")
    return int(bool(failures))


if __name__ == "__main__":
    raise SystemExit(main())
