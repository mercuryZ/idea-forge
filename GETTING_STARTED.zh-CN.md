# Idea-Forge 入门指南

欢迎使用 **Idea-Forge** - 你的 AI 驱动创新助手，用于从研究论文中提取洞察并生成面向专利和论文的新颖研究概念！

## 快速开始工作流

### 1. 上传文献
上传 PDF 研究论文（最大 50MB，100 页）：
```
/upload-literature path/to/paper.pdf
```

### 2. 解析文献
从论文中提取 3-5 张原子化创新卡片：
```
/parse-literature <literature_id>
```
**专利文档**（如 `CN*.pdf`, `US*.pdf`）会自动获得深度算法分析。

**或提取第一性原理创新点：**
```
/extract-idea <literature_id>
```
这会揭示创新背后的数学/物理本质，便于跨领域迁移。

### 3. 管理卡片
查看、搜索、编辑或组织你的知识卡片：
```
/manage-cards
```

### 4. 生成研究概念
使用 RAG 创建创新研究创意（检索前 5 张相关卡片）：
```
/ideation
```
然后在提示时描述你的研究方向或创新目标。

### 5. 迭代和优化
根据反馈改进现有概念：
```
/iterate-idea <concept_id>
```

### 6. 导出概念
将你的概念导出为 Markdown、JSON 或 HTML：
```
/export-concept <concept_id>
```

## 可用技能

| 技能 | 描述 | 用法 |
|-------|-------------|-------|
| `/init-workspace` | 初始化工作空间结构 | 一次性设置 |
| `/upload-literature` | 上传 PDF 文件 | `/upload-literature paper.pdf` |
| `/parse-literature` | 提取创新卡片（自动检测专利） | `/parse-literature lit_001` |
| `/extract-idea` | 提取第一性原理创新点 | `/extract-idea lit_001` |
| `/manage-cards` | 管理知识卡片 | `/manage-cards` |
| `/ideation` | 生成研究概念 | `/ideation` |
| `/iterate-idea` | 优化概念 | `/iterate-idea concept_001` |
| `/export-concept` | 导出到文件 | `/export-concept concept_001` |

## 个人使用模式

这是你的个人创新助手，具有**无限解析**能力。你可以解析任意数量的论文，没有配额限制。

## 技巧和最佳实践

### 获得更好的卡片提取效果
- 上传具有明确创新点的论文（新算法、机制、材料）
- 学术论文和技术报告效果最佳
- **专利文档**（CN*.pdf, US*.pdf）会自动获得数学抽象的深度分析
- 确保 PDF 具有可读文本（非扫描图像）

### 获得更好的概念生成效果
- 构建多样化的知识库（解析来自不同领域的论文）
- 在研究方向中保持具体性
- 在提示中引用现有技术差距
- 考虑跨领域应用

### 跨领域创新
- 解析来自不相关领域的论文（例如，生物学 + 软件）
- RAG 系统将发现令人惊讶的联系
- 迭代概念以优化新颖性和可专利性
- 考虑现有技术和已有解决方案

## 数据结构

你的工作空间组织如下：
```
data/
├── literature/
│   ├── files/          # 你上传的 PDF 文件
│   └── metadata.json   # 文献跟踪
├── cards/
│   └── cards.json      # 原子化创新卡片
├── concepts/
│   └── concepts.json   # 生成的产品概念
└── users/
    └── quota.json      # 你的解析配额
```

## 示例工作流

```bash
# 1. 上传一篇关于神经网络的论文
/upload-literature papers/attention-is-all-you-need.pdf

# 2. 提取创新卡片
/parse-literature lit_20260513_001

# 3. 查看提取的卡片
/manage-cards

# 4. 生成研究概念
/ideation
# 提示："发现注意力机制在能源优化中的新应用"

# 5. 优化概念
/iterate-idea concept_20260513_001
# 反馈："聚焦可专利的权利要求并添加现有技术对比"

# 6. 导出最终概念
/export-concept concept_20260513_001
```

## 需要帮助？

- 查看 [CLAUDE.md](CLAUDE.md) 了解详细架构和约束
- 查看 [README.md](README.md) 了解项目概述
- 所有技能都内置了错误处理和指导

祝你创新愉快！
