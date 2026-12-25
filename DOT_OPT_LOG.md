# Dot optimization log

## 2026-12-24 — verified isolated improvements

- Baseline: `51dfa1798c6a4efd54a8d553c58aa85cdd5e6333` (main; isolated optimization branch).
- Changes: 两个已复现的访客体验问题已修复并在全新副本复验：中英文切换可跨刷新保留，存储禁用时仍能使用；操作系统启用减少动态效果时，页面关闭平滑滚动、首屏动画与悬停位移。不调整个人介绍、项目陈述、线上配置、CI 或生产依赖。新增 5 个不访问外网的浏览器回归测试，只新增 devDependency playwright-core。7 个开放 PR 已筛查，其中 #13 修改对比度及中文无障碍标签，#12 涉及 PR 检查，均未重复。
- Verification in Dot cloud:
  - The baseline has no test script. All 30 tracked files cloned; the clone matched the exact main SHA. npm ci --ignore-scripts --no-audit --fund=false, npm run lint, and npm run build (tsc -b && vite build) all passed before changes.
  - Ran five end-to-end checks for the added test harness against the unmodified application: 3 passed and 2 failed as expected. Reloading after switching to Chinese returned en instead of zh-CN. With OS reduced motion enabled, computed styles were scroll=smooth, hero=rise, terminal=floatIn, and project transitions 0.18s.
  - After the fixes: npm run lint passed; npm test rebuilt the production app and executed all five tests successfully. Synthetic checks cover locale retention in both directions, invalid stored preference, inaccessible storage, reduced motion with hover, and no preference. The browser only received local dist files fulfilled in memory; no requests reached the live site or font host.
  - Independently repeated from a new complete source snapshot using npm ci --offline --ignore-scripts --no-audit --fund=false: clean install (154 packages), npm run lint, npm test (build plus 5/5 Chromium tests), and node --check tests/visitor-preferences.test.mjs all passed. git diff --check passed in the reviewed checkout.
  - Execution used Node 24.24.0, npm 11.21.3, Chromium 158.0.8127.0 (CHROMIUM_PATH), and playwright-core 1.66.1. The repository's hosted Node 22 workflow was not invoked. No deployed-site, other browser engine, or live-account test was run.
- Next: review the isolated diff, avoid overlapping open PRs, and investigate only reproducible remaining issues using local synthetic inputs. No main update, deployment, release, CI edit or deletion.

## 2026-12-25 — Layout and accessible link labels
- Replaced overlapping hero positioning with responsive grid; long text wraps on narrow screens.
- Added distinct accessible names for service links in both languages.
- Verification: npm ci (offline), lint, production build, 11/11 browser tests (six new regressions), 28 layout observations, syntax and diff checks passed. PR #13 patch remains applicable; dependencies and deployment unchanged. Chromium only.

## 2026-12-25 — Make GitHub Pages publication manual
- Pushing to `main` still installs dependencies and builds the site; only a manual `workflow_dispatch` can configure Pages, upload its artifact, and enter the `github-pages` deployment job. Existing action pins, permissions and protection are untouched.
- To release intentionally: Actions → Deploy GitHub Pages → Run workflow → choose `main`. No release was triggered to test this policy.
- Verification: actionlint 1.7.12; six local event/build scenarios; compatibility with workflow-update PRs #8 and #9 in both orders; unchanged app lint, production build and 11/11 offline Chromium tests on the original and candidate. The workflow does not run on `pull_request`.

## 2026-12-25 — Visible language-switch labels in accessible names
- The language button's accessible name starts with its actual caption (`中文` or `EN`) and keeps its localized explanation. Captions, profile content and the manual-only Pages workflow are unchanged.
- Revalidated on gated main `951a540b299e495b8edbbdbed12884633b570372`: original lint/build and all 11 browser tests passed; the two added tests failed specifically because their accessible names lacked the visible captions. With the one-line fix, lint, TypeScript/Vite build, syntax check and 13/13 offline Chromium tests passed, including Enter activation and retained keyboard focus.
- PR #13 remains compatible in both patch orders; the combined local build and all 13 browser tests also passed. No live website, deployment, speech-input device or hosted CI was invoked for this candidate.
