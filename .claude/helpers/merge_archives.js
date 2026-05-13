#!/usr/bin/env node
/**
 * Merge Archive Helper Script
 *
 * Merges daily archive files into aggregate files for frontend consumption.
 * Usage: node merge_archives.js [cards|ideas|all]
 */

const fs = require('fs');
const path = require('path');

function mergeArchives(type) {
  const archiveDir = path.join(__dirname, '..', '..', 'data', type, 'archive');
  const outputFile = path.join(__dirname, '..', '..', 'data', type, `${type}.json`);

  console.log(`\n📦 Merging ${type} archives...`);

  // Check if archive directory exists
  if (!fs.existsSync(archiveDir)) {
    console.log(`⚠️  Archive directory not found: ${archiveDir}`);
    return;
  }

  // Read all archive files
  const files = fs.readdirSync(archiveDir)
    .filter(f => f.startsWith(`${type}_`) && f.endsWith('.json'))
    .sort(); // Sort by date (YYYYMMDD in filename)

  if (files.length === 0) {
    console.log(`⚠️  No archive files found in ${archiveDir}`);
    return;
  }

  console.log(`   Found ${files.length} archive file(s):`);
  files.forEach(f => console.log(`   - ${f}`));

  // Merge all archives
  const merged = {};
  let totalItems = 0;

  for (const file of files) {
    const filePath = path.join(archiveDir, file);
    try {
      const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
      const itemCount = Object.keys(data).length;
      console.log(`   ✓ ${file}: ${itemCount} items`);

      // Merge (later dates overwrite earlier dates)
      Object.assign(merged, data);
      totalItems += itemCount;
    } catch (err) {
      console.error(`   ✗ Error reading ${file}:`, err.message);
    }
  }

  // Write aggregate file
  fs.writeFileSync(outputFile, JSON.stringify(merged, null, 2), 'utf8');

  const uniqueCount = Object.keys(merged).length;
  console.log(`\n✅ Merged ${totalItems} items → ${uniqueCount} unique items`);
  console.log(`   Output: ${outputFile}\n`);
}

// Main
const args = process.argv.slice(2);
const target = args[0] || 'all';

console.log('🔄 Archive Merge Tool');
console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');

if (target === 'all' || target === 'cards') {
  mergeArchives('cards');
}

if (target === 'all' || target === 'ideas') {
  mergeArchives('ideas');
}

console.log('✨ Done!');
