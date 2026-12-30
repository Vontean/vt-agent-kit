# Mode A · 决策留痕（Decision Log）

用于长周期、多阶段或无人值守任务，维护一份单一权威的 TSV 决策日志，方便人工事后 1 分钟审计与跨会话接力。

## 1. 文件位置与格式

- **默认路径**：工作目录下 `decisions.tsv`（多任务并行时用 `.audit/<task-slug>.tsv`），默认保持本地不提交；仅当 PR 评审需要审计轨迹时随 PR 提交。
- **表头模板**：[`decision-log-template.tsv`](decision-log-template.tsv)（6 列，每行严格单行无换行）：
  - `ts`：ISO8601 时间戳
  - `phase`：阶段或工作流名称（新对话续写已有日志时首行填 `start`）
  - `decision`：做了什么选择或动作（一句话）
  - `why`：平实原因（不说黑话标签）
  - `evidence`：可核查的证据指针（commit SHA、PR 号、`file:line`、截图或产物路径）
  - `result`：可验证结果（如 `tests green`、`reverted`、`INCONCLUSIVE`、`open`）

## 2. 追加记录规范

优先使用同目录下的辅助脚本追加（自动补时间戳、写表头、清洗制表符与公式注入前缀）：
```sh
<skill dir>/scripts/log.sh <logfile> <phase> <decision> <why> <evidence> <result>
```

**什么该记**：关键分叉选择、带验证结果的单元完成、回滚/转向及其触发原因、阻塞项、修复门禁、循环迭代每轮一行。跳过琐碎且不言自明的小步。

**追加即不可变（Append-only）**：发现先前判断有误时追加新行覆盖说明，保留历史行不做篡改或删除。

## 3. 交接前自检与交叉复核

任务结束交回给用户前：
1. **核对证据真实性**：抽查本轮新增的每一行，确认 `evidence` 路径/commit 真实存在，未遗漏关键转向或废弃方案。
2. **高风险长任务交叉审视**：若任务复杂且无人值守运行，可派一个只读子代理（优先不同模型）通读 `decisions.tsv` 与关键产物，在回复末尾附上简短 `Attention` 风险提示（指出弱证据决策、跳过验收或隐含范围蔓延；无风险则写 `No flags`）。

**完成标准**：本轮所有关键决策、转向与验证结果均已按 6 列单行格式落入 `decisions.tsv`，且每条 `evidence` 指针均可直接核查。
