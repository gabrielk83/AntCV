/* AntCV version-override sidecar (v1.40.198)
 * ============================================================
 *
 * Purpose
 * -------
 * app.js is built externally and bakes its own version constant
 * into the minified bundle. On load it logs:
 *
 *   [AntCV] 1.40.172
 *
 * and sets `window.ANTCV_VERSION = '1.40.172'` (overwriting the
 * value our boot script set earlier). Any UI element that reads
 * the version then renders 1.40.172 even though the sidecars and
 * index.html are at a newer release.
 *
 * Gabriel reported on 2026-05-19: "version stayed 1.40.172 please
 * fix."
 *
 * Strategy
 * --------
 * Three layers:
 *
 *   (a) Override `window.ANTCV_VERSION` to the current release.
 *       We Object.defineProperty it as non-writable so app.js's
 *       later assignment is silently rejected. Doing this BEFORE
 *       app.js loads is impossible without changing app.js — we
 *       can only do it just after. So we set up a polling timer
 *       that re-asserts the value until the next paint cycle
 *       after we see it stabilize.
 *
 *   (b) Wrap `console.log` so that `[AntCV] 1.40.172` becomes
 *       `[AntCV] 1.40.198`. We only rewrite the exact pattern
 *       `[AntCV] X.Y.Z` to avoid touching anything else.
 *
 *   (c) DOM text-replacer that walks the page (plus a
 *       MutationObserver) and rewrites any text node whose
 *       content matches the OLD version exactly. We use a
 *       conservative pattern that only matches stale version
 *       tokens, not arbitrary "1.40.x" numbers in user content.
 *
 * Configuration
 * -------------
 * The display version is held in TARGET_VERSION below. Bumped
 * with every release. The list of "stale" patterns to rewrite
 * (STALE_PATTERNS) is open-ended — add new patterns as we
 * discover them in the wild.
 *
 * Idempotency
 * -----------
 * - Each rewritten text node gets its parent tagged with
 *   `data-antcv-version-rewritten="1"` so we don't loop.
 * - The console.log wrap detects an already-rewritten string and
 *   passes it through unchanged.
 */
