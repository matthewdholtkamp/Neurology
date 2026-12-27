#!/usr/bin/env python3
"""Read-only structural review of one or more rendered Long Answer chapters."""
import argparse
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


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("html", nargs="+", type=Path)
    failures = 0
    for filename in parser.parse_args().html:
        try:
            doc = BeautifulSoup(filename.read_text(encoding="utf-8"), "html.parser")
            errors, info = inspect_chapter(doc)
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
