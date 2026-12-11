'use strict';

/**
 * FAQ Importer — WordPress CSV → Strapi v5
 * Matches posts by SLUG, updates faqs field
 *
 * Run: node import-faqs.js
 * Requirements: npm install csv-parser axios
 * Place your FAQ CSV (renamed to faqs.csv) in the same folder.
 */

const fs   = require('fs');
const path = require('path');
const csv  = require('csv-parser');
const axios = require('axios');

// ─────────────────────────────────────────────────────────────
// ✏️  CONFIG
// ─────────────────────────────────────────────────────────────
const STRAPI_URL   = 'https://strapi-backend.azurewebsites.net';
const STRAPI_TOKEN = 'ce2dabaf5086466cfc34209ba33dc8082c8c24578c85a94ff009b61d6e485f885a608aa71988a236b2b0b7693d81fd16f4cf278239e6131b3dc20635992163dd9817e008493c3897443daa031730c2f704349e7caac95396d069a39d1f97a609f54d9d2a42106bb6fc175c89b05228374102a32deb71d165bcdf5674d8832c53';
const CSV_PATH     = path.join(__dirname, 'faqs.csv');

const headers = { Authorization: `Bearer ${STRAPI_TOKEN}`, 'Content-Type': 'application/json' };

// ─────────────────────────────────────────────────────────────
// CSV reader
// ─────────────────────────────────────────────────────────────
const readCSV = (filePath) => {
  return new Promise((resolve, reject) => {
    const rows = [];
    fs.createReadStream(filePath)
      .pipe(csv({ mapHeaders: ({ header }) => header.trim() }))
      .on('data', (row) => rows.push(row))
      .on('end', () => resolve(rows))
      .on('error', reject);
  });
};

// ─────────────────────────────────────────────────────────────
// Load ALL posts from Strapi into a slug → documentId map
// ─────────────────────────────────────────────────────────────
const loadPostMap = async () => {
  const map = {};
  let page = 1;

  while (true) {
    const res = await axios.get(`${STRAPI_URL}/api/posts`, {
      headers,
      params: {
        'fields[0]': 'slug',
        'fields[1]': 'documentId',
        'pagination[page]': page,
        'pagination[pageSize]': 200,
      },
    });

    const items = res.data?.data || [];
    items.forEach((item) => {
      const slug  = item.slug  || item.attributes?.slug;
      const docId = item.documentId || item.id;
      if (slug && docId) map[slug] = docId;
    });

    const { pageCount } = res.data?.meta?.pagination || {};
    if (!pageCount || page >= pageCount) break;
    page++;
  }

  return map;
};

// ─────────────────────────────────────────────────────────────
// Parse FAQs from a CSV row
// ─────────────────────────────────────────────────────────────
const parseFaqs = (row) => {
  const faqs = [];
  let i = 0;

  while (row[`faq_${i}_question`]) {
    const question = (row[`faq_${i}_question`] || '').replace(/\s+/g, ' ').trim();
    const answer   = (row[`faq_${i}_answer`]   || '').replace(/\s+/g, ' ').trim();

    if (question) {
      faqs.push({
        question,
        answer,
        faq_id: `faq${i + 1}`,
      });
    }
    i++;
  }

  return faqs;
};

// ─────────────────────────────────────────────────────────────
// MAIN
// ─────────────────────────────────────────────────────────────
(async () => {
  console.log('');
  console.log('🚀 FAQ importer starting...');
  console.log(`📄 CSV    : ${CSV_PATH}`);
  console.log(`🌐 Strapi : ${STRAPI_URL}`);
  console.log('');

  if (!fs.existsSync(CSV_PATH)) {
    console.error(`❌ CSV not found: ${CSV_PATH}`);
    console.error(`   Rename your FAQ CSV file to "faqs.csv" and place it in the same folder.`);
    process.exit(1);
  }

  // ── Load CSV ────────────────────────────────────────────────
  console.log('⏳ Reading CSV...');
  const rows = await readCSV(CSV_PATH);
  console.log(`   ✅ ${rows.length} rows loaded`);

  // ── Load all Strapi posts (slug → documentId) ───────────────
  console.log('⏳ Loading Strapi posts...');
  const postMap = await loadPostMap();
  console.log(`   ✅ ${Object.keys(postMap).length} posts loaded`);

  console.log('');
  console.log('─'.repeat(60));

  let updated = 0, skipped = 0, noFaq = 0, errors = 0;

  for (const row of rows) {
    const slug  = (row['Slug']  || '').trim();
    const title = (row['Title'] || '').trim();

    if (!slug) {
      console.warn(`⏭  Skipped (no slug): ${title}`);
      skipped++;
      continue;
    }

    const documentId = postMap[slug];

    if (!documentId) {
      console.warn(`❌ Post not found in Strapi: "${slug}"`);
      skipped++;
      continue;
    }

    const faqs = parseFaqs(row);

    if (!faqs.length) {
      console.log(`⚠️  No FAQs in CSV for: ${title}`);
      noFaq++;
      continue;
    }

    try {
      await axios.put(
        `${STRAPI_URL}/api/posts/${documentId}`,
        { data: { faqs } },
        { headers }
      );
      console.log(`✅ Updated (${faqs.length} FAQs): ${title}`);
      updated++;
    } catch (err) {
      const msg = err.response?.data?.error?.message || err.message;
      console.error(`❌ Error "${title}": ${msg}`);
      if (err.response?.data?.error?.details) {
        console.error('   Details:', JSON.stringify(err.response.data.error.details, null, 2));
      }
      errors++;
    }
  }

  console.log('');
  console.log('═'.repeat(60));
  console.log('🎉 FAQ import done!');
  console.log(`   ✅ Updated  : ${updated}`);
  console.log(`   ⚠️  No FAQs  : ${noFaq}`);
  console.log(`   ⏭  Skipped  : ${skipped}`);
  console.log(`   ❌ Errors   : ${errors}`);
  console.log('═'.repeat(60));
})();