"""Build curriculum.js from content/*.json. Run: python3 content/build.py"""
import json, os
here = os.path.dirname(os.path.abspath(__file__))
c = json.load(open(os.path.join(here, "curriculum.json")))
extra = os.path.join(here, "stage23.json")
items = c["items"]
if os.path.exists(extra):
    later = json.load(open(extra))["items"]
    items = [i for i in items if i["stage"] == 1] + later
ids = [i["id"] for i in items]
assert len(ids) == len(set(ids)), "duplicate ids"
for i in items:
    if i["kind"] == "mcq":
        assert sum(o["correct"] for o in i["options"]) == 1, i["id"]
out = {"stages": c["stages"], "rubrics": c["rubrics"], "items": items}
text = json.dumps(out, ensure_ascii=False, indent=0)
assert "—" not in text and "–" not in text, "dash found"
open(os.path.join(here, "..", "curriculum.js"), "w").write("window.CURRICULUM = " + text + ";\n")
from collections import Counter
print("items:", Counter(i["stage"] for i in items))
