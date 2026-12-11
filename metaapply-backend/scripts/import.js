'use strict';

/**
 * WordPress → Strapi v5 Post Importer
 * Run: node import.js
 * Requirements: npm install csv-parser axios form-data
 * Place post.csv in the same folder as this script.
 */

const fs      = require('fs');
const path    = require('path');
const csv     = require('csv-parser');
const axios   = require('axios');
const FormData = require('form-data');

// ─────────────────────────────────────────────────────────────
// ✏️  CONFIG
// ─────────────────────────────────────────────────────────────
const STRAPI_URL        = 'https://strapi-backend.azurewebsites.net';
const STRAPI_TOKEN      = 'ce2dabaf5086466cfc34209ba33dc8082c8c24578c85a94ff009b61d6e485f885a608aa71988a236b2b0b7693d81fd16f4cf278239e6131b3dc20635992163dd9817e008493c3897443daa031730c2f704349e7caac95396d069a39d1f97a609f54d9d2a42106bb6fc175c89b05228374102a32deb71d165bcdf5674d8832c53';
const CSV_PATH          = path.join(__dirname, 'post.csv');
const MEDIA_FOLDER_NAME = 'API Uploads';

// ─────────────────────────────────────────────────────────────
// HTTP helpers
// ─────────────────────────────────────────────────────────────
const authHeaders = { Authorization: `Bearer ${STRAPI_TOKEN}`, 'Content-Type': 'application/json' };

const strapiGet = async (endpoint, params = {}) => {
  const url = new URL(`${STRAPI_URL}/api${endpoint}`);
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
  const res = await axios.get(url.toString(), { headers: authHeaders });
  return res.data;
};

const strapiPost = async (endpoint, body) => {
  const res = await axios.post(`${STRAPI_URL}/api${endpoint}`, body, { headers: authHeaders });
  return res.data;
};

const strapiPut = async (endpoint, body) => {
  const res = await axios.put(`${STRAPI_URL}/api${endpoint}`, body, { headers: authHeaders });
  return res.data;
};

// ─────────────────────────────────────────────────────────────
// CSV reader
// ─────────────────────────────────────────────────────────────
const processCSV = (filePath, handler) => {
  return new Promise((resolve, reject) => {
    const stream = fs.createReadStream(filePath).pipe(
      csv({ mapHeaders: ({ header }) => header.trim() })
    );
    stream
      .on('data', async function (row) {
        this.pause();
        try { await handler(row); } catch (e) { console.error('Row error:', e.message); }
        this.resume();
      })
      .on('end', resolve)
      .on('error', reject);
  });
};

// ─────────────────────────────────────────────────────────────
// Slug helpers
// ─────────────────────────────────────────────────────────────
const toSlug = (str) =>
  (str || '').trim().toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '');

// "Event>B2C|Event>Past Event" → "past-event" (first entry, deepest leaf)
const resolveCategorySlug = (raw) => {
  if (!raw) return null;
  const first = raw.split('|')[0];
  const leaf  = first.includes('>') ? first.split('>').pop() : first;
  return toSlug(leaf);
};

// "All|StudyAbroad|ielts" → ['all', 'studyabroad', 'ielts']
const resolveTagSlugs = (raw) =>
  (raw || '').split('|').map(toSlug).filter(Boolean);

// ─────────────────────────────────────────────────────────────
// Load map: slug/name → documentId  (Strapi v5 uses documentId for relations)
// ─────────────────────────────────────────────────────────────
const loadMap = async (contentType, field = 'slug') => {
  const map = {};
  let page = 1;
  while (true) {
    const res = await strapiGet(`/${contentType}`, {
      'fields[0]': 'documentId',
      'fields[1]': field,
      'pagination[page]': page,
      'pagination[pageSize]': 200,
      'status': 'published',
    });
    const items = res.data || [];
    items.forEach((item) => {
      const val = item[field] || item.attributes?.[field];
      if (val) map[val] = item.documentId || item.id;
    });
    const { pageCount } = res.meta?.pagination || {};
    if (!pageCount || page >= pageCount) break;
    page++;
  }
  return map;
};

