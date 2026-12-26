"""DIAGRAMS-DEFAULT-001 (owner 2026-12-24): gen-runner puts the letter diagram (LETTER-DIAGRAM-001) and the
margin CV cycle (CV-CYCLE-001) into every generated application. Synthetic data only (persona Anita)."""
import importlib.util, io, json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
spec = importlib.util.spec_from_file_location("gr", os.path.join(HERE, "gen-runner.py"))
G = importlib.util.module_from_spec(spec)
spec.loader.exec_module(G)

fails = []
def check(name, cond):
    print(("PASS " if cond else "FAIL ") + name)
    if not cond: fails.append(name)

ARROWS = 2
CV = [{"id": "profile", "type": "rich_block", "loc": "main", "on": True, "items": [{"b": "", "t": "Warehouse coordinator with 6 years in seasonal logistics; cut picking errors 30% with a scanner routine."}]},
      {"id": "tools", "type": "rich_block", "loc": "sidebar", "on": True, "items": [{"b": "Tools", "t": "WMS, Excel, scanners"}]}]
def CL():
    return [{"id": "greeting", "type": "text", "content": "Dear team,"},
            {"id": "bring", "type": "rich_block", "on": True, "items": [{"b": "What I bring", "t": "proof:"}, {"b": "Accuracy", "t": "cut errors 30%", "mk": True}]},
            {"id": "contribute", "type": "rich_block", "on": True, "items": [{"b": "How I will contribute", "t": "first:"}, {"b": "", "t": "map the flow", "mk": True}, {"b": "", "t": "Goal line"}]}]

# --- the plan asks for both sections, --no-diagrams drops them
asks = {k for (k, _t, _a) in G.CV_SECTIONS + G.CL_SECTIONS}
check("plan: cl_diagram + cv_cycle asked", {"cl_diagram", "cv_cycle"} <= asks)
plan, _m = G.build_plan({"name": "Anita"}, {"language": "en"}, "quick")
check("plan: both sections in the gen-job plan", {"cl_diagram", "cv_cycle"} <= {s["id"] for s in plan})
G.DIAGRAMS_ON = False
plan2, _m = G.build_plan({"name": "Anita"}, {"language": "en"}, "quick")
check("--no-diagrams: neither section is generated", not ({"cl_diagram", "cv_cycle"} & {s["id"] for s in plan2}))
cv0, cl0 = G.add_diagrams(CV, CL(), {}, "en")
check("--no-diagrams: no rows added", cv0 == CV and not any(i.get("dg") for s in cl0 for i in (s.get("items") or [])))
G.DIAGRAMS_ON = True

# --- model answers parse into the app's row shape
good = {"cl_diagram": {"result": "Workflow: From dock to shelf\nWalk the floor (one week on shifts) → Pick (one error source) → Pilot (scanner routine) → Measure (errors per shift)"},
        "cv_cycle": {"result": "Hub: Accuracy | every pick counted once\nObserve | Walk the floor with the shift leads\nPlan | Slotting and routes agreed early\nPilot | Scanner routine on one aisle\nMeasure | Picking errors down 30%\nScale | Same routine across all shifts"}}
cv, cl = G.add_diagrams(CV, CL(), good, "en")
bring = next(s for s in cl if s["id"] == "bring")
row = bring["items"][-1]
check("letter: last row of WHAT I BRING", row.get("dg") == "flow" and row["b"] == "Workflow: From dock to shelf")
check("letter: four arrow-separated steps with details", row["t"].count("→") == 3 and "(one week on shifts)" in row["t"])
cyc = cv[-1]
check("cycle: cv_cycle is the last CV section, main column, auto", cyc["id"] == "cv_cycle" and cyc["loc"] == "main" and cyc["auto"] is True)
r = cyc["items"][0]
check("cycle: row lead + dg", r["dg"] == "cycle" and r["b"] == "Cycle: Accuracy")
check("cycle: five cards + hub line", r["t"].count("→") == 4 and r["t"].endswith("| every pick counted once"))
check("cycle: a number the CV holds (30%) survives", "30%" in r["t"])
cv2, cl2 = G.add_diagrams(cv, cl, good, "en")
check("idempotent: a second pass adds nothing", len(cv2) == len(cv) and sum(1 for s in cl2 for i in s.get("items", []) if i.get("dg")) == 1)

# --- invented numbers and junk fall back to templates without numbers
bad = {"cl_diagram": {"result": "Workflow: Cut costs\nAudit (in 14 days) → Cut (25 percent) → Report"},
       "cv_cycle": {"result": "Hub: Speed | 40% faster\nA | saved 1200 hours\nB | x y z w\nC | x y z w\nD | x y z w"}}
cv3, cl3 = G.add_diagrams(CV, CL(), bad, "en")
row3 = next(s for s in cl3 if s["id"] == "bring")["items"][-1]
check("invented number in the letter -> template", row3["b"] == "Workflow: First 90 days" and not any(c.isdigit() for c in row3["t"]))
r3 = cv3[-1]["items"][0]
check("invented number in the cycle -> delivery-cycle default", r3["b"] == "Cycle: Users" and not any(c.isdigit() for c in r3["t"]))
cv4, cl4 = G.add_diagrams(CV, CL(), {}, "da")
check("empty answers, Danish: Danish template + default", next(s for s in cl4 if s["id"] == "bring")["items"][-1]["b"].startswith("Arbejdsgang:")
      and cv4[-1]["items"][0]["b"] == "Cyklus: Brugerne" and cv4[-1]["title"].startswith("SÅDAN ARBEJDER JEG"))

# --- host fallback: no rich_block WHAT I BRING -> before the Goal line of HOW I WILL CONTRIBUTE
cl5 = [s for s in CL() if s["id"] != "bring"]
_cv5, cl5 = G.add_diagrams(CV, cl5, good, "en")
con = next(s for s in cl5 if s["id"] == "contribute")["items"]
check("contribute host: diagram before the Goal line", con[-2].get("dg") == "flow" and con[-1]["t"] == "Goal line")

# --- the JS parser reads what Python writes (same row = same diagram in the app and the docx-worker)
rows = json.dumps([row, r, row3, r3, next(s for s in cl4 if s["id"] == "bring")["items"][-1], cv4[-1]["items"][0]], ensure_ascii=False)
import subprocess
js = ("const D=require(%s);const rows=JSON.parse(process.argv[1]);"
      "console.log(JSON.stringify(rows.map(r=>{const m=D.parse(r);return m?[m.kind,m.steps.length]:null})))") % json.dumps(os.path.join(HERE, "..", "..", "pwa", "antcv-letter-diagram.js"))
out = subprocess.run(["node", "-e", js, rows], capture_output=True, text=True, encoding="utf-8")
got = json.loads(out.stdout.strip() or "null")
check("JS parser reads every Python row: " + str(got), got == [["flow", 4], ["cycle", 5], ["flow", 4], ["cycle", 5], ["flow", 4], ["cycle", 5]])

print()
print("DIAGRAMS-DEFAULT SELF-TEST: " + ("FAILED: " + ", ".join(fails) if fails else "all checks passed"))
sys.exit(1 if fails else 0)
