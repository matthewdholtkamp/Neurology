# Neuro Scutbook

A bedside neurology consult reference + evidence briefs for MDs, NPs, PAs, and medics, with a
military-medicine layer (deployability, profiles, EPTS/LOD, retention, MEB/IDES). Built with
[MkDocs Material](https://squidfunk.github.io/mkdocs-material/) and hosted on GitHub Pages.

> **Educational clinical decision-support — not a substitute for professional judgment or
> individual medical advice.** Verify everything against current guidelines and the governing
> regulation.

## Run it locally

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
mkdocs serve        # live preview at http://127.0.0.1:8000
```

## Add a topic

See [docs/contributing.md](docs/contributing.md) and copy [includes/topic-template.md](includes/topic-template.md).

## Navigation and layout

Keep clinical copy and dose limits in the topic Markdown. A shortcut should link to
the section that contains its conditions, warnings and complete instructions.
The desktop and phone layouts share the same documents and URLs.

- `tools/navigation.json` supplies home routes, drug aliases and common lookups.
- `tools/scutbook.py` builds section menus, adds mobile column labels and rejects
  stale shortcut destinations. Use the heading ID after `#` in each link.
- `overrides/` supplies the page templates. CSS and search behavior live in
  `docs/stylesheets/scutbook.css` and `docs/javascripts/scutbook.js`.
- Search runs in the browser when opened. The curated index is paired with
  MkDocs full-text results. Serve over HTTP to load both JSON files.

## The Long Answer

Study chapters live in `docs/the-long-answer/`. Search includes their sections
and aliases. The clinical topic count and emergency shortcuts stay separate.
For cerebral autoregulation, `tools/study.py` renders the figures and expands
numbered citations from `tools/study/references.tsv`. Keep the reference rows in
order and append new ones. The interactive plots use `docs/javascripts/autoregulation.js`.

Chapter 2 uses `tools/study/pressure.tsv`, named blocks from
`tools/study/pressure-figures.html` and `docs/javascripts/pressure.js`.
The chapter templates share `overrides/study-chapter.html` and
`docs/javascripts/study-reader.js`. The study index separates entries with
a Markdown horizontal rule. Check both the chapter links and the index
when adding an entry. The build checks for missing figures and source notes.

## Deploy

Run `mkdocs build --strict` before publishing. After explicit authorization, a push
to `main` triggers `.github/workflows/deploy.yml`. It rebuilds the generated HTML in
the repository root and updates `gh-pages`. GitHub Pages serves `main` at the root.
Keep edits in source files and pull the automated publishing commit before the next release.

## Project layout

```
mkdocs.yml            # site config + nav
docs/                 # published content (Markdown)
  index.md            # landing + disclaimer
  headache/           # pilot topic
  military/           # deployability / MEB-IDES primer
  contributing.md
  stylesheets/        # responsive layout and callouts
includes/             # abbreviations (auto-appended) + copy-paste topic template
.github/workflows/    # auto-deploy
ROADMAP.md            # build plan + 2016→2026 currency triage
Headache/ SCUTBOOK/   # local source material (gitignored — not published)
```

## Roadmap

See [ROADMAP.md](ROADMAP.md) for the full build plan and the per-topic content-currency triage.
