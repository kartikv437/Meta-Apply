'use strict';

/**
 * Strapi Media Cleanup Script
 * Fetches ALL files in ONE call (that's how the upload API works)
 * Deletes unused duplicates safely
 *
 * Run: node cleanup-media.js
 * Set DRY_RUN = false when ready to actually delete
 */

const axios = require('axios');

const STRAPI_URL   = 'https://strapi-backend.azurewebsites.net';
const STRAPI_TOKEN = 'ce2dabaf5086466cfc34209ba33dc8082c8c24578c85a94ff009b61d6e485f885a608aa71988a236b2b0b7693d81fd16f4cf278239e6131b3dc20635992163dd9817e008493c3897443daa031730c2f704349e7caac95396d069a39d1f97a609f54d9d2a42106bb6fc175c89b05228374102a32deb71d165bcdf5674d8832c53';

// ⚠️  SET TO false WHEN READY TO ACTUALLY DELETE
const DRY_RUN = false;

const headers = { Authorization: `Bearer ${STRAPI_TOKEN}` };

// ─────────────────────────────────────────────────────────────
// Get ALL files in one call (upload API doesn't paginate)
// ─────────────────────────────────────────────────────────────
const getAllFiles = async () => {
  const res = await axios.get(`${STRAPI_URL}/api/upload/files`, { headers });
  return res.data || [];
};

// ─────────────────────────────────────────────────────────────
// Get all file IDs used in posts as featuredImage
// ─────────────────────────────────────────────────────────────
const getUsedFileIds = async () => {
  const usedIds = new Set();
  let page = 1;

  while (true) {
    const res = await axios.get(`${STRAPI_URL}/api/posts`, {
      headers,
      params: {
        'fields[0]': 'id',
        'populate[featuredImage][fields][0]': 'id',
        'pagination[page]': page,
        'pagination[pageSize]': 200,
      },
    });

    const items = res.data?.data || [];
    if (!items.length) break;

    items.forEach((post) => {
      const imgId = post.featuredImage?.id;
      if (imgId) usedIds.add(imgId);
    });

    const { pageCount } = res.data?.meta?.pagination || {};
    if (!pageCount || page >= pageCount) break;
    page++;
  }

  return usedIds;
};

// ─────────────────────────────────────────────────────────────
// MAIN
// ─────────────────────────────────────────────────────────────
(async () => {
  console.log('');
  console.log('🧹 Strapi Media Cleanup');
  console.log(`🌐 Strapi  : ${STRAPI_URL}`);
  console.log(`🔒 Mode    : ${DRY_RUN ? 'DRY RUN (no files will be deleted)' : '⚠️  LIVE — files WILL be deleted'}`);
  console.log('');

  // ── Fetch all files (single call) ──────────────────────────
  console.log('⏳ Fetching all media library files...');
  const allFiles = await getAllFiles();
  console.log(`   ✅ Total files in media library: ${allFiles.length}\n`);

  // ── Fetch used IDs from posts ───────────────────────────────
  console.log('⏳ Fetching featuredImage IDs from all posts...');
  const usedIds = await getUsedFileIds();
  console.log(`   ✅ Files used as featuredImage: ${usedIds.size}\n`);

  // ── Split into used and unused ──────────────────────────────
  const unusedFiles = allFiles.filter((f) => !usedIds.has(f.id));
  const usedFiles   = allFiles.filter((f) =>  usedIds.has(f.id));
  console.log(`📊 Used files   : ${usedFiles.length}`);
  console.log(`📊 Unused files : ${unusedFiles.length}`);

  // ── Among unused, find duplicates by filename ───────────────
  // Keep the one with the LOWEST id (oldest/first upload), delete rest
  const seenNames = new Map();
  const toDelete  = [];

  // Sort by id ascending so we keep the oldest one
  const sortedUnused = [...unusedFiles].sort((a, b) => a.id - b.id);

  for (const file of sortedUnused) {
    if (seenNames.has(file.name)) {
      toDelete.push(file); // duplicate — mark for deletion
    } else {
      seenNames.set(file.name, file.id); // first/oldest — keep
    }
  }

  const totalSizeKB = toDelete.reduce((sum, f) => sum + (f.size || 0), 0);
  console.log(`🗑  Unused duplicates to delete: ${toDelete.length}`);
  console.log(`💾 Space to free: ${(totalSizeKB / 1024).toFixed(1)} MB\n`);

  if (!toDelete.length) {
    console.log('✅ Nothing to delete — media library is clean!');
    return;
  }

  // ── Preview first 15 ───────────────────────────────────────
  console.log('📋 Sample files that will be deleted (first 15):');
  toDelete.slice(0, 15).forEach((f) => {
    console.log(`   - ${f.name} (id: ${f.id}, ${f.size.toFixed(1)} KB)`);
  });
  if (toDelete.length > 15) console.log(`   ... and ${toDelete.length - 15} more`);
  console.log('');

  if (DRY_RUN) {
    console.log('─'.repeat(60));
    console.log('⚠️  DRY RUN complete — no files deleted.');
    console.log('   Open cleanup-media.js and set DRY_RUN = false to delete.');
    console.log('─'.repeat(60));
    return;
  }

  // ── Delete ──────────────────────────────────────────────────
  console.log('🗑  Deleting...\n');
  let deleted = 0, failed = 0;

  for (const file of toDelete) {
    try {
      await axios.delete(`${STRAPI_URL}/api/upload/files/${file.id}`, { headers });
      process.stdout.write(`\r   Deleted ${++deleted} / ${toDelete.length}...`);
    } catch (err) {
      console.error(`\n   ❌ Failed: ${file.name} (id:${file.id}) — ${err.message}`);
      failed++;
    }
  }

  console.log('');
  console.log('═'.repeat(60));
  console.log('🎉 Done!');
  console.log(`   🗑  Deleted : ${deleted}`);
  console.log(`   ❌ Failed  : ${failed}`);
  console.log(`   💾 Freed   : ${(totalSizeKB / 1024).toFixed(1)} MB`);
  console.log('═'.repeat(60));
})();