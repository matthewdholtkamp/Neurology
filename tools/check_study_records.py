"""Compare study TSVs with local Europe PMC core records. Does not adjudicate notices."""
import argparse
import json
from pathlib import Path
import re
from urllib.parse import urlsplit


def inspect(records, files):
    errors, seen, other, notices = [], set(), set(), set()
    for path in files:
        for n, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
            where = f"{path.name}:{n}"
            urls = line.split("\t")[4:]
            pmids = {urlsplit(url).path.strip("/") for url in urls
                     if urlsplit(url).hostname == "pubmed.ncbi.nlm.nih.gov"}
            if not pmids:
                other.add(where)
                print(f"{where} check manually (no PubMed URL)")
            for pmid in sorted(pmids):
                record = records.get(pmid)
                if not record or str(record.get("pmid")) != pmid:
                    errors.append(f"{where} missing or mismatched PMID {pmid}")
                    continue
                seen.add(pmid)
                types = record.get("pubTypeList", {}).get("pubType", [])
                if not types:
                    errors.append(f"{where} no publication types for {pmid}. Check export depth.")
                for kind in types:
                    if re.search("retract|withdraw|expression of concern", kind, re.I):
                        errors.append(f"{where} {pmid} {kind}")
                for rel in record.get("commentCorrectionList", {}).get("commentCorrection", []):
                    kind = rel.get("type", "")
                    if re.search("retract|withdraw|concern", kind, re.I):
                        errors.append(f"{where} {pmid} {kind} {rel.get('id', '')}")
                    elif re.search("errat|correct|republish|update", kind, re.I):
                        notices.add((pmid, kind, rel.get("id") or rel.get("reference", "")))
    for pmid, kind, linked in sorted(notices):
        print(f"Review notice relationship: {pmid} {kind} {linked}")
    for error in errors:
        print(error)
    print(f"{len(seen)} unique PMIDs, {len(other)} rows for manual lookup, "
          f"{len(notices)} notice relationships, {len(errors)} flags.")
    return int(bool(errors))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("records", type=Path)
    parser.add_argument("sources", type=Path, nargs="+")
    args = parser.parse_args()
    records = json.loads(args.records.read_text(encoding="utf-8"))
    if "resultList" in records:
        records = {str(r["pmid"]): r for r in records["resultList"]["result"] if r.get("pmid")}
    return inspect(records, args.sources)


if __name__ == "__main__":
    raise SystemExit(main())
