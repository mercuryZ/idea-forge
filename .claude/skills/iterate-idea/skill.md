---
name: iterate-idea
description: Refine and iterate on existing product concepts
skill_type: user-invocable
---

# Iterate Idea

Continuously refine and improve existing product concepts based on feedback or new directions.

## Instructions

When this skill is invoked:

1. **Get concept ID**: 
   - Extract from args or ask user which concept to iterate
   - If no ID provided, list recent concepts

2. **Load concept**: Read from `data/concepts/concepts.json`

3. **Show current concept**: Display the existing concept details

4. **Get iteration direction**:
   - Ask user what aspect to improve:
     - "Make it more technically feasible"
     - "Target a different user segment"
     - "Simplify the solution"
     - "Add more features"
     - "Focus on specific use case"
     - Custom feedback
   
5. **Re-retrieve cards** (if needed):
   - If direction significantly changes, re-run RAG search
   - Otherwise, use same referenced cards plus allow adding new ones

6. **Generate iteration** - Use this prompt:
   ```
   Role: Senior product strategist
   Task: Refine the following product concept based on user feedback.
   
   [ORIGINAL CONCEPT]:
   {original_concept}
   
   [REFERENCED KNOWLEDGE]:
   {cards}
   
   [USER FEEDBACK / DIRECTION]:
   {iteration_direction}
   
   Output:
   1. What changed and why
   2. Updated product concept (same structure as original)
   3. Comparison with previous version
   4. Risks and considerations
   ```

7. **Stream output**: Display refined concept with typing effect

8. **Save iteration**:
   - Add to concept's iterations array
   - Keep version history
   - Update `data/concepts/concepts.json`

9. **Show comparison**:
   - Highlight what changed from previous version
   - Show evolution path

10. **Suggest next steps**:
    - `/iterate-idea {concept_id}` - Continue iterating
    - `/ideation` - Start a new concept
    - Export to markdown for documentation

## Data Structure

Iterations are stored within the concept:
```json
{
  "concept_20260513_11111": {
    "id": "concept_20260513_11111",
    "title": "Product Name",
    "current_version": 2,
    "iterations": [
      {
        "version": 1,
        "timestamp": "2026-05-13T11:00:00Z",
        "direction": "Original concept",
        "content": {...}
      },
      {
        "version": 2,
        "timestamp": "2026-05-13T11:30:00Z",
        "direction": "Make more technically feasible",
        "content": {...},
        "changes": "Simplified architecture, focused on MVP"
      }
    ]
  }
}
```

## Features

- **Version history**: Track all iterations
- **Comparison view**: See what changed between versions
- **Rollback**: Ability to revert to previous version
- **Branch**: Create alternative versions from any iteration

## Error Handling

- If concept not found: list available concepts
- If iteration direction unclear: provide examples
- If AI struggles: suggest breaking down the feedback
