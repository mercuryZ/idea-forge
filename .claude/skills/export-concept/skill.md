---
name: export-concept
description: Export product concepts to various formats (Markdown, PDF, JSON)
skill_type: user-invocable
---

# Export Concept

Export your product concepts to shareable formats.

## Instructions

When this skill is invoked:

1. **Get concept ID**: Extract from args or list available concepts

2. **Load concept**: Read from `data/concepts/concepts.json`

3. **Choose export format**:
   - Markdown (default) - for documentation
   - JSON - for data exchange
   - HTML - for presentation
   - PDF - for formal documents (if requested)

4. **Generate export**:

   ### Markdown Format:
   ```markdown
   # {Product Name}
   
   **Generated**: {timestamp}
   **Version**: {current_version}
   
   ## Pain Point Analysis
   {pain_point}
   
   ## Solution
   {solution}
   
   ## Technical Feasibility
   {technical_feasibility}
   
   ## Next Steps
   {next_steps}
   
   ## Referenced Technologies
   {list of cards with links}
   
   ## Iteration History
   {version history if multiple iterations}
   ```

5. **Save to file**:
   - Create `exports/` directory if not exists
   - Save as `exports/{concept_id}_{timestamp}.{format}` (e.g., `exports/concept_20260513_11111_20260513T120000.md`)

6. **Show export location**: Display file path and offer to open

7. **Additional options**:
   - Include referenced cards in full
   - Include source literature information
   - Generate comparison with other concepts

## Export Formats

### Markdown
- Best for documentation and collaboration
- Include links to source materials
- Easy to edit and version control

### JSON
- Complete data export
- Includes all metadata and relationships
- Useful for backup or data migration

### HTML
- Styled presentation format
- Can include embedded visualizations
- Ready for web publishing

## Error Handling

- If concept not found: list available concepts
- If export fails: check file permissions
- Always confirm before overwriting existing exports
