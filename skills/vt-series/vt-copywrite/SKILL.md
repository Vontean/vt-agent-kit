---
name: vt-copywrite
description: Review UX copy, labels, microcopy, empty/error/success messages, onboarding language, decision-support text, terminology, and whether users can form the right mental model quickly. Use when the user asks if wording is clear, whether users will understand a feature, how to explain a product concept, or how copy affects interaction decisions.
---

# 文案评审

用清晰的语言帮助用户理解、决策和行动。

## 什么是好文案

好文案 = **清晰 > 创意** · **以用户为中心 > 以产品为中心** · **情境适配 > 一成不变** · **一致性 > 灵活性**

好的产品文案让用户：**理解**当前在做什么 → **决策**时有足够信息 → **行动**时知道下一步。

## 七大核心原则

> 详见 `references/copywriting-principles.md`，含每条原则的来源出处、好/坏示例对照、操作指南。

1. **用户至上**——说用户的语言，不说系统的语言（不说"新增用户实体"，说"添加成员"）
2. **清晰简洁**——每个词都有存在的理由，删掉无用词，但也不为极简牺牲可理解性。清晰 > 短。
3. **具体动词**——CTA 用动词描述结果而非操作（不说"提交"，说"发送邀请"）
4. **情境适配**——Voice 不变，Tone 随场景调整（出错时直接，成功时轻快）
5. **术语一致**——同一个概念全程用同一个名字（别在三个页面叫三个名字）
6. **逐步披露**——只给用户当下需要的信息（细节在需要时展示）
7. **主动正面**——告诉用户能做什么，而非不能做什么（"支持 PNG、JPG 格式"而非"不支持 BMP"）

## 评审流程

> 逐场景详细守则见 `references/scene-guidelines.md`（12 个场景的结构公式 + 好/坏示例）。
> 逐项检查清单见 `references/copy-mental-model-rubric.md`（心智模型 + 12 场景的 checkbox 评审量表，评审时对照打勾）。

1. 找出用户在这个界面上最需要理解的一件事
2. 检查标签和按钮是否用了用户的语言——以及是否和其他页面一致
3. 检查术语：同一概念是否全程用同一个名字？
4. 检查反馈态：错误/成功/空状态是否有"原因 + 行动"？
5. 检查辅助文案：是在帮助用户，还是在为不清不楚的设计道歉？
6. 最后把所有文案连起来读——像不像同一个人说的话？

## 常见失败模式

- 标签照搬数据库字段名（"用户实体""事务状态"）
- 用长段帮助文案弥补不清晰的信息结构
- 错误信息指责用户（"你输入有误"）
- 空状态当作"什么都没有"而非"从这里开始"
- CTA 在不同场景都用一个词（"提交""确定"）
- 不同页面用不同名字指同一个对象
- 成功提示用空洞的"操作成功"

## 输出格式

### 普通评审

```text
理解判断：
可能困惑的术语：
有效的文案：
需要改的文案：
建议措辞：
```

### 多场景批量评审

```text
整体评价：
逐场景问题：
  - [场景]：[问题] → [建议]
需要统一术语的：
优先修复：
```
