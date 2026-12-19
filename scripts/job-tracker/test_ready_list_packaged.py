# JT-READY-LIST-PACKAGED-001 - the "NOT QUEUED but ready" list must not offer
# rows the owner already drafted or sent by hand.
# Run: python scripts/job-tracker/test_ready_list_packaged.py   (exit 0 = pass)
#
# Why this exists: when the owner clears the clock flag on a hand-packaged row
# (queue False), unqueued_ready_rows reported it as "real JD, no application
# yet ... flip the clock to include one". On 2026-12-19 10 of 42 listed rows
# were Submitted / CV drafted with a package line (Thales, WD, Siemens x2,
# RED Global, WSA x2, Axis, Veo, Weibel). Arming one drafts a duplicate.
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

JD = "x " * 400
PKG = "\U0001F4E6 Package 1044 (2026-10-16): Downloads/1044_CV_v1.pdf"

fails = []
CHECKS = 0


def check(name, got, want):
    global CHECKS
    CHECKS += 1
    if got != want:
        fails.append("%s\n    got:  %r\n    want: %r" % (name, got, want))


def row(uk, rank, status="Identified (posting saved)", flag="note", band="DDEBF7"):
    return [rank, "Acme", "Optics Engineer", "Copenhagen", "", "", "", "OPEN",
            status, "Apply", flag, uk, band]


def doc(rows, queue=None, arts=None):
    return {"rows": rows, "queue": queue if queue is not None else {r[11]: False for r in rows},
            "artifacts": arts or {}, "jd": {r[11]: JD for r in rows}, "gen": {}, "urls": {}}


def uks(rs):
    return [r["uk"] for r in rs]


def out_of(fn, d):
    buf = io.StringIO()
    with contextlib.redirect_stdout(buf):
        fn(d)
    return buf.getvalue()


# 1. the live 12-19 shape: unarmed lead + Submitted/package + CV drafted/package
live = doc([row("lead", 236), row("wd", 186, "Submitted", PKG),
            row("red", 207, "CV drafted", PKG)])
check("ready list keeps the real lead only", uks(gr.unqueued_ready_rows(live)), ["lead"])
check("packaged list names the hand-packaged rows",
      uks(gr.unqueued_ready_rows(live, packaged=True)), ["wd", "red"])
check("packaged rows carry their status",
      [r["status"] for r in gr.unqueued_ready_rows(live, packaged=True)], ["Submitted", "CV drafted"])

# 2. each signal alone moves the row
check("status alone (Applied) -> packaged",
      uks(gr.unqueued_ready_rows(doc([row("a", 1, "Applied")]), packaged=True)), ["a"])
check("status alone (Applied) -> not ready",
      uks(gr.unqueued_ready_rows(doc([row("a", 1, "Applied")]))), [])
check("package line alone -> packaged",
      uks(gr.unqueued_ready_rows(doc([row("a", 1, flag=PKG)]), packaged=True)), ["a"])

# 3. the existing gates still hold for both lists
for packaged in (False, True):
    st = "Submitted" if packaged else "Identified (posting saved)"
    tag = "packaged" if packaged else "ready"
    check("%s: closed row excluded" % tag,
          gr.unqueued_ready_rows(doc([row("a", 1, st, band="D9D9D9")]), packaged=packaged), [])
    check("%s: default-on (no queue entry) excluded" % tag,
          gr.unqueued_ready_rows(doc([row("a", 1, st)], queue={}), packaged=packaged), [])
    check("%s: row with an application excluded" % tag,
          gr.unqueued_ready_rows(doc([row("a", 1, st)], arts={"a": {"application_id": 7}}),
                                 packaged=packaged), [])

# 4. owner_packaged_rows (shared helper) unchanged
check("owner_packaged_rows still names a default-on Submitted row",
      uks(gr.owner_packaged_rows(doc([row("a", 1, "Submitted")], queue={}))), ["a"])
check("owner_packaged_hit", gr.owner_packaged_hit(row("a", 1, "Submitted", PKG)), (True, True))
check("owner_packaged_hit fresh", gr.owner_packaged_hit(row("a", 1)), (False, False))

# 5. printed blocks
o = out_of(gr.print_unqueued_summary, live)
check("ready header counts real leads", "NOT QUEUED but ready (1)" in o, True)
check("packaged header printed", "NOT QUEUED, owner-packaged (2)" in o, True)
check("packaged row status shown", "(status Submitted)" in o, True)
ready_part = o.split("NOT QUEUED, owner-packaged")[0]
check("wd not in the ready block", "wd " in ready_part, False)
o = out_of(gr.print_unqueued_summary, doc([row("wd", 186, "Submitted", PKG)]))
check("packaged block prints even with no real leads", "NOT QUEUED, owner-packaged (1)" in o, True)
check("no ready header when no real leads", "NOT QUEUED but ready" in o, False)
check("silent when nothing", out_of(gr.print_unqueued_summary, doc([])), "")

if fails:
    print("FAIL %d/%d" % (len(fails), CHECKS))
    for f in fails:
        print(" - " + f)
    sys.exit(1)
print("PASS %d/%d test_ready_list_packaged" % (CHECKS, CHECKS))
