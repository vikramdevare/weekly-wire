#!/usr/bin/env python3
"""
Append a new dispatch to digests.json.

Usage (interactive):
    python3 add_digest.py

Usage (scripted, e.g. from Claude):
    python3 add_digest.py --title "..." --summary "..." \
        --body "Paragraph one." "Paragraph two." \
        --tags "Markets" "Sports" --date 2026-07-28
"""
import json
import argparse
from pathlib import Path
from datetime import datetime, timezone, timedelta

DATA_FILE = Path(__file__).parent / "digests.json"


def load():
    if DATA_FILE.exists():
        return json.loads(DATA_FILE.read_text())
    return []


def save(digests):
    DATA_FILE.write_text(json.dumps(digests, indent=2, ensure_ascii=False) + "\n")


def next_edition(digests):
    if not digests:
        return 1
    return max(d.get("edition", 0) for d in digests) + 1


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--title")
    parser.add_argument("--summary")
    parser.add_argument("--body", nargs="+")
    parser.add_argument("--tags", nargs="*", default=[])
    parser.add_argument("--date", help="YYYY-MM-DD, defaults to today")
    args = parser.parse_args()

    digests = load()

    title = args.title or input("Title: ").strip()
    summary = args.summary or input("One-line summary: ").strip()
    if args.body:
        body = args.body
    else:
        print("Body paragraphs (one per line, blank line to finish):")
        body = []
        while True:
            line = input()
            if not line.strip():
                break
            body.append(line.strip())

    tags = args.tags
    if not tags:
        raw = input("Tags (comma-separated, optional): ").strip()
        tags = [t.strip() for t in raw.split(",") if t.strip()] if raw else []

    date = args.date or datetime.now().strftime("%Y-%m-%d")
    ist = timezone(timedelta(hours=5, minutes=30))
    filed_at = datetime.now(ist).strftime("%H:%M IST")

    entry = {
        "edition": next_edition(digests),
        "date": date,
        "filedAt": filed_at,
        "title": title,
        "tags": tags,
        "summary": summary,
        "body": body,
    }

    digests.append(entry)
    save(digests)
    print(f"\nAdded edition {entry['edition']}: \"{title}\"")
    print(f"Total editions on file: {len(digests)}")


if __name__ == "__main__":
    main()
