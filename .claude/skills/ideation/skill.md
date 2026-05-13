---
name: ideation
description: Generate innovative research concepts for patents and publications by combining your knowledge cards with AI
skill_type: user-invocable
---

# Ideation - Spark Innovation

Use RAG (Retrieval-Augmented Generation) to combine your knowledge base with AI to generate innovative research concepts suitable for patent filing or academic publication.

## Instructions

When this skill is invoked:

1. **Check knowledge base**: Ensure cards exist in `data/cards/cards.json`
2. **Get user prompt**: 
   - If provided in args, use it
   - Otherwise, ask user for their research direction or innovation goal
   - Offer quick templates:
     - "I want to improve [existing technology] by combining [domain A] and [domain B]"
     - "Find novel applications of [technology] in [new field]"
     - "Solve [technical problem] using cross-domain approaches"
     - "Discover patentable innovations in [research area]"

3. **Vectorize prompt**: 
   - Create embedding for user's prompt
   - (For MVP: use simple keyword matching as fallback)

4. **Retrieve relevant cards** (RAG):
   - Calculate similarity between prompt and all cards
   - Retrieve Top-5 most relevant cards
   - Similarity threshold: ≥ 0.5
   - If no cards meet threshold, warn user and use general AI

5. **Generate concept** - Use this prompt:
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

6. **Stream output**: Display AI response with typing effect

7. **Show references**: 
   - List which cards were used
   - Show relevance scores
   - Provide links to view full card details

8. **Save concept** (optional):
   - Ask if user wants to save this concept
   - Store in `data/concepts/concepts.json`
   - Link to source cards

9. **Suggest next steps**:
   - `/iterate-idea {concept_id}` - Refine this concept
   - `/ideation` - Generate another concept
   - `/manage-cards` - Review source cards

## Data Structure

Store generated concepts in `data/concepts/concepts.json`:
```json
{
  "concept_20260513_11111": {
    "id": "concept_20260513_11111",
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
    "referenced_cards": ["card_20260513_67890", "card_20260513_67891"],
    "created_at": "2026-05-13T11:00:00Z",
    "current_version": 1,
    "iterations": []
  }
}
```

## Fallback Strategy

If vector search returns no relevant cards (similarity < 0.5):
- Display warning: "Your knowledge base has no strongly related technology. Below is general AI analysis. Consider uploading more relevant literature."
- Generate concept using general AI knowledge only
- Suggest relevant research domains to explore

## Error Handling

- If no cards in knowledge base: guide user to `/parse-literature` first
- If prompt too vague: ask clarifying questions
- If AI generation fails: retry with simplified prompt
