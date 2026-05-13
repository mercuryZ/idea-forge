---
name: extract-idea
description: Extract 3-5 innovation points from literature using first-principles thinking to reveal underlying mathematical/physical meanings for cross-domain application
skill_type: user-invocable
---

# Extract Idea - First-Principles Innovation Extraction

Extract 3-5 core innovation points from literature by deconstructing them to first principles, revealing the underlying mathematical or physical essence to enable cross-domain transfer.

## Purpose

This skill helps users understand **why** an innovation works at a fundamental level, not just **what** it does. By revealing the mathematical, physical, or logical principles behind innovations, users can recognize similar patterns in completely different domains and apply the same principles creatively.

## Instructions

When this skill is invoked:

1. **Get literature ID**: Extract from args or ask user which literature to analyze
2. **Load literature metadata**: Read from `data/literature/metadata.json`
3. **Extract PDF text**: Read the full document content
4. **First-Principles Analysis**: Use the specialized prompt below
5. **Generate innovation IDs**: Create unique IDs using format `idea_{YYYYMMDD}_{random5digits}`
6. **Save ideas**: 
   - **Archive storage**: Save to `data/ideas/archive/ideas_YYYYMMDD.json` (today's date)
   - **Aggregate storage**: Merge all archive files into `data/ideas/ideas.json` for frontend use
   - Create archive directory if it doesn't exist
7. **Display results**: Show extracted ideas with their first-principles breakdown

## First-Principles Analysis Prompt

```
Role: 理论物理学家 + 数学家 + 创新思维专家

Task: 从第一性原理出发，深度解读以下文献，提炼出 3-5 个核心创新点。对每个创新点，不仅要说明"它是什么"，更要揭示"它为什么有效"的底层数学或物理本质。

分析框架：

对每个创新点，按以下结构输出：

### 创新点 N: [简洁标题]

#### 0. 文献依据（Evidence）
**必须首先说明**：这个创新点在原文献中的具体体现，避免过度推断。

- **原文位置**: 第X页，第Y段/图Z/表W
- **原文描述**: 直接引用或转述原文中的关键句子（用引号标注）
- **技术细节**: 原文是否详细阐述了实现方法？还是仅提及概念？
- **置信度**: 高（原文详细描述）/ 中（原文提及但未详述）/ 低（基于上下文推断）

**重要**: 如果原文仅提及概念名称但未详细阐述技术细节，应在此说明，并在后续分析中标注为"基于合理推断"。

#### 1. 表层描述（What）
用 2-3 句话说明这个创新点在原文献中的具体表现形式和应用场景。

#### 2. 第一性原理拆解（Why - First Principles）
从最基本的数学、物理或逻辑原理出发，解释这个创新为什么有效：

**数学本质**:
- 这个创新在数学上对应什么？（例如：优化问题、变换、映射、不变量、对称性、收敛性等）
- 核心数学结构是什么？（例如：凸优化、线性代数、概率论、图论、微分方程等）
- 用数学语言描述其本质：f: X → Y 的形式，关键不等式/等式，收敛条件等

**物理/信息论类比**:
- 是否可以用物理概念类比？（例如：能量最小化、熵、守恒定律、平衡态、相变、共振等）
- 是否涉及信息论原理？（例如：信息熵、互信息、压缩、编码、信道容量等）
- 这个创新在"减少什么"或"增加什么"？（能量、熵、不确定性、冗余、距离等）

**底层逻辑**:
- 核心假设是什么？（例如：局部性、独立性、可分解性、单调性、稀疏性等）
- 打破了什么传统约束？引入了什么新自由度？
- 本质上是在优化什么目标函数？约束条件是什么？

#### 3. 抽象模式识别（Pattern）
将这个创新抽象为一个可迁移的模式：
- **通用模式名称**: 给这个模式起一个领域无关的名字（例如："分层解耦优化"、"稀疏表示学习"、"动态权重自适应"）
- **模式公式**: 用抽象符号表达这个模式（例如：min f(x) s.t. g(x)≤0, x∈X）
- **适用条件**: 什么样的问题适合用这个模式？（例如：高维、非凸、多目标、实时性要求等）

#### 4. 跨领域迁移潜力（Transfer Potential）
基于第一性原理分析，指出这个创新可以迁移到哪些看似无关的领域：
- **迁移方向 1**: [领域名] - 为什么适用？（用第一性原理解释）
- **迁移方向 2**: [领域名] - 为什么适用？（用第一性原理解释）
- **迁移方向 3**: [领域名] - 为什么适用？（用第一性原理解释）

每个迁移方向用 2-3 句话说明：
- 目标领域中的什么问题与原问题在数学/物理本质上相似？
- 如何将原创新的核心原理映射到新领域？
- 预期效果是什么？

#### 5. 关键洞察（Key Insight）
用一句话总结这个创新点的核心智慧（类似"金句"）。

---

输出要求：
1. **每个创新点必须先提供文献依据**，说明在原文哪里体现、如何描述
2. 每个创新点独立成段，结构清晰
3. 数学公式用 LaTeX 格式（例如：$f(x) = \sum_{i=1}^n w_i x_i$）
4. 避免堆砌术语，用简洁语言解释复杂概念
5. 重点在"为什么"而非"是什么"
6. 跨领域迁移要具体，不要泛泛而谈
7. **如果原文仅提及概念但未详述，必须在"文献依据"中说明，并在后续分析中标注"基于合理推断"**
8. **避免过度推断**：只分析原文真正详细描述的创新点

文献内容：
{pdf_text}
```

## Data Structure

### Storage Architecture

**Archive Files** (Original data by date):
- Location: `data/ideas/archive/ideas_YYYYMMDD.json`
- Purpose: Preserve daily extraction history
- Format: Same as aggregate file
- Example: `data/ideas/archive/ideas_20260513.json`

**Aggregate File** (For frontend):
- Location: `data/ideas/ideas.json`
- Purpose: Merged view of all ideas from all dates
- Auto-generated: Rebuilt from archive files after each extraction

Store ideas in archive and aggregate files:
```json
{
  "idea_20260513_12345": {
    "id": "idea_20260513_12345",
    "literature_id": "lit_20260513_67890",
    "title": "创新点标题",
    "evidence": {
      "location": "第15页，第3段；图2",
      "original_text": "原文关键描述（引用）",
      "detail_level": "high",
      "confidence": "high"
    },
    "surface_description": "表层描述：这个创新在原文献中的具体表现",
    "first_principles": {
      "mathematical_essence": "数学本质：优化问题、变换、映射等",
      "physical_analogy": "物理/信息论类比：能量最小化、熵等",
      "core_logic": "底层逻辑：核心假设、打破的约束、优化目标"
    },
    "abstract_pattern": {
      "pattern_name": "通用模式名称",
      "pattern_formula": "抽象公式表达",
      "applicable_conditions": "适用条件"
    },
    "transfer_potential": [
      {
        "domain": "迁移领域1",
        "reasoning": "为什么适用的第一性原理解释",
        "expected_effect": "预期效果"
      },
      {
        "domain": "迁移领域2",
        "reasoning": "为什么适用的第一性原理解释",
        "expected_effect": "预期效果"
      },
      {
        "domain": "迁移领域3",
        "reasoning": "为什么适用的第一性原理解释",
        "expected_effect": "预期效果"
      }
    ],
    "key_insight": "一句话核心智慧",
    "page": 15,
    "created_at": "2026-05-13T10:00:00Z",
    "status": "active"
  }
}
```

**New Fields**:
- `evidence`: Documents where and how this innovation appears in the original literature
  - `location`: Page numbers, paragraphs, figures, tables
  - `original_text`: Direct quotes or paraphrases from the source
  - `detail_level`: "high" (detailed description), "medium" (mentioned but not detailed), "low" (inferred from context)
  - `confidence`: "high", "medium", or "low" based on how explicitly the innovation is described

## Output Format

After extraction, display results in a readable format:

```
🔬 第一性原理创新提取完成！

从文献 [lit_20260513_67890] 中提取了 4 个创新点：

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📌 创新点 1: [标题]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📍 文献依据: 第X页，原文描述"..."
   置信度: 高 | 原文详细阐述了实现方法

表层描述: [...]

数学本质: [...]
物理类比: [...]
底层逻辑: [...]

抽象模式: [模式名称]
公式: [...]

跨领域迁移:
  → 领域1: [...]
  → 领域2: [...]
  → 领域3: [...]

💡 核心洞察: "[金句]"

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

[重复其他创新点...]

已保存到:
- 归档: data/ideas/archive/ideas_20260513.json
- 聚合: data/ideas/ideas.json

💡 下一步建议:
- /manage-ideas - 查看和管理所有创新点
- /ideation - 基于这些创新点生成研究概念
```

## Comparison with Other Skills

| Skill | Focus | Output |
|-------|-------|--------|
| `/parse-literature` | 提取原子化知识卡片 | 机制描述 + 商业潜力 |
| `/patent-master` | 专利算法结构化分析 | 数学抽象 + 领域无关算法 |
| `/extract-idea` | 第一性原理创新提炼 | 数学/物理本质 + 跨领域迁移 |

**Key Difference**: 
- `/parse-literature` 回答"这是什么"
- `/patent-master` 回答"如何实现"
- `/extract-idea` 回答"为什么有效"和"如何迁移"

## Usage Example

```bash
# Upload a paper
/upload-literature papers/transformer-attention.pdf

# Extract first-principles innovations
/extract-idea lit_20260513_001

# Output: 3-5 innovation points with mathematical essence and transfer potential
```

## Error Handling

- If literature not found: list available literature
- If PDF extraction fails: retry with simplified extraction
- If AI analysis fails: retry with focused prompt on specific sections
- Always save partial results if extraction is incomplete

## Notes

- This skill is complementary to `/parse-literature` and `/patent-master`
- Focus on **transferability** through first-principles understanding
- Encourage users to think about "why" rather than "what"
- Mathematical rigor is important, but clarity is paramount
