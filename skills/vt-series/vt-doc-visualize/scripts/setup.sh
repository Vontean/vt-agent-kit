#!/usr/bin/env bash
# 首次安装或更新技能后运行：安装引擎依赖与 Mermaid 预渲染用的 Chromium。
set -euo pipefail
cd "$(dirname "$0")/../engine"
command -v node >/dev/null || { echo "需要 Node.js 18+"; exit 1; }
command -v python3 >/dev/null || { echo "需要 Python 3（quick-visualize 渲染器）"; exit 1; }
npm ci --no-audit --no-fund
npx playwright install chromium
npm test
echo "VT Doc 引擎已就绪。"
