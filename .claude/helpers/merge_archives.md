# Archive Merge Helper

This document describes how to merge archive files into aggregate files for frontend consumption.

## Purpose

The project uses a dual-storage architecture:
- **Archive files**: Daily snapshots (`cards_YYYYMMDD.json`, `ideas_YYYYMMDD.json`) preserving extraction history
- **Aggregate files**: Merged views (`cards.json`, `ideas.json`) for frontend display

## Merge Logic

### For Cards

```javascript
// Pseudocode for merging cards
function mergeCardsArchives() {
  const archiveDir = 'data/cards/archive/';
  const outputFile = 'data/cards/cards.json';
  
  // Read all archive files
  const archiveFiles = glob(archiveDir + 'cards_*.json');
  
  // Merge all cards into one object
  const mergedCards = {};
  for (const file of archiveFiles) {
    const data = JSON.parse(readFile(file));
    Object.assign(mergedCards, data);
  }
  
  // Write to aggregate file
  writeFile(outputFile, JSON.stringify(mergedCards, null, 2));
}
```

### For Ideas

```javascript
// Pseudocode for merging ideas
function mergeIdeasArchives() {
  const archiveDir = 'data/ideas/archive/';
  const outputFile = 'data/ideas/ideas.json';
  
  // Read all archive files
  const archiveFiles = glob(archiveDir + 'ideas_*.json');
  
  // Merge all ideas into one object
  const mergedIdeas = {};
  for (const file of archiveFiles) {
    const data = JSON.parse(readFile(file));
    Object.assign(mergedIdeas, data);
  }
  
  // Write to aggregate file
  writeFile(outputFile, JSON.stringify(mergedIdeas, null, 2));
}
```

## When to Merge

Merge operations should happen:
1. **After each extraction**: When `/parse-literature` or `/extract-idea` completes
2. **On demand**: When user requests a manual rebuild
3. **On startup**: Optional integrity check

## Bash Implementation

```bash
#!/bin/bash
# Merge cards archives
echo "Merging cards archives..."
jq -s 'reduce .[] as $item ({}; . + $item)' data/cards/archive/cards_*.json > data/cards/cards.json

# Merge ideas archives
echo "Merging ideas archives..."
jq -s 'reduce .[] as $item ({}; . + $item)' data/ideas/archive/ideas_*.json > data/ideas/ideas.json

echo "Merge complete!"
```

## Conflict Resolution

If the same ID appears in multiple archive files:
- **Strategy**: Last write wins (later date overwrites earlier date)
- **Rationale**: Assumes updates/corrections happen over time
- **Alternative**: Keep earliest version (preserve original extraction)

## Archive Cleanup

Archive files should be:
- **Retained**: For historical tracking and data recovery
- **Backed up**: Periodically to external storage
- **Never deleted**: Unless explicitly requested by user

## Manual Merge Command

Users can manually trigger a merge:
```bash
# Using jq (if available)
jq -s 'reduce .[] as $item ({}; . + $item)' data/cards/archive/cards_*.json > data/cards/cards.json
jq -s 'reduce .[] as $item ({}; . + $item)' data/ideas/archive/ideas_*.json > data/ideas/ideas.json

# Or ask Claude to rebuild
# "Please rebuild the aggregate cards.json and ideas.json from archives"
```

## Implementation in Skills

When implementing in `/parse-literature` or `/extract-idea`:

1. **Save to archive**:
   ```javascript
   const today = new Date().toISOString().slice(0, 10).replace(/-/g, '');
   const archiveFile = `data/cards/archive/cards_${today}.json`;
   
   // Load existing archive for today (if exists)
   let todayCards = {};
   if (fileExists(archiveFile)) {
     todayCards = JSON.parse(readFile(archiveFile));
   }
   
   // Add new cards
   Object.assign(todayCards, newCards);
   
   // Save to archive
   writeFile(archiveFile, JSON.stringify(todayCards, null, 2));
   ```

2. **Rebuild aggregate**:
   ```javascript
   // Read all archives
   const archiveFiles = glob('data/cards/archive/cards_*.json');
   const allCards = {};
   
   for (const file of archiveFiles.sort()) {
     const data = JSON.parse(readFile(file));
     Object.assign(allCards, data);
   }
   
   // Write aggregate
   writeFile('data/cards/cards.json', JSON.stringify(allCards, null, 2));
   ```

## Benefits

1. **Data versioning**: Track when each card/idea was extracted
2. **Recovery**: Restore from specific dates if needed
3. **Audit trail**: See extraction history over time
4. **Incremental backup**: Only backup new daily archives
5. **Performance**: Frontend loads single aggregate file
