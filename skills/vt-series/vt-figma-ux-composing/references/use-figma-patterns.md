# `use_figma` 稳定施工模式

## 1. 变更前只读盘点，保护手工改动

当 `WorkSpace` 已存在时：
1. 先跑一次只读 `use_figma` 盘点脚本，输出全部子节点的 `id`、`name`、`type`、`x`、`y`、`width`、`height` 以及 `UX Annotation` / 场景条文本。
2. 仅对目标泳道打增量补丁，或在未改动泳道的下方/旁侧追加；保留用户已编辑过的既有节点，避免整区删重建。
3. 拉伸场景条前，基于全部非标题条子节点重新计算 `maxContentRight`，确保用户手工加在右侧的页面始终落在场景条内。

## 2. 字体加载与 `Noto Sans SC` 注释容错

云端 `use_figma` 沙箱可能缺少本机 macOS 字体（如 `Alibaba PuHuiTi 2.0`、`SF Pro`），直接改字会抛错，统一用回退加载函数写入：

```js
const regularFont = { family: "Noto Sans SC", style: "Regular" };
const boldFont = { family: "Noto Sans SC", style: "Bold" };
const fallbackFont = { family: "Inter", style: "Regular" };
await figma.loadFontAsync(regularFont);
await figma.loadFontAsync(boldFont);
await figma.loadFontAsync(fallbackFont);

async function safeSetText(textNode, str, targetFont = null) {
  try {
    for (const seg of textNode.getStyledTextSegments(["fontName"])) {
      try { await figma.loadFontAsync(seg.fontName); }
      catch {
        await figma.loadFontAsync(fallbackFont);
        textNode.setRangeFontName(seg.start, seg.end, fallbackFont);
      }
    }
  } catch {
    await figma.loadFontAsync(fallbackFont);
    textNode.fontName = fallbackFont;
  }
  if (targetFont) textNode.fontName = targetFont;
  textNode.characters = str;
}
```

对于 `UX Annotation 交互描述`，标题（`ts[0]`）统一设 `boldFont`（`Noto Sans SC Bold`），正文（`ts[1]`）统一设 `regularFont`（`Noto Sans SC Regular`）。

## 3. 修改嵌套组件实例内的文案

TP Design 常见组件（`Header`、`Fixed Toast`、`List`、`UX Annotation`）的可见文字多绑定在 `componentProperties` 上，单改子层 `TEXT.characters` 会被属性覆盖：

1. 对每个嵌套 `INSTANCE`，**先检查并写入 `inst.componentProperties`**（调用 `inst.setProperties(patch)` 前先加载实例内所有字体）。
2. 对未绑定属性的覆写文本（如内联修改过的 `Alert` 标题或按钮），再回退到直接修改 `TEXT` 节点。
3. 克隆页面改字时只处理可见文本层（`t.visible`），避免误改隐藏占位层。

## 4. `Trigger` 变体设置顺序与最小宽度

配置 `Trigger` 实例严格按以下顺序执行：
1. **先切变体**：调用 `tr.setProperties({ "样式": "Default", "显示跳转流程": ..., "显示条件": ... })`（切换变体会重置内部子图层）。
2. **再设宽度**：调用 `tr.resize(width, tr.height)`。
3. **最后写字**：对新显露的可见文本节点（`n.visible === true`）加载字体并写入带 `\n` 换行的文本。
4. `Trigger` 渲染结构为 `[dot]──[black capsule]──▶ [condition text]`，宽度偏紧会压缩两侧橙色线段；保持 `仅标签 >= 236px`、`标签 + 条件 >= 356px`。

## 5. 透明 Auto-Layout 与清理原生标注

- 新建 `figma.createAutoLayout()` 容器默认带白色填充，用于包裹卡片或编组时显式设置 `frame.fills = []`。
- 用 `UX Annotation` 替代旧版 Figma 原生标注后，执行 `node.annotations = []` 清空旧标记，保持开发评审视图整洁。
