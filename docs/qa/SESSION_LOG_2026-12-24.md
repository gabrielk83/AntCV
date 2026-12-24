# Session log 2026-12-24 (cloud routine)

Base `4598abe`. Branch `claude/charming-shannon-1gi84n`. PR #411 (row 169) merged by the owner; the publications change (row 170) is in a second PR.

## CLOSED this run

| Item | Version | Verified |
|---|---|---|
| CHATBOT-APPLY-SCOPE-001 (row 169): AI edits land in the selected section and document, never in a layout field | `1.51.6947-chatbot-scope`, merged in #411 | Chromium diag, 4 checks red on `4598abe`, green after; unit 10/10 |
| EXPORT-PUB-CITATION-001 (row 170), owner decision: publications show title + year in preview and export | `1.51.6967-pub-title-year` + docx-worker `1.14.179`, on the branch | unit 8/8 against real `/generate` output; `diag-pub-preview` red before, green after |
| CLOUD-DIAG-CDN-001: boot-smoke and the diags run in cloud | tooling | boot-smoke `glDemo=function, errors=0` |
| Row 152: `doc-chatbot`, `preview-chatbot`, `application-qa`, `cw-canon`, `pub-preview` | diags only | all exit 0; 33 of 74 left |

Suites: pwa 0 fail (2245 tests + `prv004`, run file by file; the runner count varies, row 171), workers 581/0, scripts 56/0, python belts pass.

## OPEN (carry forward)

| Item | Next step | Why not done |
|---|---|---|
| Row 169 | post-deploy live-verify owed to a desktop run (version, `?v` of 405 + 440) | live host blocked in cloud |
| Version `1.51.6967` | next free per `shift.mjs next-version`, no claim; re-check at merge | `claim` pushes to `main` |
| Row 170, docx-worker `1.14.179` | deploy after the merge: `gh workflow run deploy.yml -f target=docx-worker -f mode=deploy -f confirm=docx-worker`; also ships row 159 | production deploy, owner call |
| Row 152 | next: `richblock-section-controls`, `outcomes-results`, `photo-bridge`, `owner-evening-0612` | one PWA fix per run |
| Rows 53, 54, 93 | unchanged | need a real targeted generation or a signed-in device |

Not run: live site checks (host blocked in cloud), worker deploys, E2-E4 (the desktop nightly ran them today).
