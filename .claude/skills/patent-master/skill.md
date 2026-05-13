---
name: patent-master
description: Deep analysis of patent literature from mathematical and computer science perspectives to extract transferable algorithmic structures
skill_type: internal
---

# Patent Master - Deep Patent Analysis

Extract core algorithms and structures from patent documents using mathematical abstraction and computer science analysis, making them transferable to other domains.

## Purpose

This skill is designed to be called by `/parse-literature` to provide deep algorithmic analysis of patent documents. It transforms domain-specific patent descriptions into domain-agnostic, mathematically rigorous algorithm specifications.

## Analysis Framework

When analyzing a patent document, follow this structured approach:

### 一、专利整体技术目标与输入输出视角

用 3–5 句话说明：
- 这项专利要解决的核心问题是什么？
- 它主要处理的输入是什么类型的数据/对象？
- 它产生的输出或结果是什么？

如果可能，用"函数式"描述：
- 用 f: X → Y 的方式说明：
  - X：输入空间（包含关键变量、数据结构类型）
  - Y：输出空间（包含关键指标、对象类型）

### 二、数学抽象与形式化描述

从数学视角，把专利中的技术方案抽象成清晰的数学或逻辑结构：

#### 关键对象与符号定义
- 列出主要的数学对象或符号（例如：向量、矩阵、图结构、集合、概率分布、状态空间、优化变量等）
- 为每个对象给出简明定义和在专利中的语义对应关系

#### 核心关系 / 约束 / 目标函数
用数学公式或准公式（用文字 + 简化符号）描述：
- 关键约束条件（例如不等式、等式约束、逻辑约束）
- 目标函数或优化准则（例如最小化损失、最大化收益、平衡多目标等）
- 指明这是：分类/回归/聚类/预测/优化/搜索/推理/控制/加密/编码/压缩/匹配 等哪类数学问题

#### 算法流程的数学化
按步骤写出算法流程的数学表达，使用序号 1, 2, 3…：
- 每一步做了什么变换？
- 使用了哪些数学运算（线性变换、非线性函数、积分/求和、概率更新、图搜索、动态规划等）？
- 若有迭代过程，说明迭代变量、停止条件和收敛/终止逻辑

### 三、计算机科学视角下的算法结构

从计算机科学角度，对专利方案进行程序化与架构化分析：

#### 输入输出数据结构
用伪代码或数据结构描述：
- 输入数据的结构（如：数组、列表、树、图、张量、键值对、JSON 结构等）
- 中间数据和状态的结构
- 输出数据结构

#### 核心算法模块拆分
将整体方案拆分为若干可复用模块/组件，每个模块说明：
- 模块名（自拟一个技术中立的名称）
- 输入参数与输出结果
- 模块内部的关键步骤（用简洁伪代码或编号列表描述）
- 指出模块之间的依赖关系和调用顺序

#### 算法复杂度与资源特征
- 从理论上估计时间复杂度和空间复杂度（用 Big-O 表示）
- 指出是否适合并行化、分布式计算或流式处理

### 四、与领域语义解耦的"领域无关版"算法

目标是把专利技术从原有应用场景中**"剥离语义外衣"**，得到可迁移的通用算法框架：

#### 去领域化重命名
- 将专利中强领域相关的名词（如"用户""车辆""医生""广告"等）统一替换成中立名称（如"实体 E""资源 R""请求 Q""事件 Ev"等）
- 保留一个对照表：原领域名词 → 中立技术名词

#### 通用问题抽象
用中立表述重新描述问题：
- "给定一组实体及其属性/关系……"
- "需要在约束 C 下，使指标 J 最大/最小……"
- 指出这个问题在其他领域中可能对应的经典问题类型（如：调度、推荐、匹配、路径规划、异常检测等）

#### 通用算法流程（伪代码）
用简洁伪代码或结构化步骤，给出一个领域无关的算法版本：
- 仅使用中立数据结构名和变量名
- 保持逻辑完整，使开发者可以据此在任意领域实现

### 五、潜在跨领域应用场景举例（概念级）

在不过分依赖具体专利领域的前提下，给出若干潜在迁移方向：
- 列出 3–5 个不同学科/行业中可以套用该算法结构的典型场景
- 对每个场景，用 2–3 句话说明：
  - 输入对象如何对应到中立抽象中的"实体/资源/请求"
  - 输出或目标如何对应到抽象中的"指标/优化目标"

### 六、输出格式要求

- 使用分级标题与小节（一级、二级标题），结构清晰
- 数学内容可用 LaTeX 风格公式（例如 $x_i$, $f(x)$, $\sum$）
- 伪代码保持简洁、说明性，不依赖具体编程语言语法
- 避免直接复制长段专利原文，用自己的归纳和抽象表达
- 保持技术中立，不做法律解读或侵权判断，仅聚焦算法和结构抽象
- 不确定的地方请标记为"【推测】"并简要说明推理依据

## Integration with parse-literature

When `/parse-literature` encounters a patent document (detected by filename patterns like "CN*.pdf", "US*.pdf", or keywords like "专利", "patent"), it should:

1. Extract the full text from the patent PDF
2. Call this `patent-master` skill with the patent text
3. Use the structured analysis output to generate innovation cards with enhanced depth
4. Store both the standard card format AND the detailed patent analysis

## Output Structure

The analysis should be stored in an extended card format:

```json
{
  "card_id": {
    "id": "card_20260513_12345",
    "literature_id": "lit_20260513_67890",
    "title": "Algorithm Title (domain-agnostic)",
    "mechanism": "Brief summary of the core algorithm",
    "page": 1,
    "tags": ["optimization", "graph-algorithm", "scheduling"],
    "commercial_potential": "Cross-domain application potential",
    "created_at": "2026-05-13T10:00:00Z",
    "embedding": null,
    "status": "active",
    "patent_analysis": {
      "technical_goal": "Function-style description: f: X → Y",
      "mathematical_abstraction": {
        "key_objects": "Mathematical objects and symbols",
        "constraints_objectives": "Constraints and objective functions",
        "algorithm_flow": "Step-by-step mathematical description"
      },
      "cs_structure": {
        "data_structures": "Input/output/intermediate structures",
        "modules": "Decomposed algorithm modules",
        "complexity": "Time and space complexity"
      },
      "domain_agnostic_version": {
        "terminology_mapping": "Domain-specific → neutral terms",
        "abstract_problem": "Generic problem formulation",
        "pseudocode": "Domain-agnostic algorithm"
      },
      "cross_domain_applications": [
        "Application scenario 1",
        "Application scenario 2",
        "Application scenario 3"
      ]
    }
  }
}
```

## Usage Example

```
# Called internally by parse-literature
patent_text = extract_pdf_text("CN122026528A.pdf")
analysis = patent_master.analyze(patent_text)
card = create_card_with_patent_analysis(analysis)
```

## Notes

- This is an **internal skill** - not directly invoked by users
- Designed for deep analysis, not quick extraction
- Focus on algorithmic transferability and mathematical rigor
- Preserve the original domain context while creating domain-agnostic abstractions
