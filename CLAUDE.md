# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Idea-Forge** is a personal AI innovation assistant designed for researchers and inventors. It provides high-precision parsing of long-form PDFs, extracts atomic innovation points, and generates novel research concepts through cross-domain knowledge combination using RAG (Retrieval-Augmented Generation).

**Core Value Loop**: Upload literature → Parse with AI → Extract atomic cards → Generate research concepts → Iterate and refine

**Target Use Cases**: Patent ideation, academic research direction discovery, cross-domain innovation exploration

## Architecture

### Data Structure

The project uses a file-based data architecture with JSON storage:

```
data/
├── literature/
│   ├── files/          # Uploaded PDF files (*.pdf)
│   └── metadata.json   # Literature tracking and status
├── cards/
│   ├── archive/        # Daily archives: cards_YYYYMMDD.json
│   └── cards.json      # Aggregate view (auto-generated from archives)
├── ideas/
│   ├── archive/        # Daily archives: ideas_YYYYMMDD.json
│   └── ideas.json      # Aggregate view (auto-generated from archives)
├── concepts/
│   └── concepts.json   # Generated product concepts with iterations
└── users/
    └── quota.json      # Parsing quota management
```

**Storage Architecture**:
- **Archive files** (`archive/cards_YYYYMMDD.json`, `archive/ideas_YYYYMMDD.json`): Original data by date, preserving extraction history
- **Aggregate files** (`cards.json`, `ideas.json`): Merged view of all archives, auto-rebuilt after each extraction, used by frontend
- This dual-storage approach enables data versioning and historical tracking while maintaining a simple frontend interface

### Custom Skills Workflow

The project defines 9 custom skills in `.claude/skills/` that implement the core workflow:

1. **`/init-workspace`** - Initialize directory structure and data files
2. **`/upload-literature`** - Upload and validate PDF files (≤50MB, ≤100 pages)
3. **`/parse-literature`** - Extract 3-5 atomic innovation cards using AI
   - Automatically detects patent documents and invokes `/patent-master` for deep analysis
4. **`/patent-master`** - (Internal) Deep algorithmic analysis of patent documents from mathematical and CS perspectives
5. **`/extract-idea`** - Extract 3-5 innovation points using first-principles thinking to reveal mathematical/physical essence
6. **`/manage-cards`** - View, search, edit, delete, and organize cards
7. **`/ideation`** - Generate research concepts using RAG (retrieves Top-5 relevant cards)
8. **`/iterate-idea`** - Refine existing concepts based on feedback
9. **`/export-concept`** - Export concepts to Markdown/JSON/HTML

### Key Data Schemas

**Card Structure** (`data/cards/cards.json`):
```json
{
  "lit_20260513_12345_card_1": {
    "id": "lit_20260513_12345_card_1",
    "literature_id": "lit_20260513_12345",
    "title": "Innovation Title",
    "mechanism": "Core mechanism description (max 200 words)",
    "page": 15,
    "tags": ["AI", "optimization"],
    "commercial_potential": "Business application potential",
    "created_at": "ISO8601 timestamp",
    "embedding": null,
    "status": "active",
    "is_patent": false,
    "patent_analysis": {
      "technical_goal": "Only present for patent documents",
      "mathematical_abstraction": {},
      "cs_structure": {},
      "domain_agnostic_version": {},
      "cross_domain_applications": []
    }
  }
}
```

Note: 
- Card IDs follow the format `{literature_id}_card_{N}` where N is 1, 2, 3, etc. This makes it easy to identify which cards came from which literature.
- `patent_analysis` field is only present when the card is extracted from a patent document using `/patent-master` skill.

**Concept Structure** (`data/concepts/concepts.json`):
```json
{
  "concept_id": {
    "id": "unique_id",
    "title": "Innovation Title",
    "user_prompt": "Original user input",
    "technical_problem": "Gap in existing technology",
    "novel_solution": "Cross-domain solution description",
    "key_innovation_points": [
      "Innovation point 1",
      "Innovation point 2",
      "Innovation point 3"
    ],
    "technical_implementation": "Implementation approach",
    "potential_applications": "Commercial or research value",
    "prior_art_comparison": "Differences from existing solutions",
    "next_steps": "Validation experiments and publication strategy",
    "referenced_cards": ["card_id_1", "card_id_2"],
    "created_at": "ISO8601 timestamp",
    "current_version": 1,
    "iterations": []
  }
}
```

**Quota Structure** (`data/users/quota.json`):
```json
{
  "total_quota": -1,
  "used_quota": 0,
  "remaining_quota": -1,
  "last_updated": "ISO8601 timestamp",
  "history": [],
  "note": "Personal use mode: -1 = unlimited"
}
```

## AI Prompt Engineering

### Extraction Prompt (for `/parse-literature`)

**For Patent Documents** (automatically detected by filename patterns like `CN*.pdf`, `US*.pdf`):
Delegates to `/patent-master` skill which uses a comprehensive analysis framework:

```
Role: Expert combining mathematician + computer scientist + patent engineer perspectives

Task: Abstract and extract the core algorithm and structure from patent text, making it transferable to other domains.

Output Structure:
1. Technical Goal & I/O Perspective (function-style: f: X → Y)
2. Mathematical Abstraction (objects, constraints, objective functions, algorithm flow)
3. Computer Science Structure (data structures, modules, complexity analysis)
4. Domain-Agnostic Algorithm (terminology mapping, generic problem, pseudocode)
5. Cross-Domain Applications (3-5 potential scenarios)

Format: Use LaTeX for math, structured sections, pseudocode for algorithms
Focus: Transferability, mathematical rigor, domain independence
```

