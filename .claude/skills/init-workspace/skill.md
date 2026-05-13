---
name: init-workspace
description: Initialize the Idea-Forge workspace with required directories and files
skill_type: user-invocable
---

# Initialize Workspace

Set up the complete Idea-Forge workspace structure and initialize data files.

## Instructions

When this skill is invoked:

1. **Create directory structure**:
   ```
   data/
   ├── literature/
   │   ├── files/          # Stores uploaded PDF files
   │   └── metadata.json   # Literature metadata
   ├── cards/
   │   └── cards.json      # Atomic innovation cards
   ├── ideas/
   │   └── ideas.json      # First-principles innovation extractions
   ├── concepts/
   │   └── concepts.json   # Generated product concepts
   └── users/
       └── quota.json      # User quota management
   ```

2. **Initialize data files**:

   **data/literature/metadata.json**:
   ```json
   {}
   ```

   **data/cards/cards.json**:
   ```json
   {}
   ```

   **data/ideas/ideas.json**:
   ```json
   {}
   ```

   **data/concepts/concepts.json**:
   ```json
   {}
   ```

   **data/users/quota.json**:
   ```json
   {
     "total_quota": -1,
     "used_quota": 0,
     "remaining_quota": -1,
     "last_updated": "2026-05-13T00:00:00Z",
     "history": [],
     "note": "Personal use mode: -1 = unlimited parsing"
   }
   ```

3. **Create .gitignore**:
   - Ignore `data/literature/files/*.pdf` (large files)
   - Keep JSON files for version control

4. **Create welcome guide**: `GETTING_STARTED.md` with:
   - Quick start workflow
   - Available skills and their usage
   - Example commands
   - Tips and best practices

5. **Verify setup**:
   - Check all directories exist
   - Check all JSON files are valid
   - Show success message with next steps

6. **Display workflow**:
   ```
   🚀 Idea-Forge Workspace Initialized!
   
   Your workflow:
   1. /upload-literature <path>     - Upload a PDF paper
   2. /parse-literature <id>        - Extract innovation cards
   3. /manage-cards                 - Review and organize cards
   4. /ideation                     - Generate product concepts
   5. /iterate-idea <concept_id>    - Refine your concepts
   
   Unlimited parsing available for personal use!
   ```

## Error Handling

- If workspace already exists: ask if user wants to reset or keep existing data
- If directory creation fails: check permissions
- Always backup existing data before reset