// ─────────────────────────────────────────────────────────────
// Get media folder ID
// ─────────────────────────────────────────────────────────────
const getMediaFolderId = async (folderName) => {
  try {
    const res = await axios.get(
      `${STRAPI_URL}/api/upload/folders?filters[name][$eq]=${encodeURIComponent(folderName)}`,
      { headers: authHeaders }
    );
    return res.data?.data?.[0]?.id || null;
  } catch { return null; }
};

// ─────────────────────────────────────────────────────────────
// Download image from WordPress → upload to Strapi
// ─────────────────────────────────────────────────────────────
const downloadAndUpload = async (imageUrl, folderId) => {
  if (!imageUrl) return null;
  try {
    const response = await axios.get(imageUrl, {
      responseType: 'arraybuffer',
      timeout: 20000,
      headers: { 'User-Agent': 'Mozilla/5.0' },
    });

    const filename = path.basename(new URL(imageUrl).pathname) || 'image.jpg';
    const mimeType = response.headers['content-type'] || 'image/jpeg';
    const buffer   = Buffer.from(response.data);

    const form = new FormData();
    form.append('files', buffer, { filename, contentType: mimeType });
    if (folderId) form.append('path', String(folderId));
    form.append('fileInfo', JSON.stringify({ name: filename, folder: folderId }));

    const uploadRes = await axios.post(`${STRAPI_URL}/api/upload`, form, {
      headers: { Authorization: `Bearer ${STRAPI_TOKEN}`, ...form.getHeaders() },
      maxBodyLength: Infinity,
    });

    return uploadRes.data?.[0]?.id || null;
  } catch (err) {
    console.warn(`    ⚠️  Image failed (${imageUrl?.slice(0, 60)}): ${err.message}`);
    return null;
  }
};

// ─────────────────────────────────────────────────────────────
// Convert <img> tags → markdown
// ─────────────────────────────────────────────────────────────
const convertImgToMarkdown = (html) => {
  if (!html) return '';
  return html.replace(
    /<img[^>]*src="([^"]+)"[^>]*alt="([^"]*)"[^>]*>/gi,
    (_, src, alt) => `![${alt || 'image'}](${src})`
  );
};