**For Regular Literature**:
```
Role: Top-tier technology intelligence analyst
Task: Read the following document and extract 3-5 atomic knowledge points with the highest commercialization potential.

Constraints:
1. Focus on: new mechanisms, new algorithms, new materials
2. Each point must be independent and atomic (max 200 words)
3. Output in JSON format:
[
  {
    "title": "Innovation title",
    "mechanism": "Core mechanism description",
    "page": page_number,
    "tags": ["tag1", "tag2"],
    "commercial_potential": "Why this matters for products"
  }
]
```

### Ideation Prompt (for `/ideation`)

```
Role: Senior research strategist and innovation consultant
Task: Based on the user's [REQUIREMENT] and retrieved [REFERENCE KNOWLEDGE], generate 1 innovative research concept suitable for patent filing or academic publication.

Constraints:
1. Must explicitly explain how you combined technologies from [REFERENCE KNOWLEDGE]
2. Focus on novelty, non-obviousness, and technical contribution
3. Output structure:
   - Innovation Title (concise, descriptive)
   - Technical Problem (what gap in existing technology/research)
   - Novel Solution (how you cross-applied the retrieved technologies)
   - Key Innovation Points (3-5 bullet points of patentable/publishable claims)
   - Technical Implementation (feasibility and approach)
   - Potential Applications (commercial or research value)
   - Prior Art Comparison (how this differs from existing solutions)
   - Next Steps (experiments to validate, patent search keywords, target journals/conferences)

[REFERENCE KNOWLEDGE]:
{retrieved_cards}

[REQUIREMENT]:
{user_prompt}
```

### RAG Strategy

- **Similarity Threshold**: ≥ 0.5 (cosine similarity)
- **Retrieval Count**: Top-5 most relevant cards
- **Fallback**: If no cards meet threshold, warn user and use general AI knowledge
- **Embedding**: Cards must be vectorized for similarity search (embedding field in card schema)

## Important Constraints

### PDF Processing
- Maximum file size: 50MB
- Maximum pages: 100
- Must handle multi-column layouts correctly
- Must preserve mathematical formulas (LaTeX format: $E=mc^2$, $\begin{pmatrix}a & b \\ c & d\end{pmatrix}$)
- Extract page numbers accurately for card references

### Quota Management (Personal Use Mode)
- Personal use mode: unlimited parsing (quota = -1)
- Quota tracking is maintained for usage statistics only
- No blocking on quota exhaustion
- History tracks all parsing operations for reference

### Data Isolation
- All data is user-scoped (single-user MVP)
- Cards from one user must never appear in another user's RAG results
- Maintain strict data separation in multi-user scenarios

### Performance Requirements
- 50-page PDF parsing: ≤60 seconds end-to-end
- Ideation TTFB (first token): ≤2 seconds
- Stream AI responses with typing effect for better UX

## Development Workflow

### First-Time Setup
1. Run `/init-workspace` to create directory structure
2. Verify `data/` directories and JSON files are created
3. Quota is set to unlimited (-1) for personal use

### Typical User Flow
1. `/upload-literature <path>` - Upload a PDF paper
2. `/parse-literature <id>` - Extract innovation cards
3. `/manage-cards` - Review, edit, or organize extracted cards
4. `/ideation` - Generate research concepts using RAG
5. `/iterate-idea <concept_id>` - Refine concepts based on feedback
6. `/export-concept <concept_id>` - Export to Markdown/JSON

### Testing Validation
- **Parsing accuracy**: Test with dual-column PDFs containing complex math formulas
- **RAG recall**: With 50 diverse cards, verify Top-3 retrieval accuracy for domain-specific prompts
- **Data isolation**: Simulate concurrent users to ensure no cross-contamination

## File Handling

### When Working with JSON Data Files
- Always validate JSON structure before writing
- Use atomic writes (write to temp file, then rename) to prevent corruption
- Maintain backward compatibility when modifying schemas
- **Archive strategy**: When generating cards or ideas, save to both:
  1. Daily archive: `data/cards/archive/cards_YYYYMMDD.json` or `data/ideas/archive/ideas_YYYYMMDD.json`
  2. Aggregate file: Rebuild `cards.json` or `ideas.json` by merging all archive files
- Generate unique IDs using the following formats:
  - Literature: `lit_{YYYYMMDD}_{random5digits}` (e.g., `lit_20260513_12345`)
  - Cards: `{literature_id}_card_{N}` where N is 1, 2, 3, etc. (e.g., `lit_20260513_12345_card_1`)
  - Concepts: `concept_{YYYYMMDD}_{random5digits}` (e.g., `concept_20260513_11111`)
- Card IDs are derived from their source literature ID to maintain clear traceability

### When Processing PDFs
- Verify file exists and is readable before processing
- Check file size and page count before consuming quota
- Handle PDF parsing errors gracefully (retry with simplified extraction)
- Store original filename in metadata for user reference

## Error Handling Patterns

- **No cards in knowledge base**: Guide user to `/parse-literature` first
- **Literature not found**: List available literature IDs
- **Concept not found**: List recent concepts
- **RAG returns no results**: Warn user and suggest uploading relevant literature
- **AI generation fails**: Retry with simplified prompt, then fallback to error message

## Design Philosophy

- **Atomic knowledge**: Each card represents one independent innovation point
- **Cross-domain innovation**: Combine unrelated technologies to spark new ideas
- **Iterative refinement**: Support continuous improvement of concepts
- **User control**: Allow manual editing of AI-generated cards
- **Transparency**: Always show which cards were used in concept generation
