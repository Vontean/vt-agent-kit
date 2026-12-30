#!/usr/bin/env python3
"""检查 brief.md 是否符合 references/brief-template.md 的结构与标记约定。

用法：python3 check_brief.py <brief.md>
有错误时以非零状态退出；警告不影响退出码。
"""
import re
import sys
from pathlib import Path

REQUIRED = ["来源清单", "目标与背景", "待决策与冲突", "范围", "流程", "页面与状态", "验收与自查", "待问清单"]
OPTIONAL = ["用户与场景", "规则与约束", "文案清单", "参考素材"]
# 这些章节里的每条事实都要能追溯到来源。
SOURCED = ["待决策与冲突", "范围", "页面与状态", "规则与约束", "文案清单"]
EMPTY_OK = re.compile(r"暂无")


def sections(text):
    """按二级标题切分，返回 [(标题去编号, 正文)]。"""
    parts = re.split(r"^## +", text, flags=re.M)[1:]
    out = []
    for part in parts:
        head, _, body = part.partition("\n")
        name = re.sub(r"^\d+\.\s*", "", head).strip()
        out.append((name, head.strip(), body))
    return out


def entries(body):
    """列表项与表格数据行（跳过表头和分隔行），以及代码块外的文本。"""
    rows, in_code, header_seen = [], False, False
    for line in body.splitlines():
        if line.strip().startswith("```"):
            in_code = not in_code
            continue
        if in_code:
            continue
        s = line.strip()
        if s.startswith("|"):
            if re.match(r"^\|[\s:|-]+\|$", s):
                header_seen = True
                continue
            if not header_seen:
                continue  # 表头行
            rows.append(s)
        else:
            header_seen = False
            if re.match(r"^([-*]|\d+\.)\s+", s):
                rows.append(s)
    return rows


def main(path):
    text = Path(path).read_text(encoding="utf-8")
    errors, warnings = [], []
    secs = sections(text)
    names = [n for n, _, _ in secs]

    for req in REQUIRED:
        if not any(req in n for n in names):
            errors.append(f"缺少必填章节：{req}")

    numbers = [int(m.group(1)) for _, h, _ in secs if (m := re.match(r"(\d+)\.", h))]
    if numbers and numbers != list(range(1, len(numbers) + 1)):
        errors.append(f"章节编号不连续：{numbers}（省略可选章节后需顺延编号）")

    src_body = next((b for n, _, b in secs if "来源清单" in n), "")
    defined = set(re.findall(r"^\|\s*(S\d+)\s*\|", src_body, flags=re.M))
    if not defined:
        errors.append("来源清单中没有定义来源 ID（S1、S2…）")
    used = set(re.findall(r"S\d+", " ".join(re.findall(r"〔([^〕]*)〕", text))))
    for sid in sorted(used - defined):
        errors.append(f"出处引用了未定义的来源：{sid}")
    for sid in sorted(defined - used):
        warnings.append(f"来源 {sid} 在正文中从未被引用")

    for name, head, body in secs:
        stripped = re.sub(r"\s+", "", body)
        if any(o in name for o in OPTIONAL) and not stripped:
            errors.append(f"可选章节「{head}」为空：没有内容时应整章省略")
        if any(r in name for r in REQUIRED) and not stripped:
            errors.append(f"必填章节「{head}」为空：没有内容时写明“暂无”及原因")
        if any(s in name for s in SOURCED):
            for row in entries(body):
                if EMPTY_OK.search(row):
                    continue
                if "〔" not in row and "【推断】" not in row:
                    errors.append(f"「{head}」缺少出处：{row[:60]}")
        for block in re.findall(r"```mermaid\n(.*?)```", body, flags=re.S):
            if re.search(r"<br\s*/?>", block, flags=re.I):
                errors.append(f"「{head}」的流程图节点含 <br>：请改为单行标签")

    for line in text.splitlines():
        if "【推断】" in line and "〔" in line and not re.search(r"依据|根据|因为|由于", line):
            warnings.append(f"【推断】条目建议写明推断依据：{line.strip()[:60]}")

    for w in warnings:
        print("警告：" + w)
    for e in errors:
        print("错误：" + e)
    print(f"检查完成：{len(errors)} 个错误，{len(warnings)} 个警告")
    return 1 if errors else 0


if __name__ == "__main__":
    if len(sys.argv) != 2:
        print("用法：python3 check_brief.py <brief.md>")
        sys.exit(2)
    sys.exit(main(sys.argv[1]))
