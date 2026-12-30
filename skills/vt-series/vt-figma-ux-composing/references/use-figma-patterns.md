# Reliable `use_figma` Patterns for UX Composing

## 1. Preserving User Edits Before Mutating

When a `WorkSpace` already exists:
1. Run a read-only `use_figma` inventory first returning every child's `id`, `name`, `type`, `x`, `y`, `width`, `height`, and Annotation/Scenario texts.
2. Patch only target lanes or append below/beside untouched lanes. Never delete and recreate the entire `WorkSpace` once the user has edited nodes inside it.
3. Re-compute `maxContentRight` across all non-bar children before resizing Scenario bars so user-added frames on the right remain inside the bars.

## 2. Font Loading & `Noto Sans SC` Annotations

Local macOS fonts (such as `Alibaba PuHuiTi 2.0` or `SF Pro`) may be unavailable in the cloud `use_figma` sandbox and throw on mutation:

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

For `UX Annotation 交互描述`, assign `boldFont` (`Noto Sans SC Bold`) to title (`ts[0]`) and `regularFont` (`Noto Sans SC Regular`) to body (`ts[1]`).

## 3. Mutating Text Inside Nested Component Instances

Many TP Design components (`Header`, `Fixed Toast`, `List`, `UX Annotation`) bind visible strings via `componentProperties`. Changing nested `TEXT.characters` alone can leave bound properties unchanged:

1. **Inspect and patch `inst.componentProperties` first** for every nested `INSTANCE` (loading all fonts inside `inst` before calling `inst.setProperties(patch)`).
2. **Fall back to direct `TEXT` node mutation** for overridden/unbound text (e.g., `Alert` titles/buttons overridden inline).
3. Filter visible text layers (`t.visible`) when cloning screens so hidden placeholder strings are never corrupted.

## 4. `Trigger` Variant Ordering & Sizing

When configuring `Trigger`:
1. Call `tr.setProperties({ "样式": "Default", "显示跳转流程": ..., "显示条件": ... })` **first** (switching variants resets internal sub-layers).
2. Call `tr.resize(width, tr.height)` next.
3. Load fonts on newly revealed `TEXT` nodes (`n.visible === true`), then write wrapped text (`\n`).
4. Note: `Trigger` renders `[dot]──[black capsule]──▶ [condition text]`. Both left and right orange line segments shrink if `width` is tight; keep `label-only >= 236px` and `label+condition >= 356px`.

## 5. Transparent Auto-Layout & Native Annotations

- Newly created `figma.createAutoLayout()` frames default to a white solid fill; set `frame.fills = []` explicitly when wrapping cards or layout groups.
- When replacing legacy Figma native `annotations` with `UX Annotation` cards, clear `node.annotations = []` if present so old markers do not clutter dev inspection.
