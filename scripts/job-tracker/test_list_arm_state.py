# JT-LIST-ARM-STATE-001 - `gen-runner.py list` must say whether an eligible row
# was ARMED by the owner (queue[uk] true) or is only default-on (no queue entry,
# a real JD and no application).
# Run: python scripts/job-tracker/test_list_arm_state.py   (exit 0 = pass)
#
# Why this exists: in EMPLOYED MODE (owner 2026-12-07) only an armed row may be
# generated. On 2026-12-29 the list showed `ambu-plm-technical-works-9698`, a
# row with no queue entry, exactly like an armed one.
import contextlib
import importlib.util
import io
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location("gr", os.path.join(HERE, "gen-runner.py"))
gr = importlib.util.module_from_spec(spec)
sys.path.insert(0, HERE)
spec.loader.exec_module(gr)

fails = []
CHECKS = 0


def check(name, got, want):
    global CHECKS
    CHECKS += 1
    if got != want:
        fails.append("%s\n    got:  %r\n    want: %r" % (name, got, want))


def row(uk, rank):
    return [rank, "Acme", "Optics Engineer", "Copenhagen", "", "", "", "OPEN",
            "Identified (posting saved)", "Apply", "note", uk, "DDEBF7"]


def doc(queue):
    uks = ["armed", "fresh", "off"]
    return {"rows": [row(u, i + 1) for i, u in enumerate(uks)], "queue": queue,
            "artifacts": {}, "jd": {u: "x " * 400 for u in uks}, "gen": {}, "urls": {}}


def listed(d, only=()):
    saved, buf = gr.get_doc, io.StringIO()
    gr.get_doc = lambda: (1, d)
    try:
        with contextlib.redirect_stdout(buf):
            gr.cmd_list(type("A", (), {"row": list(only)})())
    finally:
        gr.get_doc = saved
    return buf.getvalue()


def line(out, uk):
    return next((x for x in out.splitlines() if x.startswith(uk + " ")), "")


Q = {"armed": True, "off": False}
check("selection unchanged: armed + default-on, not off",
      [r["uk"] for r in gr.eligible_rows(doc(Q))], ["armed", "fresh"])
check("arm state per row", [r.get("armed") for r in gr.eligible_rows(doc(Q))], [True, False])

out = listed(doc(Q))
check("armed row reads ARMED", " ARMED " in line(out, "armed"), True)
check("default-on row reads default-on", " default-on " in line(out, "fresh"), True)
check("default-on row never reads ARMED", "ARMED" in line(out, "fresh"), False)
check("count line", "1 ARMED, 1 default-on (no queue entry, not an owner instruction)" in out, True)

out = listed(doc({"armed": False, "off": False}))
check("nothing armed says 0 ARMED", "0 ARMED, 1 default-on" in out, True)

# --row bypasses the flag for selection; the printed state must still be the true one.
out = listed(doc(Q), only=["off"])
check("--row on an unarmed row reads flag-off", " flag-off " in line(out, "off"), True)
check("--row on an unarmed row never reads ARMED", "ARMED" in line(out, "off"), False)

out = listed(doc({"armed": False, "fresh": False, "off": False}))
check("no eligible rows message kept", out.startswith("no eligible rows"), True)

if fails:
    print("FAIL %d/%d" % (len(fails), CHECKS))
    for f in fails:
        print(" - " + f)
    sys.exit(1)
print("PASS %d/%d test_list_arm_state" % (CHECKS, CHECKS))
