---
name: manage-cards
description: View, search, edit, and organize atomic innovation cards
skill_type: user-invocable
---

# Manage Cards

Manage your knowledge base of atomic innovation cards.

## Instructions

When this skill is invoked with no args, show the main menu:

### Main Menu Options:
1. **List all cards** - Show all cards in the knowledge base
2. **Search cards** - Search by keyword or tag
3. **View card details** - Show full details of a specific card
4. **Edit card** - Modify card content
5. **Delete card** - Remove a card from the knowledge base
6. **Tag management** - View and organize tags
7. **Statistics** - Show knowledge base stats

### Commands:

#### List All Cards
- Read from `data/cards/cards.json`
- Display in a table format:
  - ID | Title | Tags | Source | Created
- Sort by creation date (newest first)

#### Search Cards
- Ask for search query
- Search in: title, mechanism, tags
- Display matching cards with relevance score

#### View Card Details
- Ask for card ID
- Display full card information:
  - Title
  - Mechanism (full text)
  - Tags
  - Source literature and page number
  - Commercial potential
  - Created date
  - Link to source PDF

#### Edit Card
- Ask for card ID
- Show current content
- Ask what to edit: title, mechanism, tags, or commercial_potential
- Update `data/cards/cards.json`
- Invalidate embedding (set to null) so it will be regenerated

#### Delete Card
- Ask for card ID
- Show card details
- Confirm deletion
- Remove from `data/cards/cards.json`

#### Tag Management
- List all unique tags with count
- Allow filtering cards by tag
- Suggest tag consolidation if similar tags exist

#### Statistics
- Total cards count
- Total literature parsed
- Most common tags
- Cards per literature
- Recent activity

## Data Operations

All operations modify `data/cards/cards.json` and maintain data integrity.

## Error Handling

- If no cards exist: suggest running `/parse-literature` first
- If card ID not found: list available cards
- Always confirm destructive operations (delete, bulk edit)
