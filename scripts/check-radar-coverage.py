#!/usr/bin/env python3
"""Check that an AI Film Hits routine batch accounts for every lane."""
import argparse
import json
import sys
from pathlib import Path
from urllib.parse import urlparse

LANES = (
    "instagram", "x", "reddit", "youtube", "douyin", "douyin_series",
    "tiktok", "bilibili", "xhs", "tutorials", "filmmakers",
)
STATUSES = {"complete", "limited", "blocked", "no-qualified", "not-scanned"}


def inspect(batch):
    issues = []
    report = []
    sections, additions = batch.get("sections"), batch.get("additions")
    if not isinstance(sections, dict) or not isinstance(additions, dict):
        return ["sections and additions must both be objects"], report, False
    for lane in sorted((set(sections) | set(additions)) - set(LANES)):
        issues.append(f"{lane}: outside the regular update (use its own batch)")
    counts = {}
    for lane in LANES:
        row = sections.get(lane)
        cards = additions.get(lane, [])
        if not isinstance(cards, list):
            issues.append(f"{lane}: additions must be a list")
            cards = []
        counts[lane] = len(cards)
        if not isinstance(row, dict):
            issues.append(f"{lane}: missing coverage row")
            continue
        state = row.get("coverage")
        if state not in STATUSES:
            issues.append(f"{lane}: missing or invalid coverage status")
        if type(row.get("added")) is not int or row["added"] != len(cards):
            issues.append(f"{lane}: added count must match actual additions")
        if state in {"not-scanned", "no-qualified"} and cards:
            issues.append(f"{lane}: {state} cannot have new cards")
        routes = row.get("routes", [])
        if not isinstance(routes, list):
            routes = []
            issues.append(f"{lane}: routes must be a list")
        verified_routes = set()
        for route in routes:
            if not isinstance(route, dict):
                issues.append(f"{lane}: route must be an object")
                continue
            url, result = route.get("url"), route.get("result")
            parsed = urlparse(url) if isinstance(url, str) else None
            if (not parsed or parsed.scheme not in ("https", "http") or not parsed.netloc
                    or not isinstance(result, str) or not result.strip()):
                issues.append(f"{lane}: route needs a public URL and observed result")
                continue
            verified_routes.add((parsed.netloc.lower(), parsed.path.rstrip("/"), parsed.query))
        if not verified_routes and state != "not-scanned":
            issues.append(f"{lane}: no evidence of an attempted route")
        if state in {"limited", "blocked", "not-scanned", "no-qualified"}:
            if not str(row.get("gapReason") or "").strip():
                issues.append(f"{lane}: explain the gap")
        if state == "no-qualified" and len(verified_routes) < 2:
            issues.append(f"{lane}: no-qualified needs primary and fallback route evidence")
        report.append((lane, state, len(cards)))
    short = [lane for lane in LANES if lane not in {"douyin", "douyin_series"}
             and counts.get(lane, 0) < 5]
    if counts["douyin"] + counts["douyin_series"] < 5:
        short.append("douyin combined")
    # The total cannot hide an unfilled Douyin sub-lane.
    for lane in ("douyin", "douyin_series"):
        if not counts[lane]:
            short.append(lane)
    finished = not issues and not short and all(r[1] == "complete" for r in report)
    if batch.get("status") == "complete" and not finished:
        issues.append("cannot mark this batch complete: lane gaps or incomplete coverage remain")
    return issues, report, finished


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("batch", type=Path)
    parser.add_argument("--allow-partial", action="store_true",
                        help="accept a valid partial batch without calling it complete")
    args = parser.parse_args()
    try:
        batch = json.loads(args.batch.read_text(encoding="utf-8"))
        if not isinstance(batch, dict):
            raise ValueError("batch must be an object")
    except (OSError, ValueError) as exc:
        print(exc, file=sys.stderr)
        return 1
    issues, report, finished = inspect(batch)
    for lane, state, count in report:
        print(f"{lane:15} {str(state):12} {count} added")
    for issue in issues:
        print(issue, file=sys.stderr)
    if issues:
        return 1
    print("COMPLETE" if finished else "PARTIAL: publish verified additions only")
    return 0 if finished or args.allow_partial else 2


if __name__ == "__main__":
    raise SystemExit(main())
