#!/usr/bin/env python3
"""Seed for the discovery relay (src/discovery-relay.js): hostnames the site already reads (all https URLs in src/*.js)
plus sources already reviewed in issues #17 and #18. Run: python3 tools/discovery_seed.py [issue_body_files...]"""
import re, sys, glob, json
skip = {"orbstudio.org", "github.com", "api.github.com", "schema.org", "www.w3.org", "w3.org", "x.com", "twitter.com", "t.me",
        "api.deepseek.com", "generativelanguage.googleapis.com", "api.x.ai", "api.anthropic.com", "vertexaisearch.cloud.google.com", "claude.ai", "news.google.com"}
hosts = set()
def add(text):
    for h in re.findall(r"https?://([a-z0-9.-]+\.[a-z]{2,})", text, re.I):
        h = h.lower().removeprefix("www.")
        if h not in skip and not h.endswith("orbstudio.org") and not h.endswith("workers.dev"): hosts.add(h)
for f in glob.glob("src/*.js"):
    if f.endswith("discovery-seed.js"): continue
    add(open(f, encoding="utf-8").read())
for f in sys.argv[1:]: add(open(f, encoding="utf-8").read())
open("src/discovery-seed.js", "w").write("// Сгенерировано tools/discovery_seed.py: домены, которые сайт уже читает, и источники, разобранные в задачах #17 и #18.\nexport const SEED_HOSTS = " + json.dumps(sorted(hosts)) + ";\n")
print(len(hosts), "hosts")
