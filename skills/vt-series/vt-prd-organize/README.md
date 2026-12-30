# vt-prd-organize

把一个需求散落的原始材料（PRD、群聊、邮件、会议纪要、截图）整理成交互设计师开工前需要的**设计简报** `brief.md`，以及一份可以直接发到群里的**待问清单** `questions.md`。

简报回答三件事：做什么、哪些已定、哪些还要问人。每条结论都标出处（`〔S2 11/25 Frank〕`）和状态（`【已定】` / `【待定】` / `【推断】`），忠实呈现来源之间的冲突而非替你决定。需要分享成网页时，可将产出的 `brief.md` 交给 [vt-doc-visualize](https://github.com/Vontean/vt-doc-visualize) 渲染。

## 快速开始

仅需 Python 3，无第三方依赖。将仓库克隆到所用 Agent 工具的技能目录（多个工具可通过软链接共享同一份）：

```bash
git clone https://github.com/Vontean/vt-prd-organize.git <skills-dir>/vt-prd-organize
```

更新：在技能目录执行 `git pull`。

## 使用方式

在支持 Agent Skills 的工具中贴入材料或提供文件 / 链接，说明“帮我整理这个需求”或调用 `/vt-prd-organize`。技能按 5 步完成整理：

1. 原样留存原始材料（`inputs/` 与 `assets/`）；
2. 为来源编号并逐句归档台账（`ledger.md`），显式标记冲突；
3. 按固定模板生成交互设计简报（`brief.md`）；
4. 按提问对象分组生成可直接发送的待问清单（`questions.md`）；
5. 运行校验脚本检查结构、出处与标记，并汇总高风险冲突与待问项。

## 简报结构

| # | 章节 | 必填 |
|---|---|---|
| — | 文档头、来源清单 | 必填 |
| 1 | 目标与背景 | 必填 |
| 2 | 待决策与冲突 | 必填（无冲突写“暂无冲突”） |
| 3 | 范围 | 必填 |
| 4 | 用户与场景 | 可选 |
| 5 | 流程（Happy Path / 边界异常） | 必填 |
| 6 | 页面与状态 | 必填 |
| 7 | 规则与约束 | 可选 |
| 8 | 文案清单 | 可选 |
| 9 | 参考素材 | 可选 |
| 10 | 验收与自查 | 必填 |
| 11 | 待问清单 | 必填（无则写“暂无”） |

可选章节没有内容时整章省略，后续编号顺延。完整模板与标记约定见 [references/brief-template.md](references/brief-template.md)。

## 仓库结构

- [SKILL.md](SKILL.md) — Agent 执行流程与工作约束
- [references/brief-template.md](references/brief-template.md) — 简报模板与出处/状态标记规范
- [scripts/check_brief.py](scripts/check_brief.py) — 结构、出处与状态标记检查脚本
