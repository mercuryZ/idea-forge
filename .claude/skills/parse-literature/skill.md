---
name: parse-literature
description: Parse literature and extract atomic innovation cards using AI
skill_type: user-invocable
---

# Parse Literature

Extract 3-5 atomic innovation cards from uploaded literature using AI analysis.

## Instructions

When this skill is invoked:

1. **Get literature ID**: Extract from args or ask user which literature to parse
2. **Load literature metadata**: Read from `data/literature/metadata.json`
3. **Check user quota**: 
   - Read from `data/users/quota.json`
   - If quota insufficient, warn user and stop
   - Otherwise, freeze 1 quota unit
4. **Extract text from PDF**:
   - Use appropriate tools to read PDF content
   - Handle multi-column layouts
   - Preserve formulas and special characters
   - **Detect if document is a patent**: Check filename for patterns like "CN*.pdf", "US*.pdf", or keywords like "专利", "patent" in metadata

5. **Choose analysis mode**:
   - **If patent document detected**: Call `/patent-master` skill for deep algorithmic analysis
   - **If regular literature**: Use standard extraction prompt (below)

6. **AI Analysis** - Use appropriate prompt based on document type:

   ### For Patent Documents (via /patent-master):
   See `/patent-master` skill for detailed analysis framework covering:
   - Mathematical abstraction and formalization
   - Computer science algorithm structure
   - Domain-agnostic algorithm extraction
   - Cross-domain application scenarios
   
   ### For Regular Literature:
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
   
   Document content:
   {pdf_text}
   ```
6. **Generate card IDs**: Create unique IDs based on literature ID with sequential suffixes
   - Format: `{literature_id}_card_{N}` where N is 1, 2, 3, etc.
   - Example: If literature_id is `lit_20260513_30468`, cards will be:
     - `lit_20260513_30468_card_1`
     - `lit_20260513_30468_card_2`
     - `lit_20260513_30468_card_3`
   - This makes it easy to identify which cards came from which literature

7. **Save cards**: 
   - **Archive storage**: Save to `data/cards/archive/cards_YYYYMMDD.json` (today's date)
   - **Aggregate storage**: Merge all archive files into `data/cards/cards.json` for frontend use
   - For patent documents: Include extended `patent_analysis` field with deep analysis results
   - For regular literature: Use standard card structure
   - Create archive directory if it doesn't exist

8. **Update literature status**: Mark as parsed in metadata
9. **Deduct quota**: Update `data/users/quota.json` (if quota system enabled)

10. **Display results**:
    - Show extracted cards in a readable format
    - For patent documents: Highlight the deep analysis features
    - Show remaining quota (if applicable)
    - Suggest: `/manage-cards` to review or `/ideation` to start creating

## Data Structure

### Storage Architecture

**Archive Files** (Original data by date):
- Location: `data/cards/archive/cards_YYYYMMDD.json`
- Purpose: Preserve daily extraction history
- Format: Same as aggregate file
- Example: `data/cards/archive/cards_20260513.json`

**Aggregate File** (For frontend):
- Location: `data/cards/cards.json`
- Purpose: Merged view of all cards from all dates
- Auto-generated: Rebuilt from archive files after each extraction

### Standard Card (Regular Literature)
Store cards in archive and aggregate files:
```json
{
  "lit_20260513_12345_card_1": {
    "id": "lit_20260513_12345_card_1",
    "literature_id": "lit_20260513_12345",
    "title": "Innovation Title",
    "mechanism": "Detailed mechanism description",
    "page": 15,
    "tags": ["AI", "optimization"],
    "commercial_potential": "Application potential",
    "created_at": "2026-05-13T10:30:00Z",
    "embedding": null,
    "status": "active"
  }
}
```

### Extended Card (Patent Documents)
For patent documents analyzed with `/patent-master`:
```json
{
  "lit_20260513_12345_card_1": {
    "id": "lit_20260513_12345_card_1",
    "literature_id": "lit_20260513_12345",
    "title": "Domain-Agnostic Algorithm Title",
    "mechanism": "Brief summary of core algorithm",
    "page": 1,
    "tags": ["optimization", "graph-algorithm", "scheduling"],
    "commercial_potential": "Cross-domain application potential",
    "created_at": "2026-05-13T10:30:00Z",
    "embedding": null,
    "status": "active",
    "is_patent": true,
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

## Patent Detection Logic

Detect patent documents by checking:
1. **Filename patterns**: 
   - Chinese patents: `CN*.pdf` (e.g., `CN122026528A.pdf`)
   - US patents: `US*.pdf` (e.g., `US10123456B2.pdf`)
   - European patents: `EP*.pdf`
2. **Metadata keywords**: "专利", "patent", "发明", "invention" in original filename
3. **Content indicators**: Presence of sections like "权利要求", "Claims", "Background Art"

When patent is detected, automatically invoke `/patent-master` for deep analysis.

`data/users/quota.json`:
```json
{
  "total_quota": 5,
  "used_quota": 0,
  "remaining_quota": 5,
  "last_updated": "2026-05-13T10:00:00Z"
}
```

## Error Handling

- If literature not found: list available literature
- If quota exhausted: show remaining quota and continue (personal use mode)
- If AI extraction fails: retry with simplified prompt
- If patent detection uncertain: ask user whether to use deep patent analysis
