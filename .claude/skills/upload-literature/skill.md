---
name: upload-literature
description: Upload and preprocess literature files (PDF) for extraction
skill_type: user-invocable
---

# Upload Literature

Upload a PDF literature file and prepare it for extraction.

## Instructions

When this skill is invoked:

1. **Check for file path**: Ask the user to provide the PDF file path if not already provided in the args
2. **Validate the file**:
   - Check file exists and is readable
   - Verify it's a PDF file
   - Check file size (should be ≤ 50MB)
   - Estimate page count if possible
3. **Create literature metadata**:
   - Generate a unique ID: `lit_{YYYYMMDD}_{random5digits}` (e.g., `lit_20260513_12345`)
   - Extract filename and basic metadata
   - Record upload timestamp
   - Save metadata to `data/literature/metadata.json`
4. **Copy to working directory**:
   - Copy the PDF to `data/literature/files/{id}.pdf`
5. **Report status**:
   - Show file info (name, size, estimated pages)
   - Show the literature ID
   - Suggest next step: `/parse-literature {id}`

## Data Structure

Store literature metadata in `data/literature/metadata.json`:
```json
{
  "lit_20260513_12345": {
    "id": "lit_20260513_12345",
    "original_filename": "paper.pdf",
    "file_path": "data/literature/files/lit_20260513_12345.pdf",
    "upload_time": "2026-05-13T10:00:00Z",
    "file_size_mb": 5.2,
    "estimated_pages": 20,
    "status": "uploaded",
    "parsed": false
  }
}
```

## Error Handling

- If file doesn't exist: prompt user for correct path
- If file too large: suggest splitting or compression
- If not a PDF: reject and ask for PDF format