// ─────────────────────────────────────────────────────────────
// MAIN
// ─────────────────────────────────────────────────────────────
(async () => {
  console.log('');
  console.log('🚀 WordPress → Strapi v5 importer starting...');
  console.log(`📄 CSV    : ${CSV_PATH}`);
  console.log(`🌐 Strapi : ${STRAPI_URL}`);
  console.log('');

  if (!fs.existsSync(CSV_PATH)) {
    console.error(`❌ CSV not found: ${CSV_PATH}`);
    process.exit(1);
  }

  // ── Load all maps (slug → documentId) ──────────────────────
  console.log('⏳ Loading categories...');
  const categoryMap = await loadMap('categories', 'slug');
  console.log(`   ✅ ${Object.keys(categoryMap).length} categories loaded`);
  console.log('   Map:', categoryMap);

  console.log('⏳ Loading tags...');
  const tagMap = await loadMap('tags', 'slug');
  console.log(`   ✅ ${Object.keys(tagMap).length} tags loaded`);

  console.log('⏳ Loading authors...');
  const authorMapRaw = await loadMap('authors', 'name');
  // case-insensitive lookup
  const authorMap = {};
  Object.entries(authorMapRaw).forEach(([name, docId]) => {
    authorMap[name.toLowerCase().trim()] = docId;
  });
  console.log(`   ✅ ${Object.keys(authorMap).length} authors loaded`);
  console.log('   Map:', authorMap);

  // ── Media folder ────────────────────────────────────────────
  console.log(`⏳ Finding media folder "${MEDIA_FOLDER_NAME}"...`);
  const folderId = await getMediaFolderId(MEDIA_FOLDER_NAME);
  console.log(folderId ? `   ✅ Folder id: ${folderId}` : `   ⚠️  Folder not found — uploading to root`);

  console.log('');
  console.log('─'.repeat(60));

  let created = 0, updated = 0, skipped = 0, errors = 0;

  await processCSV(CSV_PATH, async (row) => {
    const slug  = (row['Slug'] || '').trim();
    const title = (row['Title'] || '').trim();

    if (!slug) { skipped++; return; }

    try {
      // ── Category ──────────────────────────────────────────────
      const catSlug       = resolveCategorySlug(row['Categories']);
      const categoryDocId = catSlug ? categoryMap[catSlug] : null;
      if (catSlug && !categoryDocId) {
        console.warn(`  ⚠️  Category not found: "${row['Categories']}" → slug "${catSlug}"`);
      }

      // ── Tags ──────────────────────────────────────────────────
      const tagSlugs  = resolveTagSlugs(row['Tags']);
      const tagDocIds = tagSlugs.map((s) => tagMap[s]).filter(Boolean);
      if (tagSlugs.length && !tagDocIds.length) {
        console.warn(`  ⚠️  No tags matched: "${row['Tags']}"`);
      }

      // ── Author ────────────────────────────────────────────────
      const authorKey   = (row['Author Username'] || '').toLowerCase().trim();
      const authorDocId = authorKey ? authorMap[authorKey] : null;
      if (authorKey && !authorDocId) {
        console.warn(`  ⚠️  Author not found: "${row['Author Username']}"`);
      }

      // ── Dates ─────────────────────────────────────────────────
      const isPublished    = row['Status'] === 'publish';
      const isFuture       = row['Status'] === 'future';
      const rawDate        = row['Date'] ? new Date(row['Date']).toISOString() : null;
      const publishedAt    = (isPublished || isFuture) ? rawDate : null;
      const published_date = rawDate;

      // ── Content ───────────────────────────────────────────────
      const content = convertImgToMarkdown(row['Content'] || '');

      // ── Check if post already exists ──────────────────────────
      const searchRes = await strapiGet('/posts', {
        'filters[slug][$eq]': slug,
        'fields[0]': 'id',
        'fields[1]': 'documentId',
        'pagination[pageSize]': 1,
      });
      const existing = searchRes.data?.[0];

      // ── Featured image ────────────────────────────────────────
      let featuredImageId = null;
      const imageUrl = (row['Image Featured'] || '').trim();
      if (imageUrl) {
        process.stdout.write(`  🖼  Uploading image... `);
        featuredImageId = await downloadAndUpload(imageUrl, folderId);
        console.log(featuredImageId ? `✅ id:${featuredImageId}` : '❌ failed');
      }

      // ── Payload ───────────────────────────────────────────────
      // Strapi v5: relations use documentId directly as array of strings
      const data = {
        title,
        content,
        excerpt:          row['Excerpt'] || '',
        slug,
        publishedAt,
        published_date,
        ...(categoryDocId  ? { category:      categoryDocId }           : {}),
        ...(tagDocIds.length ? { tags:         tagDocIds }               : {}),
        ...(authorDocId    ? { author:         authorDocId }             : {}),
        ...(featuredImageId ? { featuredImage: featuredImageId }         : {}),
      };

      // ── Update or Create ──────────────────────────────────────
      if (existing) {
        const docId = existing.documentId || existing.id;
        await strapiPut(`/posts/${docId}`, { data });
        console.log(`🔄 Updated : ${title}`);
        updated++;
      } else {
        await strapiPost('/posts', { data });
        console.log(`✅ Created : ${title}`);
        created++;
      }

    } catch (err) {
      const msg = err.response?.data?.error?.message || err.message;
      console.error(`❌ Error "${title}": ${msg}`);
      if (err.response?.data?.error?.details) {
        console.error('   Details:', JSON.stringify(err.response.data.error.details, null, 2));
      }
      errors++;
    }
  });

  console.log('');
  console.log('═'.repeat(60));
  console.log('🎉 Done!');
  console.log(`   ✅ Created : ${created}`);
  console.log(`   🔄 Updated : ${updated}`);
  console.log(`   ⏭  Skipped : ${skipped}`);
  console.log(`   ❌ Errors  : ${errors}`);
  console.log('═'.repeat(60));
})();