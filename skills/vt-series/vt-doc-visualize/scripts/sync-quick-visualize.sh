#!/usr/bin/env bash
# 维护用：从本机 quick-visualize 技能同步渲染器到 engine/vendor，随后重建文档时图表快照会自动失效重绘。
set -euo pipefail
SRC="${1:-$HOME/.codex/skills/quick-visualize}"
DEST="$(dirname "$0")/../engine/vendor/quick-visualize"
[ -f "$SRC/scripts/render.py" ] || { echo "未找到 $SRC/scripts/render.py"; exit 1; }
rm -rf "$DEST" && mkdir -p "$DEST"
rsync -a --exclude __pycache__ "$SRC/scripts" "$SRC/assets" "$DEST/"
echo "已同步：$SRC → $DEST"
