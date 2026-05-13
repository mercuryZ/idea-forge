# Getting Started with Idea-Forge

Welcome to **Idea-Forge** - your AI-powered innovation assistant for extracting insights from research papers and generating novel research concepts for patents and publications!

## Quick Start Workflow

### 1. Upload Literature
Upload a PDF research paper (max 50MB, 100 pages):
```
/upload-literature path/to/paper.pdf
```

### 2. Parse Literature
Extract 3-5 atomic innovation cards from the paper:
```
/parse-literature <literature_id>
```

### 3. Manage Cards
View, search, edit, or organize your knowledge cards:
```
/manage-cards
```

### 4. Generate Product Concepts
Create innovative research ideas using RAG (retrieves Top-5 relevant cards):
```
/ideation
```
Then describe your research direction or innovation goal when prompted.

### 5. Iterate and Refine
Improve existing concepts based on feedback:
```
/iterate-idea <concept_id>
```

### 6. Export Concepts
Export your concepts to Markdown, JSON, or HTML:
```
/export-concept <concept_id>
```

## Available Skills

| Skill | Description | Usage |
|-------|-------------|-------|
| `/init-workspace` | Initialize workspace structure | One-time setup |
| `/upload-literature` | Upload PDF files | `/upload-literature paper.pdf` |
| `/parse-literature` | Extract innovation cards (auto-detects patents) | `/parse-literature lit_001` |
| `/extract-idea` | Extract first-principles innovations | `/extract-idea lit_001` |
| `/manage-cards` | Manage knowledge cards | `/manage-cards` |
| `/ideation` | Generate research concepts | `/ideation` |
| `/iterate-idea` | Refine concepts | `/iterate-idea concept_001` |
| `/export-concept` | Export to file | `/export-concept concept_001` |

## Personal Use Mode

This is your personal innovation assistant with **unlimited parsing**. Parse as many papers as you need without quota restrictions.

## Tips and Best Practices

### For Better Card Extraction
- Upload papers with clear innovation points (new algorithms, mechanisms, materials)
- Academic papers and technical reports work best
- **Patent documents** (CN*.pdf, US*.pdf) get automatic deep analysis with mathematical abstraction
- Ensure PDFs have readable text (not scanned images)

### For Better Concept Generation
- Build a diverse knowledge base (parse papers from different domains)
- Be specific in your research direction or technical problem
- Reference existing technology gaps in your prompts
- Think about cross-domain applications

### For Cross-Domain Innovation
- Parse papers from unrelated fields (e.g., biology + software)
- The RAG system will find surprising connections
- Iterate on concepts to refine the novelty and patentability
- Consider prior art and existing solutions

## Data Structure

Your workspace is organized as:
```
data/
├── literature/
│   ├── files/          # Your uploaded PDFs
│   └── metadata.json   # Literature tracking
├── cards/
│   └── cards.json      # Atomic innovation cards
├── concepts/
│   └── concepts.json   # Generated product concepts
└── users/
    └── quota.json      # Your parsing quota
```

## Example Workflow

```bash
# 1. Upload a paper on neural networks
/upload-literature papers/attention-is-all-you-need.pdf

# 2. Extract innovation cards
/parse-literature lit_20260513_001

# 3. Review extracted cards
/manage-cards

# 4. Generate a research concept
/ideation
# Prompt: "Discover novel applications of attention mechanism in energy optimization"

# 5. Refine the concept
/iterate-idea concept_20260513_001
# Feedback: "Focus on patentable claims and add prior art comparison"

# 6. Export the final concept
/export-concept concept_20260513_001
```

## Need Help?

- Check [CLAUDE.md](CLAUDE.md) for detailed architecture and constraints
- Review [README.md](README.md) for project overview
- All skills have built-in error handling and guidance

Happy innovating!