(function () {
  'use strict';

  if (window.__antcvVersionOverrideInstalled) return;
  window.__antcvVersionOverrideInstalled = '1.40.288';

  const TARGET_VERSION = '1.51.7568-workbench';

  // The set of stale version tokens we'll rewrite in DOM text and
  // console output. Add older versions here as needed.
  const STALE_VERSIONS = [
    '1.51.7528-partial-overlap',
    '1.51.7508-full-cv-two-pages',
    '1.51.7468-preview-results',
    '1.51.7448-swallow-back-to-back',
    '1.51.7428-gen-screen',
    '1.51.7409-list-by-settings',
    '1.51.7408-gen-cards',
    '1.51.7389-diagram-editor',
    '1.51.7388-diagram-switch',
    '1.51.7368-margin-main',
    '1.51.7328-edge-bar',
    '1.51.7308-panel-churn',
    '1.51.7268-danish-ad',
    '1.51.7228-demand-seed-refresh',
    '1.51.7188-sonnet-56',
    '1.51.7148-photo-center',
    '1.51.7128-claude-56',
    '1.51.7068-page2-jump',
    '1.51.7009-section-list',
    '1.51.6988-diagrams-default',
    '1.51.6967-pub-title-year',
    '1.51.6947-chatbot-scope',
    '1.51.6847-profile-opener',
    '1.51.6807-cl-roller',
    '1.51.6767-hwic-mk-pingpong',
    '1.51.6747-cph-bridge-live',
    '1.51.6706-letter-diagram',
    '1.51.6685-mistral-large4',
    '1.51.6705-letter-diagram',
    '1.51.6645-idle-churn',
    '1.51.6625-semrule-union',
    '1.51.6605-jd-remove',
    '1.51.6585-askai-insight',
    '1.51.6571-role-line-one',
    '1.51.6565-tab-rationale',
    '1.51.6545-tab-row',
    '1.51.6525-analysis-once',
    '1.51.6505-stale-notice-pos',
    '1.51.6485-analysis-row',
    '1.51.6465-stale-notice',
    '1.51.6445-open-stale-tab',
    '1.51.6425-boot-stale-local',
    '1.51.6405-cc-company',
    '1.51.6386-role-wrap',
    '1.51.6385-role-line',
    '1.51.6365-trackman-title',
    '1.51.6345-elma-preview',
    '1.51.6325-bind-cap',
    '1.51.6305-links',
    '1.51.6265-academy-balance',
    '1.51.6225-upsert-dedupe',
    '1.51.6205-academy-pages',
    '1.51.6165-autosync-stale-rev',
    '1.51.6145-academy-empty',
    '1.51.6125-tab-doc-lease',
    '1.51.6105-academy-format',
    '1.51.6085-lang-cache-app-scope-d',
    '1.51.6065-lang-cache-app-scope-c',
    '1.51.6045-lang-cache-app-scope-b',
    '1.51.6025-no-orphan-roles',
    '1.51.6005-lang-cache-app-scope',
    '1.51.5965-proof-points-lang-c',
    '1.51.5905-proof-points-lang-b',
    '1.51.5945-qa-emdash-loop',
    '1.51.5905-proof-points-lang-b',
    '1.51.5885-proof-points-lang',
    '1.51.5865-margin-layout',
    '1.51.5845-no-orphan-cl',
    '1.51.5825-translate-persist-b',
    '1.51.5805-proof-points-bt',
    '1.51.5765-proof-points-edit-rule',
    '1.51.5745-translate-persist',
    '1.51.5725-proof-points-house',
    '1.51.5705-exp-role-key',
    '1.51.5645-fit-source-key',
    '1.51.5625-spec-owner-ceiling',
    '1.51.5605-spec-one-line',
    '1.51.5585-palette-heal-regions',
    '1.51.5545-comms-lang',
    '1.51.5525-th-override-stale',
    '1.51.5505-no-orphan-cells',
    '1.51.5485-cc-header-lang-pin',
    '1.51.5465-comms-line-002',
    '1.51.5445-sections-storm',
    '1.51.5425-gdpr-rights',
    '1.51.5364-outcome-shape',
    '1.51.5363-submitted-version',
    '1.51.5362-status-history',
    '1.51.5342-outcome-record',
    '1.51.5322-ec-no-derive',
    '1.51.5302-slogan-case',
    '1.51.5282-row-write-guard',
    '1.51.5242-app-integrity',
    '1.51.5202-tracker-merge-3way',
    '1.51.5139-demand-seed-refresh',
    '1.51.5114-proof-points',
    '1.51.5094-brand-ink-fit',
    '1.51.5074-settings-route-fallback',
    '1.51.5073-unsol-company',
    '1.51.5053-cc-tooltips-plain',
    '1.51.5033-cc-headers-plain',
    '1.51.5013-grab-zone-scroll-target',
    '1.51.4993-medsec-cluster',
    '1.51.4913-demand-seed-refresh',
    '1.51.4833-cache-bust-set',
    '1.51.4832-edu-detail',
    '1.51.4813-linear-detail-groups',
    '1.51.4812-import-rewrap-siblings',
    '1.51.4792-demand-seed-refresh',
    '1.51.4791-profile-prefix',
    '1.51.4790-profile-slogan',
    '1.51.4786-impact-types',
    '1.51.4769-page-rev',
    '1.51.4768-page-budget',
    '1.51.4767-export-condense',
    '1.51.4766-references-mode',
    '1.51.4746-value-for-role',
    '1.51.4727-close-space',
    '1.51.4726-linear-merge',
    '1.51.4707-linear-resync',
    '1.51.4706-linear-callout',
    '1.51.4686-linear-tables',
    '1.51.4666-opus55-adopt',
    '1.51.4646-linear-length',
    '1.51.4629-linear-repaginate',
    '1.51.4628-linear-pagemodel',
    '1.51.4627-linear-preview',
    '1.51.4626-spec-photo-clear',
    '1.51.4607-exec-linear-export',
    '1.51.4606-exec-linear-dash',
    '1.51.4586-veo-role-leak',
    '1.51.4566-role-location',
    '1.51.4526-slogan-paper-contrast',
    '1.51.4506-qa-page-foundation-fold',
    '1.51.4486-anthropic-rates',
    '1.51.4466-joblist-progress-filter',
    '1.51.4446-content-lang-stamp',
    '1.51.4406-import-photo',
    '1.51.4386-demand-seed-refresh',
    '1.51.4346-cost-rates',
    '1.51.4326-claude-rate',
    '1.51.4306-demand-seed-refresh',
    '1.51.4286-years-guard',
    '1.51.4266-cl-greeting',
    '1.51.4246-template-floor',
    '1.51.4226-globalise-v3',
    '1.51.4206-profile-dedup',
    '1.51.4186-targeted-profile',
    '1.51.4167-evidence-qa',
    '1.51.4146-appload-fixes',
    '1.51.4126-demand-seed-refresh',
    '1.51.4086-demand-seed-refresh',
    '1.51.4046-company-retry',
    '1.51.4045-cl-opening-mandatory',
    '1.51.4025-jt-identity-edit',
    '1.51.4024-cl-open-brandfix',
    '1.51.4003-applist-meta-edit',
    '1.51.3983-cl-opening-seed',
    '1.51.3982-inline-edit-appline',
    '1.51.3942-gap-richblock',
    '1.51.3922-hdr-type-source-key',
    '1.51.3902-jt-open-fix',
    '1.51.3882-cl-load-fidelity',
    '1.51.3862-hdr-type-ctrl',
    '1.51.3824-tracker-notes',
    '1.51.3823-cph-flags2',
    '1.51.3081-queued-filter',
    '1.51.3822-cph-flags',
    '1.51.3803-word-sheet',
    '1.51.3802-salmon-break-site',
    '1.51.3763-pagemap-per-app',
    '1.51.3762-jd-staging-consume',
    '1.51.3743-spec-photo124',
    '1.51.3742-load-no-retranslate',
    '1.51.3722-demand-seed-refresh',
    '1.51.3702-photo-center',
    '1.51.3686-name-width4',
    '1.51.3685-name-width3',
    '1.51.3684-name-width2',
    '1.51.3683-name-width',
    '1.51.3682-cph-storm',
    '1.51.3622-stage4-docx',
    '1.51.3602-header-lock',
    '1.51.3582-fit-abs',
    '1.51.3562-fit-last',
    '1.51.3542-fit-guard',
    '1.51.3522-fit-stable',
    '1.51.3462-gap18',
    '1.51.3442-gap14',
    '1.51.3422-photo129',
    '1.51.3402-contact-fit',
    '1.51.3382-photo-center',
    '1.51.3362-band-fit',
    '1.51.3342-sidebar-track',
    '1.51.3322-band-symmetry3',
    '1.51.3302-band-symmetry2',
    '1.51.3282-spec-midline',
    '1.51.3262-band-symmetry',
    '1.51.3242-edu-canon-pin',
    '1.51.3222-quick-doc-color',
    '1.51.3182-band-size2',
    '1.51.3161-band-size',
    '1.51.3141-band-gap',
    '1.51.3121-header-defects',
    '1.51.3101-copenhagen-mockup-parity',
    '1.51.3061-copenhagen-stage3',
    '1.51.3041-copenhagen-table',
    '1.51.3040-app-rev-guard',
    '1.51.2980-rowfit-measure',
    '1.51.2961-swatch-picker-fix',
    '1.51.2921-gold-density-shared',
    '1.51.2901-rowpink',
    '1.51.2881-group-buttons',
    '1.51.2861-appline-rule',
    '1.51.2841-swatch-plain-reset',
    '1.51.2821-brand-reset-btn',
    '1.51.2800-pink-latch',
    '1.51.2786-app-save-guard2',
    '1.51.2781-header-color-controls',
    '1.51.2741-cl-appline-native',
    '1.51.2740-hourglass-toolsstorm',
    '1.51.2721-app-save-guard',
    '1.51.2701-quick-contact-scope',
    '1.51.2680-hourglass-storm',
    '1.51.2661-cl-v5-rerender-force',
    '1.51.2641-cl-v5-why-roleview',
    '1.51.2622-cl-cv-two-tone',
    '1.51.2601-header-elem-colors',
    '1.51.2600-rowfit-hourglass',
    '1.51.2561-cl-spec-center',
    '1.51.2541-cl-heading-spec',
    '1.51.2520-application-line',
    '1.51.2501-contact-collapse-fix',
    '1.51.2480-application-line',
    '1.51.2461-cl-no-photo',
    '1.51.2460-rowfit-marker-underline',
    '1.51.2440-application-line',
    '1.51.2420-application-line',
    '1.51.2401-analysis-header-editor-gate',
    '1.51.2400-application-line',
    '1.51.2379-title-lang-heal',
    '1.51.2359-cl-skeleton-seed-storm',
    '1.51.2339-copenhagen-photo-bridge',
    '1.51.2311-analysis-persist',
    '1.51.2310-sidebar-ink',
    '1.51.2290-relay-auth-fix',
    '1.51.2229-analysis-header',
    '1.51.2201-copenhagen-v2-bandphoto',
    '1.51.2200-lang-guard-key',
    '1.51.2194-slogan-headline',
    '1.51.2174-copenhagen-v2-photo',
    '1.51.2146-delete-confirm-inapp',
    '1.51.2106-parallel-translation-keep',
    '1.51.2085-export-preview-zoom-decouple',
    '1.51.2073-cl-v5-durable2',
    '1.51.2072-analysis-cloudconvert',
    '1.51.2032-micro-compress-ladder',
    '1.51.2012-content-lang-detect',
    '1.51.1972-richblock-residue-converge',
    '1.51.1944-cl-foundation-keep',
    '1.51.1943-cl-v5-durable',
    '1.51.1942-cl-tone-gate',
    '1.51.1922-cl-v5-structure',
    '1.51.1902-roles-storm-converge',
    '1.51.1838-latin-lang-id',
    '1.51.1818-en-asymmetry',
    '1.51.1800-content-lang-dedup',
    '1.51.1799-brand-owns-colors',
    '1.51.1794-salary-envelope',
    '1.51.1793-load-perapp-palette-slogan',
    '1.51.1792-unbranded-nostale',
    '1.51.1768-analysis-on-load',
    '1.51.1748-stale-brand-gate',
    '1.51.1728-palette-resolver',
    '1.51.1708-switch-open-jdonly',
    '1.51.1704-paginate-stable',
    '1.51.1684-palette-stick-clear',
    '1.51.1664-sidebar-nojustify',
    '1.51.1644-compl-selflimit',
    '1.51.1624-storm-osc-guard',
    '1.51.1604-align-storm-001',
    '1.51.1584-history-file-number',
    '1.51.1580-autocommit-freshest',
    '1.51.1576-mansave-category',
    '1.51.1558-unsol-subtitle-slogan-gate',
    '1.51.1557-role-merge-swallow',
    '1.51.1556-pdf-panel-worker',
    '1.51.1544-brand-parity',
    '1.51.1524-leadin-underline',
    '1.51.1504-slogan-unsol-generic',
    '1.51.1484-slogan-dangle-cap',
    '1.51.1464-rolehead-justify',
    '1.51.1425-tracker-open-claim',
    '1.51.1424-edu-row-cjlr',
    '1.51.1404-slogan-lang-gate',
    '1.51.1384-header-seam',
    '1.51.1344-meta-stick-load-editor',
    '1.51.1304-slogan-brand-color',
    '1.51.1265-autopages-role',
    '1.51.1264-roles-cutover',
    '1.51.1244-photo-nudge',
    '1.51.1225-headline-cjlr3',
    '1.51.1224-headline-cjlr2',
    '1.51.1204-cjlr-rerender',
    '1.51.1185-headline-cjlr2',
    '1.51.1184-headline-cjlr',
    '1.51.1164-slogan-ctl',
    '1.51.1144-slogan-enhance',
    '1.51.1126-cjlr-persist',
    '1.51.1125-cjlr-emit-fix',
    '1.51.1124-spell-apply',
    '1.51.1106-roles-default-on',
    '1.51.1105-rowkey-match',
    '1.51.1104-spell-nudge',
    '1.51.1085-grpkeep',
    '1.51.1084-slogan-vis',
    '1.51.1065-group-scope',
    '1.51.1064-edit-lag-spec',
    '1.51.1046-group-cjlr-redeploy',
    '1.51.1045-group-cjlr',
    '1.51.1044-edit-stable',
    '1.51.1025-per-row-live',
    '1.51.1024-contact-parity',
    '1.51.1005-per-row-cjlr',
    '1.51.1004-pubs-editable',
    '1.51.986-roles-seg-bold',
    '1.51.985-spell-blip',
    '1.51.984-contact-envelope',
    '1.51.964-inline-fixes',
    '1.51.945-revert-pb-freeze',
    '1.51.944-pubs-inline',
    '1.51.943-edit-freeze-more',
    '1.51.942-photo-flip-vision',
    '1.51.922-contact-edit',
    '1.51.883-editable-marks',
    '1.51.882-seam-fallback',
    '1.51.862-slogan-seam',
    '1.51.842-photo-flip-anchor',
    '1.51.823-edit-focus-002',
    '1.51.822-contact-nobullet',
    '1.51.802-photo-flip-redetect',
    '1.51.785-edit-freeze',
    '1.51.784-photo-flip-model',
    '1.51.783-brand-style-uncheck',
    '1.51.782-align-dance-fix',
    '1.51.781-photo-flip-detect',
    '1.51.761-photo-flip',
    '1.51.747-edit-focus-stable',
    '1.51.746-slogan-place-ctrl',
    '1.51.745-slogan-placement',
    '1.51.744-roles-rb-justify',
    '1.51.743-roles-rb-grouphead',
    '1.51.729-slogan-brand-cap',
    '1.51.728-brand-connect',
    '1.51.727-brand-override',
    '1.51.726-roles-rb-controls',
    '1.51.725-roles-rb-editor',
    '1.51.724-roles-rb-droprules',
    '1.51.723-roles-rb-render',
    '1.51.722-cjlr-export',
    '1.51.721',
    '1.51.701',
    '1.51.683-antiosc',
    '1.51.682-title-order',
    '1.51.680-mirror-load',
    '1.51.619',
    '1.51.600',
    '1.51.599-top5-rescore',
    '1.51.580-detection-gap',
    '1.51.579-cluster-fuse',
    '1.51.578-cost-tiebreak',
    '1.51.538-compress-openai-drop',
    '1.51.499-owner-followups',
    '1.51.478-demand-seed-refresh',
    '1.51.438-personal-dedup',
    '1.51.418-photo-carousel',
    '1.51.397-matrix-rowspec',
    '1.51.396-matrix-containment',
    '1.51.395-jd-remove-sticky',
    '1.51.394-role-canon-lang',
    '1.51.393-photo-strip',
    '1.51.392-row-fixes',
    '1.51.391-photo-fuse',
    '1.51.390-photo-fuse',
    '1.51.389-cell-cascade',
    '1.51.388-jt-autofill',
    '1.51.387-gold-unify',
    '1.51.386-stale-list',
    '1.51.385-gold-site',
    '1.51.384-gen-gold-rules',
    '1.51.383-cl-slogan-owner',
    '1.51.382-photo-library',
    '1.51.381-sig-backfill',
    '1.51.380-contrast-spec',
    '1.51.379-gen-width',
    '1.51.378-fitit-windows',
    '1.51.377-balance-lastpage',
    '1.51.376-sidebar-balance',
    '1.51.375-width-hints',
    '1.51.374-zh-name-photo',
    '1.51.373-cl-identity-lang',
    '1.51.372-askai-sse',
    '1.51.371-zh-photo-square',
    '1.51.370-top5-refill-research',
    '1.51.369-kernel-autogen',
    '1.51.368-category-recall',
    '1.51.367-i18n-conditional-da',
    '1.51.366-location-danish',
    '1.51.365-open-fixes',
    '1.51.364-signal-materials',
    '1.51.363-history-save-time',
    '1.51.362-role-covers',
    '1.51.361-analysis-on-open',
    '1.51.360-open-jd-visible',
    '1.51.359-per-app-identity',
    '1.51.358-role-twins',
    '1.51.357-translate-target',
    '1.51.356-identity-heal',
    '1.51.355-relang-single-flight',
    '1.51.354-gen-keys-capture',
    '1.51.353-same-id-position',
    '1.51.352-adequacy-scope',
    '1.51.351-gen-budget',
    '1.51.350-ratio-invariant',
    '1.51.349-kernel-table-time',
    '1.51.348-cw-canon-lang',
    '1.51.347-crossco-match',
    '1.51.346-loop-standdown',
    '1.51.345-foundation-loop-fix',
    '1.51.344-contact-crash-fix',
    '1.51.343-owner-pins',
    '1.51.342-pi-echo-guard',
    '1.51.341-lang-restore-guard',
    '1.51.340-langs-dict',
    '1.51.339-tighten-window',
    '1.51.338-dedup-unicode',
    '1.51.337-babel-native',
    '1.51.336-pi-contact',
    '1.51.335-pi-identity',
    '1.51.334-unsol-pillar',
    '1.51.333-route-debug',
    '1.51.332-llm-params',
    '1.51.331-llm-route',
    '1.51.330-furniture-lang',
    '1.51.329-f5-fresh',
    '1.51.326-babel-view-gate',
    '1.51.327-hardreset-local',
    '1.51.325-babel-headless',
    '1.51.324-babel-invariant',
    '1.51.323-babel-cloud-cache',
    '1.51.322-wizard-new-user',
    '1.51.321-babel-cache',
    '1.51.320-babel-relang',
    '1.51.300-tab-doc-iso',
    '1.51.262-babel-lang-name',
    '1.51.261-byok-brave',
    '1.51.260-shift-versionfix',
    '1.51.260-lang-dropdown-current',
    '1.51.260-demand-seed-refresh',
    '1.51.244-app-switch-lang',
    '1.51.243-localform-da',
    '1.51.242-zh-guards-kernelsave',
    '1.51.241-kernel-lang-unwrap',
    '1.51.240-kernel-writingstyle-key',
    '1.51.239-style-kernels-load',
    '1.51.238-multilang-he-am',
    '1.51.237-lang-gen-lock',
    '1.51.236-style-kernels-table',
    '1.51.235-style-page-budget',
    '1.51.234-jobtracker-research',
    '1.51.233-langbar-zh',
    '1.51.232-lang-modal-ghost',
    '1.51.231-tracker-ask-ai',
    '1.51.230-lang-cloud-sync',
    '1.51.229-jobtracker-nonadmin-anchor',
    '1.51.228-hardreset-lang',
    '1.51.227-china-layout',
    '1.51.226-zh-name',
    '1.51.225-fitit-width-guard',
    '1.51.223-setin-guard',
    '1.51.224-zh-furniture',
    '1.40.172', '1.40.173', '1.40.174', '1.40.175', '1.40.176', '1.40.177',
    '1.40.178', '1.40.179', '1.40.180', '1.40.181', '1.40.182', '1.40.183',
    '1.40.184', '1.40.185', '1.40.186', '1.40.187', '1.40.188', '1.40.189',
    '1.40.190', '1.40.191', '1.40.192', '1.40.193', '1.40.194', '1.40.195',
    '1.40.196', '1.40.197', '1.40.198', '1.40.199', '1.40.200', '1.40.201', '1.40.202', '1.40.203', '1.40.204', '1.40.205', '1.40.206', '1.40.207', '1.40.208', '1.40.209', '1.40.210', '1.40.211', '1.40.212', '1.40.213', '1.40.214', '1.40.215', '1.40.216', '1.40.217', '1.40.218', '1.40.219', '1.40.220', '1.40.221', '1.40.222', '1.40.223', '1.40.224', '1.40.225', '1.40.226', '1.40.227', '1.40.228', '1.40.229', '1.40.230', '1.40.231', '1.40.232',
    '1.40.233', '1.40.234', '1.40.235', '1.40.236', '1.40.237', '1.40.238', '1.40.239', '1.40.240', '1.40.241', '1.40.242', '1.40.243', '1.40.244', '1.40.245', '1.40.246', '1.40.247', '1.40.248', '1.40.249', '1.40.250', '1.40.251', '1.40.252', '1.40.253', '1.40.254', '1.40.255', '1.40.256', '1.40.257', '1.40.258', '1.40.259', '1.40.260', '1.40.261', '1.40.262', '1.40.263', '1.40.264', '1.40.265', '1.40.266', '1.40.267', '1.40.268', '1.40.269', '1.40.270', '1.40.271', '1.40.272', '1.40.273', '1.40.274', '1.40.275', '1.40.276', '1.40.277', '1.40.278', '1.40.279', '1.40.280', '1.40.281', '1.40.282', '1.40.283', '1.40.284', '1.40.285', '1.40.286', '1.40.287', '1.40.288', '1.40.289',
    '1.40.290', '1.40.291', '1.40.292', '1.40.293', '1.40.294', '1.40.295', '1.40.296', '1.40.297', '1.40.298', '1.40.299', '1.40.300', '1.40.301', '1.40.302', '1.40.303', '1.40.304', '1.40.305', '1.40.306', '1.40.307', '1.40.308', '1.40.309', '1.40.310', '1.40.311', '1.40.312', '1.40.313', '1.40.314', '1.40.315', '1.40.316', '1.40.317', '1.40.318', '1.40.319', '1.40.320', '1.40.321', '1.40.322', '1.40.323', '1.40.324', '1.40.325', '1.40.326', '1.40.327', '1.40.328', '1.40.329', '1.40.330', '1.40.331', '1.40.332', '1.40.333', '1.40.334',
    '1.40.336-version-grow-fix',
    '1.40.335', '1.40.336', '1.40.337', '1.40.338', '1.40.339',
    '1.40.337-ai-notice-fix',
    '1.40.339-a', '1.40.339-b', '1.40.339-c', '1.40.339-d', '1.40.339-e',
    '1.40.339-f', '1.40.339-g', '1.40.339-h', '1.40.339-i', '1.40.339-j',
    '1.40.339-k', '1.40.339-l',
    '1.40.340-watermark',
    '1.50.0-pass1',
    '1.50.0-pass2',
    '1.50.0-pass3',
    '1.50.1',
    '1.50.2',
    '1.50.3',
    '1.50.4',
    '1.50.5',
    '1.50.6',
    '1.50.7',
    '1.50.8',
    '1.50.9',
    '1.50.10',
    '1.50.11',
    '1.50.12',
    '1.50.13',
    '1.50.14',
    '1.50.15',
    '1.50.15-p0c-fix2',
    '1.50.16',
    '1.50.17',
    '1.50.18',
    '1.50.19',
    '1.50.20',
    '1.50.21',
    '1.50.22',
    '1.50.23',
    '1.50.24',
    '1.50.25',
    '1.50.26',
    '1.50.27',
    '1.50.28',
    '1.50.29',
    '1.50.30',
    '1.50.31',
    '1.50.32',
    '1.50.33',
    '1.50.34',
    '1.50.34a',
    '1.50.35',
    '1.50.36',
    '1.50.37',
    '1.50.38',
    '1.50.39',
    '1.50.40',
    '1.50.41',
    '1.50.42', '1.50.43', '1.50.44', '1.50.45', '1.50.46', '1.50.47',
    '1.50.48', '1.50.49', '1.50.50', '1.50.51', '1.50.52', '1.50.53',
    '1.50.54', '1.50.55', '1.50.56', '1.50.57', '1.50.58', '1.50.59',
    '1.50.60', '1.50.61', '1.50.62', '1.50.63', '1.50.64', '1.50.65',
    '1.50.66', '1.50.67', '1.50.68', '1.50.69', '1.50.70', '1.50.71', '1.50.72', '1.50.73', '1.50.74', '1.50.75', '1.50.76', '1.50.77', '1.50.78', '1.50.79', '1.50.80', '1.50.81', '1.50.82', '1.50.83', '1.50.84', '1.50.85', '1.50.86', '1.50.87', '1.50.88', '1.50.89', '1.50.90', '1.50.91', '1.50.92', '1.50.93', '1.50.94', '1.50.95', '1.50.96', '1.50.97', '1.50.98', '1.50.99', '1.50.100', '1.50.101', '1.50.102', '1.50.103', '1.50.104', '1.50.105', '1.50.106', '1.50.107', '1.50.108', '1.50.109', '1.50.110', '1.50.111', '1.50.112', '1.50.113', '1.50.114', '1.50.115', '1.50.116', '1.50.117', '1.50.118', '1.50.119', '1.50.120', '1.50.121', '1.50.122', '1.50.123', '1.50.124', '1.50.125', '1.50.126', '1.50.127', '1.50.128', '1.50.129', '1.50.130', '1.50.131', '1.50.132', '1.50.133', '1.50.134', '1.50.135', '1.50.136', '1.50.137', '1.50.138', '1.50.139', '1.50.140', '1.50.141', '1.50.142', '1.50.143', '1.50.144', '1.50.145', '1.50.146', '1.50.147', '1.50.148', '1.50.149', '1.50.150', '1.50.151', '1.50.152', '1.50.153', '1.50.154', '1.50.155', '1.50.156', '1.50.157', '1.50.158', '1.50.159', '1.50.160', '1.50.161', '1.50.162', '1.50.163', '1.50.164', '1.50.165', '1.50.166', '1.50.167', '1.50.168', '1.50.169', '1.50.170', '1.50.171', '1.50.172', '1.50.173', '1.50.174', '1.50.175', '1.50.176', '1.50.177', '1.50.178', '1.50.179', '1.50.180', '1.50.181', '1.50.182', '1.50.183', '1.50.184', '1.50.185', '1.50.186', '1.50.187', '1.50.188', '1.50.189', '1.50.190', '1.50.191', '1.50.192', '1.50.193', '1.50.194', '1.50.195', '1.50.196', '1.50.197', '1.50.198', '1.50.199', '1.50.200', '1.50.201', '1.50.202', '1.50.203', '1.50.204', '1.50.205', '1.50.206', '1.50.207', '1.50.208', '1.50.209', '1.50.210', '1.50.211', '1.50.212', '1.50.213', '1.50.214', '1.50.215', '1.50.216', '1.50.217', '1.50.218', '1.50.219', '1.50.220', '1.50.221', '1.50.222', '1.50.223', '1.50.224', '1.50.225', '1.50.226', '1.50.227', '1.50.228', '1.50.229', '1.50.230', '1.50.231', '1.50.232', '1.50.233', '1.50.234', '1.50.235', '1.50.236', '1.50.237', '1.50.238', '1.50.239', '1.50.240', '1.50.241', '1.50.242', '1.50.243', '1.50.244', '1.50.245', '1.50.246', '1.50.247', '1.50.248', '1.50.249', '1.50.250', '1.50.251', '1.50.252', '1.50.253', '1.50.254', '1.50.255', '1.50.256', '1.50.257', '1.50.258', '1.50.259', '1.50.260', '1.50.261', '1.50.262', '1.50.263', '1.50.264', '1.50.265', '1.50.266', '1.50.267', '1.50.268', '1.50.269', '1.50.270', '1.50.271', '1.50.272', '1.50.273', '1.50.274', '1.50.275', '1.50.276', '1.50.277', '1.50.278', '1.50.279', '1.50.280', '1.50.281', '1.50.282', '1.50.283', '1.50.284', '1.50.285', '1.50.286', '1.50.287', '1.50.288', '1.50.289', '1.50.290', '1.50.291', '1.50.292', '1.50.293', '1.50.294', '1.50.295', '1.50.296', '1.50.297', '1.50.298', '1.50.299', '1.50.300', '1.50.301', '1.50.302', '1.50.303', '1.50.304', '1.50.305', '1.50.306', '1.50.307', '1.50.308', '1.50.309', '1.50.310', '1.50.311', '1.50.312', '1.50.313', '1.50.314', '1.50.315', '1.50.316', '1.50.317', '1.50.318', '1.50.319', '1.50.320', '1.50.321', '1.50.322', '1.50.323', '1.50.324', '1.50.325', '1.50.326', '1.50.327', '1.50.328', '1.50.329', '1.50.330', '1.50.331', '1.50.332', '1.50.333', '1.50.334', '1.50.335', '1.50.336', '1.50.337', '1.50.338', '1.50.339', '1.50.340', '1.50.341', '1.50.342', '1.50.343', '1.50.344', '1.50.345', '1.50.346', '1.50.347', '1.50.348', '1.50.349', '1.50.350', '1.50.351', '1.50.352', '1.50.353', '1.50.354', '1.50.355', '1.50.356', '1.50.357', '1.50.358', '1.50.359', '1.50.360', '1.50.361', '1.50.362', '1.50.363', '1.50.364', '1.50.365', '1.50.366', '1.50.367', '1.50.368', '1.50.369', '1.50.370', '1.50.371', '1.50.372', '1.50.373', '1.50.374', '1.50.375', '1.50.376', '1.50.377', '1.50.378', '1.50.379', '1.50.380', '1.50.381', '1.50.382', '1.50.383', '1.50.384', '1.50.385', '1.50.386', '1.50.387', '1.50.388', '1.50.389', '1.50.390', '1.50.391', '1.50.392', '1.50.393', '1.50.394', '1.50.395', '1.50.396', '1.50.397', '1.50.398', '1.50.399', '1.50.400', '1.50.401', '1.50.402', '1.50.403', '1.50.404', '1.50.405', '1.50.406', '1.50.407', '1.50.408', '1.50.409', '1.50.410', '1.50.411', '1.50.412', '1.50.413', '1.50.414', '1.50.415', '1.50.416', '1.50.417', '1.50.418', '1.50.419', '1.50.420', '1.50.421', '1.50.422', '1.50.423', '1.50.424', '1.50.425', '1.50.426', '1.50.427', '1.50.428', '1.50.429', '1.50.430', '1.50.431', '1.50.432', '1.50.433', '1.50.434', '1.50.435', '1.50.436', '1.50.437', '1.50.438', '1.50.439', '1.50.440', '1.50.441', '1.50.442', '1.50.443', '1.50.444', '1.50.445', '1.50.446', '1.50.447', '1.50.448', '1.50.449', '1.50.450', '1.50.451', '1.50.452', '1.50.453', '1.50.454', '1.50.455', '1.50.456', '1.50.457', '1.50.458', '1.50.459', '1.50.460', '1.50.461', '1.50.462', '1.50.463', '1.50.464', '1.50.465', '1.50.466', '1.50.467', '1.50.468', '1.50.469', '1.50.470', '1.50.471', '1.50.472', '1.50.473', '1.50.474', '1.50.475', '1.50.476', '1.50.477', '1.50.478', '1.50.479', '1.50.480', '1.50.481', '1.50.482', '1.50.483', '1.50.484', '1.50.485', '1.50.486', '1.50.487', '1.50.488', '1.50.489', '1.50.490', '1.50.491', '1.50.492', '1.50.493', '1.50.494', '1.50.495', '1.50.496', '1.50.497', '1.50.498', '1.50.499', '1.50.500', '1.50.501', '1.50.502', '1.50.503', '1.50.504', '1.50.505', '1.50.506', '1.50.507', '1.50.508', '1.50.509', '1.50.510', '1.50.511', '1.50.512', '1.50.513', '1.50.514', '1.50.515', '1.50.516', '1.50.517', '1.50.518', '1.50.519', '1.50.520', '1.50.521', '1.50.522', '1.50.523', '1.50.524', '1.50.525', '1.50.526', '1.50.527', '1.50.528', '1.50.529', '1.50.530', '1.50.531', '1.50.532', '1.50.533', '1.50.534', '1.50.535', '1.50.536', '1.50.537', '1.50.538', '1.50.539', '1.50.540', '1.50.541', '1.50.542', '1.50.543', '1.50.544', '1.50.545', '1.50.546', '1.50.547', '1.50.548', '1.50.549', '1.50.550', '1.50.551', '1.50.552', '1.50.553', '1.50.554', '1.50.555', '1.50.556', '1.50.557', '1.50.558', '1.50.559', '1.50.560', '1.50.561', '1.50.562', '1.50.563', '1.50.564', '1.50.565', '1.50.566', '1.50.567', '1.50.568', '1.50.569', '1.50.570', '1.50.571', '1.50.572', '1.50.573', '1.50.574', '1.50.575', '1.50.576', '1.50.577', '1.50.578', '1.50.579', '1.50.580', '1.50.581', '1.50.582', '1.50.583', '1.50.584', '1.50.585', '1.50.586', '1.50.587', '1.50.588', '1.50.589', '1.50.590', '1.50.591', '1.50.592', '1.50.593', '1.50.594', '1.50.595', '1.50.596', '1.50.597', '1.50.598', '1.50.599', '1.50.600', '1.50.601', '1.50.602', '1.50.603', '1.50.604', '1.50.605', '1.50.606', '1.50.607', '1.50.608', '1.50.609', '1.50.610', '1.50.611', '1.50.612', '1.50.613', '1.50.614', '1.50.615', '1.50.616', '1.50.617', '1.50.618', '1.50.619', '1.50.620', '1.50.621', '1.50.622', '1.50.623', '1.50.624', '1.50.625', '1.50.626', '1.50.627', '1.50.628', '1.50.629', '1.50.630', '1.50.631', '1.50.632', '1.50.633', '1.50.634', '1.50.635', '1.50.636', '1.50.637', '1.50.638', '1.50.639', '1.50.640', '1.50.641', '1.50.642', '1.50.643', '1.50.644', '1.50.645', '1.50.646', '1.50.647', '1.50.648', '1.50.649', '1.50.650', '1.50.651', '1.50.652', '1.50.653', '1.50.654', '1.50.655', '1.50.656', '1.50.657', '1.50.658', '1.50.659', '1.50.660', '1.50.661', '1.50.662', '1.50.663', '1.50.664', '1.50.665', '1.50.666', '1.50.667', '1.50.668', '1.50.669', '1.50.670', '1.50.671', '1.50.672', '1.50.673', '1.50.674', '1.50.675', '1.50.676', '1.50.677', '1.50.678', '1.50.679', '1.50.680', '1.50.681', '1.50.682', '1.50.683', '1.50.684', '1.50.685', '1.50.686', '1.50.687', '1.50.688', '1.50.689', '1.50.690', '1.50.691', '1.50.692', '1.50.693', '1.50.694', '1.50.695', '1.50.696', '1.50.697', '1.50.698', '1.50.699', '1.50.700', '1.50.701', '1.50.702', '1.50.703', '1.50.704', '1.50.705', '1.50.706', '1.50.707', '1.50.708', '1.50.709', '1.50.710', '1.50.711', '1.50.712', '1.50.713', '1.50.714', '1.50.715', '1.50.716', '1.50.717', '1.50.718', '1.50.719', '1.50.720', '1.50.721', '1.50.722', '1.50.723', '1.50.724', '1.50.725', '1.50.726', '1.50.727', '1.50.728', '1.50.729', '1.50.730', '1.50.731', '1.50.732', '1.50.733', '1.50.734', '1.50.735', '1.50.736', '1.50.737', '1.50.738', '1.50.739', '1.50.740', '1.50.741', '1.50.742', '1.50.743', '1.50.743b', '1.50.744', '1.50.745', '1.50.746', '1.50.747', '1.50.748', '1.50.749', '1.50.750', '1.50.751', '1.50.752', '1.50.753', '1.50.754', '1.50.755', '1.50.756', '1.50.757', '1.50.758', '1.50.759', '1.50.760', '1.50.761', '1.50.762', '1.50.763', '1.50.764', '1.50.765', '1.50.766', '1.50.767', '1.50.768', '1.50.769', '1.50.770', '1.50.771', '1.50.772', '1.50.773', '1.50.774', '1.50.775', '1.50.776', '1.50.777', '1.50.778', '1.50.779', '1.50.780', '1.50.781', '1.50.782', '1.50.783', '1.50.784', '1.50.785', '1.50.786', '1.50.787', '1.50.788', '1.50.789', '1.50.790', '1.50.791', '1.50.792', '1.50.793', '1.50.794', '1.50.795', '1.50.796', '1.50.797', '1.50.798', '1.50.799', '1.50.800', '1.50.801', '1.50.802', '1.50.803', '1.50.804', '1.50.805', '1.50.806', '1.50.807', '1.50.808', '1.50.809', '1.50.810', '1.50.811', '1.50.812', '1.50.813', '1.50.814', '1.50.815', '1.50.816', '1.50.817', '1.50.818', '1.50.819', '1.50.820', '1.50.821', '1.50.822', '1.50.823', '1.50.824', '1.50.825', '1.50.826', '1.50.827', '1.50.828', '1.50.829', '1.50.830', '1.50.831', '1.50.832', '1.50.833', '1.50.834', '1.50.835', '1.50.836', '1.50.837', '1.50.838', '1.50.839', '1.50.840', '1.50.841', '1.50.842', '1.50.843', '1.50.844', '1.50.845', '1.50.846', '1.50.847', '1.50.848', '1.50.849', '1.50.850', '1.50.851', '1.50.852', '1.50.853', '1.50.854', '1.50.855', '1.50.856', '1.50.857', '1.50.858', '1.50.859', '1.50.860', '1.50.861', '1.50.862', '1.50.863', '1.50.864', '1.50.865', '1.50.866', '1.50.867', '1.50.868', '1.50.869', '1.50.870', '1.50.871', '1.50.872', '1.50.873', '1.50.874', '1.50.875', '1.50.876', '1.50.877', '1.50.878', '1.50.879', '1.50.880', '1.50.881', '1.50.882', '1.50.883', '1.50.884', '1.50.885', '1.50.886', '1.50.887', '1.50.888', '1.50.889', '1.50.890', '1.50.891', '1.50.892', '1.50.893', '1.50.894', '1.50.895', '1.50.896', '1.50.897', '1.50.898', '1.50.899', '1.50.900', '1.50.901', '1.50.902', '1.50.903', '1.50.904', '1.50.905', '1.50.906', '1.50.907', '1.50.908', '1.50.909', '1.50.910', '1.50.911', '1.50.912', '1.50.913', '1.50.914', '1.50.915', '1.50.916', '1.50.917', '1.50.918', '1.50.919', '1.50.920', '1.50.921', '1.50.922', '1.50.923', '1.50.924', '1.50.925', '1.50.926', '1.50.927', '1.50.928', '1.50.929', '1.50.930', '1.50.931', '1.50.932', '1.50.933', '1.50.934', '1.50.935', '1.50.936', '1.50.937', '1.50.938', '1.50.939', '1.50.940', '1.50.941', '1.50.942', '1.50.943', '1.50.944', '1.50.945', '1.50.946', '1.50.947', '1.50.948', '1.50.949', '1.50.950', '1.50.951', '1.50.952', '1.50.953', '1.50.954', '1.50.955', '1.50.956', '1.50.957', '1.50.958', '1.50.959', '1.50.960', '1.50.961', '1.50.962', '1.50.963', '1.50.964', '1.50.965', '1.50.966', '1.50.967', '1.50.968', '1.50.969', '1.50.970', '1.50.971', '1.50.972', '1.50.973', '1.50.974', '1.50.975', '1.50.976', '1.50.977', '1.50.978', '1.50.979', '1.50.980', '1.50.981', '1.50.982', '1.50.983', '1.50.922',
    '1.50.984', '1.50.985', '1.50.986', '1.50.987', '1.50.988', '1.50.989', '1.50.990', '1.50.991', '1.50.992', '1.50.993', '1.50.994', '1.50.995', '1.50.996', '1.50.997', '1.50.998', '1.50.999', '1.51.0', '1.51.1', '1.51.2', '1.51.3', '1.51.4', '1.51.5', '1.51.6', '1.51.7', '1.51.8', '1.51.9', '1.51.10', '1.51.11', '1.51.12', '1.51.13', '1.51.14', '1.51.15', '1.51.16', '1.51.17', '1.51.18', '1.51.19', '1.51.20', '1.51.21', '1.51.22', '1.51.23', '1.51.24', '1.51.25', '1.51.26', '1.51.27', '1.51.28', '1.51.29', '1.51.30', '1.51.31', '1.51.32', '1.51.33', '1.51.34', '1.51.35', '1.51.36', '1.51.37', '1.51.38', '1.51.39', '1.51.40', '1.51.41', '1.51.42', '1.51.43', '1.51.44', '1.51.45', '1.51.46', '1.51.47', '1.51.48', '1.51.49', '1.51.50', '1.51.51', '1.51.52', '1.51.53', '1.51.54', '1.51.55', '1.51.56', '1.51.57', '1.51.58', '1.51.59', '1.51.60', '1.51.61', '1.51.62', '1.51.63', '1.51.64', '1.51.65', '1.51.66', '1.51.67', '1.51.68', '1.51.69', '1.51.70', '1.51.71', '1.51.72', '1.51.73', '1.51.74', '1.51.76', '1.51.77', '1.51.78', '1.51.75', '1.51.79', '1.51.80', '1.51.81', '1.51.82', '1.51.83', '1.51.84', '1.51.85', '1.51.86', '1.51.87', '1.51.88', '1.51.89', '1.51.90', '1.51.91', '1.51.92', '1.51.93', '1.51.94', '1.51.95', '1.51.96', '1.51.97', '1.51.98', '1.51.99', '1.51.100', '1.51.101', '1.51.102', '1.51.103', '1.51.104', '1.51.105', '1.51.106', '1.51.107', '1.51.108', '1.51.109', '1.51.110', '1.51.111', '1.51.112', '1.51.113', '1.51.114', '1.51.115', '1.51.116', '1.51.117', '1.51.118', '1.51.119', '1.51.120', '1.51.121', '1.51.122', '1.51.123', '1.51.124', '1.51.125', '1.51.126', '1.51.127', '1.51.128', '1.51.129', '1.51.130', '1.51.131', '1.51.132', '1.51.133', '1.51.134', '1.51.135', '1.51.136', '1.51.137', '1.51.138', '1.51.139', '1.51.140', '1.51.141', '1.51.142', '1.51.143', '1.51.144', '1.51.145', '1.51.146', '1.51.147', '1.51.148', '1.51.149', '1.51.150', '1.51.151', '1.51.152', '1.51.153', '1.51.154', '1.51.155',
    // INVARIANT: never add the current TARGET_VERSION to this list.
    // Doing so causes the rewrite loop to match its own output and
    // append the suffix on every MutationObserver cycle. See the
    // idempotency guard in rewriteTextNodes below.
, '1.50.865', '1.51.156', '1.51.157', '1.51.158', '1.51.159', '1.51.160', '1.51.161', '1.51.162', '1.51.163', '1.51.164', '1.51.165', '1.51.166', '1.51.167', '1.51.168', '1.51.169', '1.51.170', '1.51.171', '1.51.172-babel-fish', '1.51.173-babel-fish', '1.51.174-babel-fish', '1.51.175-babel-fish', '1.51.176-babel-fish', '1.51.177-babel-fish', '1.51.178-babel-fish', '1.51.179-babel-fish', '1.51.180-babel-fish', '1.51.181-babel-fish', '1.51.182-babel-fish', '1.51.183-babel-fish', '1.51.184-babel-fish', '1.51.185-babel-fish', '1.51.186-babel-fish', '1.51.187-babel-fish', '1.51.188-babel-fish', '1.51.189-babel-fish', '1.51.190-babel-fish', '1.51.191-babel-fish', '1.51.192-babel-fish', '1.51.193', '1.51.193-babel-fish', '1.51.194', '1.51.194-babel-fish', '1.51.195', '1.51.195-babel-fish', '1.51.196', '1.51.196-babel-fish', '1.51.197', '1.51.197-babel-fish', '1.51.198', '1.51.198-babel-fish', '1.51.199', '1.51.199-babel-fish', '1.51.200', '1.51.201', '1.51.202', '1.51.203', '1.51.204', '1.51.205', '1.51.206', '1.51.207', '1.51.208', '1.51.209', '1.51.210', '1.51.211', '1.51.212', '1.51.213', '1.51.214', '1.51.215', '1.51.216', '1.51.217', '1.51.218', '1.51.219', '1.51.220', '1.51.200-babel-fish', '1.51.221', '1.51.221-babel-fish', '1.51.222-date-no-present', '1.51.246-demand-seed-refresh', '1.51.259-parallel-gen-pointer', '1.51.245-lang-dropdown-current', '1.51.2621-contact-expand', '1.51.2540-rowfit-feedback', '1.51.2400-application-line', '1.51.2126-copenhagen-v2-insets', '1.51.2086-copenhagen-v2-box', '1.51.1992-slogan-cap-4-13', '1.51.1945-cl-foundation-hold', '1.51.1944-cl-foundation-keep', '1.51.1882-linkedin-card', '1.51.1818-en-asymmetry', '1.51.3824-tracker-notes', '1.51.3862-hdr-type-ctrl'
  , '1.51.3902-jt-open-fix', '1.51.3962-cl-load-hydrate', '1.51.4406-import-photo', '1.51.4426-joblist-closed-filter', '1.51.4873-linear-enriched', '1.51.4973-demand-seed-refresh'];
  const STALE_SET = new Set(STALE_VERSIONS);

  // ─── Layer A: window.ANTCV_VERSION lock ──────────────────────────
  function lockAntcvVersion() {
    try {
      // First try Object.defineProperty so app.js's later
      // assignment is silently rejected (and doesn't throw).
      Object.defineProperty(window, 'ANTCV_VERSION', {
        configurable: false,
        writable: false,
        value: TARGET_VERSION,
      });
      return true;
    } catch (e) {
      // Property already defined (read-only or accessor). Try to
      // overwrite via descriptor mutation.
      try {
        const desc = Object.getOwnPropertyDescriptor(window, 'ANTCV_VERSION');
        if (desc && desc.configurable) {
          Object.defineProperty(window, 'ANTCV_VERSION', {
            configurable: false,
            writable: false,
            value: TARGET_VERSION,
          });
          return true;
        }
      } catch (_) {}
      // Last resort: assign — may not stick if locked, but try anyway.
      try { window.ANTCV_VERSION = TARGET_VERSION; } catch (_) {}
      return false;
    }
  }

  // Set immediately, then re-assert until 6 s post-boot (covers
  // late initialization in app.js).
  lockAntcvVersion();
  let assertCount = 0;
  const assertTimer = setInterval(function () {
    if (window.ANTCV_VERSION !== TARGET_VERSION) {
      lockAntcvVersion();
    }
    assertCount++;
    if (assertCount > 30) clearInterval(assertTimer); // ~6 s at 200 ms cadence
  }, 200);

  // ─── Layer B: console.log wrap ─────────────────────────
  (function wrapConsole() {
    const orig = console.log.bind(console);
    if (console.log.__antcvVersionWrapped) return;
    function rewrite(arg) {
      if (typeof arg !== 'string') return arg;
      // Only rewrite the exact "[AntCV] X.Y.Z" pattern.
      const m = /^\[AntCV\]\s+(\d+\.\d+\.\d+)\s*$/.exec(arg);
      if (m && STALE_SET.has(m[1])) {
        return '[AntCV] ' + TARGET_VERSION + ' (sidecars; bundle stamp: ' + m[1] + ')';
      }
      return arg;
    }
    console.log = function () {
      const args = new Array(arguments.length);
      for (let i = 0; i < arguments.length; i++) args[i] = rewrite(arguments[i]);
      return orig.apply(console, args);
    };
    console.log.__antcvVersionWrapped = true;
  })();

  // ─── Layer C: DOM text rewrite ──────────────────────────
  // We rewrite text nodes whose textContent contains a stale
  // version string. To avoid touching arbitrary user content
  // ("we shipped version 1.40.172 in production…"), we gate on
  // visible context: the node must sit inside an element whose
  // ancestry includes a tag/class hinting at version display
  // (e.g. About, Settings drawer header, login screen).
  const VERSION_CONTAINER_HINTS = /antcv|about|settings|version|drawer|footer|login|sign[\s-]?in|app[\s-]?info/i;

  function isInVersionContainer(node) {
    let p = node && node.parentNode;
    let depth = 0;
    while (p && p !== document.body && depth < 10) {
      depth++;
      if (p.nodeType === 1) {
        const id = p.id || '';
        const cls = (typeof p.className === 'string') ? p.className : '';
        const aria = (p.getAttribute && (p.getAttribute('aria-label') || p.getAttribute('data-antcv')) ) || '';
        if (VERSION_CONTAINER_HINTS.test(id) ||
            VERSION_CONTAINER_HINTS.test(cls) ||
            VERSION_CONTAINER_HINTS.test(aria)) return true;
      }
      p = p.parentNode;
    }
    return false;
  }

  // Build a regex of stale versions for fast scanning.
  // EVERY-WORD-INJECTION-GUARD (nightly 2026-06-24): a blank / non-string entry in
  // STALE_VERSIONS (a null from a buggy STALE-add, or a stale SW-cached copy)
  // produced an EMPTY alternative — `\b(v1||v2)\b` then matches every word
  // boundary, so TARGET_VERSION got wrapped around EVERY word on the page
  // ("1.50.866Word1.50.866"). Filter to real, non-TARGET version strings BEFORE
  // building the regex; if none remain, disable rewriting entirely (null → no-op).
  const __staleSafe = STALE_VERSIONS.filter(function (v) {
    return typeof v === 'string' && v.trim().length >= 3 && v !== TARGET_VERSION;
  });
  const STALE_RE = __staleSafe.length ? new RegExp(
    '\\b(' + __staleSafe.map(function (v) {
      return v.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&');
    }).join('|') + ')\\b',
    'g'
  ) : null;

  function rewriteTextNodes(root) {
    if (!root || !STALE_RE) return 0;
    let n = 0;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    const dirty = [];
    let node;
    while ((node = walker.nextNode())) {
      if (!node.nodeValue) continue;
      // INVARIANT: idempotency guard. If the text already contains
      // TARGET_VERSION (either because we wrote it on a prior pass or
      // because the bundle's own stamp matches), do not rewrite. Without
      // this guard, the MutationObserver feedback loop (which watches
      // characterData) re-fires on every rewrite, and any STALE_VERSIONS
      // entry whose digits appear as a substring of TARGET_VERSION would
      // cause the suffix to be concatenated on every cycle.
      if (node.nodeValue.indexOf(TARGET_VERSION) !== -1) continue;
      if (!STALE_RE.test(node.nodeValue)) { STALE_RE.lastIndex = 0; continue; }
      STALE_RE.lastIndex = 0;
      // Skip editable contexts.
      let p = node.parentNode, editable = false;
      while (p && p !== document.body) {
        if (p.nodeType === 1) {
          const tag = (p.tagName || '').toLowerCase();
          if (tag === 'input' || tag === 'textarea' || tag === 'script' || tag === 'style') { editable = true; break; }
          if (p.isContentEditable) { editable = true; break; }
        }
        p = p.parentNode;
      }
      if (editable) continue;
      // Gate on container hint.
      if (!isInVersionContainer(node)) continue;
      // Rewrite.
      const next = node.nodeValue.replace(STALE_RE, TARGET_VERSION);
      if (next !== node.nodeValue) {
        dirty.push([node, next]);
      }
    }
    for (const [nd, txt] of dirty) {
      try {
        nd.nodeValue = txt;
        if (nd.parentNode && nd.parentNode.nodeType === 1) {
          nd.parentNode.setAttribute('data-antcv-version-rewritten', '1');
        }
        n++;
      } catch (_) {}
    }
    if (n > 0) {
      try { console.debug('[version-override] rewrote', n, 'stale version string(s) → ' + TARGET_VERSION); } catch (_) {}
    }
    return n;
  }

  let pending = false;
  function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(function () {
      pending = false;
      try { rewriteTextNodes(document.body); } catch (_) {}
    });
  }

  // First passes — many version displays appear after auth/cloud-restore.
  schedule();
  [200, 600, 1500, 3500, 8000].forEach(function (d) { setTimeout(schedule, d); });

  try {
    const mo = new MutationObserver(function (records) {
      for (const r of records) {
        if (r.addedNodes && r.addedNodes.length) { schedule(); return; }
        if (r.type === 'characterData') { schedule(); return; }
      }
    });
    mo.observe(document.body, { childList: true, subtree: true, characterData: true });
  } catch (_) {}

  // Public API.
  window.AntcvVersionOverride = {
    version: TARGET_VERSION,
    targetVersion: TARGET_VERSION,
    staleVersions: STALE_VERSIONS,
    _lockAntcvVersion: lockAntcvVersion,
    _rewriteTextNodes: rewriteTextNodes,
  };

  try { console.debug('[version-override] installed v1.40.288 — pinning window.ANTCV_VERSION =', TARGET_VERSION); } catch (_) {}
})();
