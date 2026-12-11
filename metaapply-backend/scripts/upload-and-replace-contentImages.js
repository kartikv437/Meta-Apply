const fs = require("fs");
const axios = require("axios");
const FormData = require("form-data");

const BASE_URL = "https://strapi-backend.azurewebsites.net";
const POSTS_URL = `${BASE_URL}/api/posts`;
const UPLOAD_URL = `${BASE_URL}/api/upload`;
const TOKEN = "52909d2341b8aa44126e03c0bef2f4e196112bd8fedc393bfd033e46957563c0a85696538efff3539d4977e474bf385b62b295492fcaa75961ca1c834c0457db1ba5d05c81943acac20d91354b1b8e0ad43a8a50f11b22dbdb07b463bb620822767e3644239a950570a2d28873d6ca73ee6d9686c822bf135c5934f6976102ff";
const FOLDER_ID = 2; // "API Uploads" folder

const HEADERS = { Authorization: `Bearer ${TOKEN}` };

// Cache: filename -> strapi URL (avoid re-checking same file)
const cache = {};

// -------------------------
// Check if file already exists in Strapi
// -------------------------
const getExistingUrl = async (filename) => {
  if (cache[filename] !== undefined) return cache[filename];

  try {
    const res = await axios.get(
      `${BASE_URL}/api/upload/files?filters[name][$eq]=${encodeURIComponent(filename)}`,
      { headers: HEADERS }
    );
    if (res.data.length > 0) {
      const url = `${BASE_URL}${res.data[0].url}`;
      console.log(`   ♻️  Already in Strapi: ${filename}`);
      cache[filename] = url;
      return url;
    }
    cache[filename] = null;
    return null;
  } catch (err) {
    console.log(`   ⚠️  Check failed for ${filename}:`, err.message);
    cache[filename] = null;
    return null;
  }
};

// -------------------------
// Download from WP and upload to Strapi
// -------------------------
const uploadImage = async (wpUrl, filename) => {
  try {
    console.log(`   ⬇️  Downloading: ${wpUrl}`);
    const imageRes = await axios.get(wpUrl, { responseType: "stream" });

    const formData = new FormData();
    formData.append("files", imageRes.data, { filename });
    formData.append("folder", FOLDER_ID);

    const uploadRes = await axios.post(UPLOAD_URL, formData, {
      headers: { ...formData.getHeaders(), ...HEADERS },
    });

    const strapiUrl = `${BASE_URL}${uploadRes.data[0].url}`;
    console.log(`   ✅ Uploaded: ${strapiUrl}`);
    cache[filename] = strapiUrl;
    return strapiUrl;
  } catch (err) {
    console.log(`   ❌ Upload failed for ${filename}:`, err.response?.data || err.message);
    return null;
  }
};

// -------------------------
// Get or upload image, return Strapi URL
// -------------------------
const getStrapiUrl = async (wpUrl) => {
  // Skip if already a Strapi URL
  if (wpUrl.includes("strapi-backend.azurewebsites.net")) return null;

  const filename = wpUrl.split("/").pop().split("?")[0];
  if (!filename) return null;

  console.log(`\n📸 Image: ${filename}`);

  let strapiUrl = await getExistingUrl(filename);
  if (!strapiUrl) {
    strapiUrl = await uploadImage(wpUrl, filename);
  }
  return strapiUrl;
};

// -------------------------
// Process content — handles ALL these patterns:
//
// PATTERN 1 (mixed markdown+html — most common):
//   <a href="LINK" target="_blank">![alt](WP_URL)</a>
//   → <a href="LINK" target="_blank"><img src="STRAPI_URL" alt="alt" /></a>
//
// PATTERN 2 (pure HTML):
//   <a href="LINK" target="_blank"><img src="WP_URL" alt="alt" /></a>
//   → <a href="LINK" target="_blank"><img src="STRAPI_URL" alt="alt" /></a>
//
// PATTERN 3 (standalone markdown image):
//   ![alt](WP_URL)
//   → <img src="STRAPI_URL" alt="alt" />
//
// PATTERN 4 (standalone HTML img):
//   <img src="WP_URL" alt="alt" />
//   → <img src="STRAPI_URL" alt="alt" />
// -------------------------
const processContent = async (content) => {
  let updatedContent = content;
  let replacedCount = 0;

  // --- PATTERN 1: <a href="...">![alt](WP_URL)</a> ---
  const pattern1 = /<a\s+href="([^"]+)"([^>]*)>\s*!\[([^\]]*)\]\((https?:\/\/[^)]+)\)\s*<\/a>/gi;
  const matches1 = [...content.matchAll(pattern1)];

  for (const match of matches1) {
    const [fullMatch, href, extraAttrs, alt, wpUrl] = match;
    const target = extraAttrs.includes("target=") ? extraAttrs.match(/target="([^"]+)"/)?.[1] : "_blank";

    console.log(`\n🔗 Pattern 1 (markdown in <a>): ${wpUrl}`);
    console.log(`   Link: ${href} | Alt: ${alt}`);

    const strapiUrl = await getStrapiUrl(wpUrl);
    if (!strapiUrl) continue;

    const newHtml = `<a href="${href}" target="${target}"><img src="${strapiUrl}" alt="${alt}" /></a>`;
    updatedContent = updatedContent.replace(fullMatch, newHtml);
    replacedCount++;
    console.log(`   ✅ Replaced → ${newHtml}`);
  }

  // --- PATTERN 2: <a href="..."><img src="WP_URL" alt="..." /></a> ---
  const pattern2 = /<a\s+href="([^"]+)"([^>]*)>\s*<img\s+[^>]*src="(https?:\/\/[^"]+)"[^>]*alt="([^"]*)"[^>]*\/?>\s*<\/a>/gi;
  const matches2 = [...updatedContent.matchAll(pattern2)];

  for (const match of matches2) {
    const [fullMatch, href, extraAttrs, wpUrl, alt] = match;
    const target = extraAttrs.includes("target=") ? extraAttrs.match(/target="([^"]+)"/)?.[1] : "_blank";

    console.log(`\n🔗 Pattern 2 (HTML img in <a>): ${wpUrl}`);
    console.log(`   Link: ${href} | Alt: ${alt}`);

    const strapiUrl = await getStrapiUrl(wpUrl);
    if (!strapiUrl) continue;

    const newHtml = `<a href="${href}" target="${target}"><img src="${strapiUrl}" alt="${alt}" /></a>`;
    updatedContent = updatedContent.replace(fullMatch, newHtml);
    replacedCount++;
    console.log(`   ✅ Replaced → ${newHtml}`);
  }

  // --- PATTERN 3: standalone ![alt](WP_URL) not inside <a> ---
  const pattern3 = /(?<!">)!\[([^\]]*)\]\((https?:\/\/[^)]+)\)/g;
  const matches3 = [...updatedContent.matchAll(pattern3)];

  for (const match of matches3) {
    const [fullMatch, alt, wpUrl] = match;
    if (!wpUrl.includes("metaapply.io")) continue; // only WP images

    console.log(`\n🖼️  Pattern 3 (standalone markdown img): ${wpUrl}`);
    console.log(`   Alt: ${alt}`);

    const strapiUrl = await getStrapiUrl(wpUrl);
    if (!strapiUrl) continue;

    const newHtml = `<img src="${strapiUrl}" alt="${alt}" />`;
    updatedContent = updatedContent.replace(fullMatch, newHtml);
    replacedCount++;
    console.log(`   ✅ Replaced → ${newHtml}`);
  }

  // --- PATTERN 4: standalone <img src="WP_URL" alt="..." /> ---
  const pattern4 = /<img\s+[^>]*src="(https?:\/\/metaapply\.io\/[^"]+)"[^>]*alt="([^"]*)"[^>]*\/?>/gi;
  const matches4 = [...updatedContent.matchAll(pattern4)];

  for (const match of matches4) {
    const [fullMatch, wpUrl, alt] = match;

    console.log(`\n🖼️  Pattern 4 (standalone HTML img): ${wpUrl}`);
    console.log(`   Alt: ${alt}`);

    const strapiUrl = await getStrapiUrl(wpUrl);
    if (!strapiUrl) continue;

    const newHtml = `<img src="${strapiUrl}" alt="${alt}" />`;
    updatedContent = updatedContent.replace(fullMatch, newHtml);
    replacedCount++;
    console.log(`   ✅ Replaced → ${newHtml}`);
  }

  return { updatedContent, replacedCount };
};

// -------------------------
// MAIN
// -------------------------
const run = async () => {
  console.log("🔥 Script started...\n");

  let totalPostsUpdated = 0;
  let totalReplaced = 0;

  try {
    let page = 1;
    let hasMore = true;

    while (hasMore) {
      console.log(`\n📄 Fetching page ${page}...`);

      const res = await axios.get(POSTS_URL, {
        headers: HEADERS,
        params: {
          "pagination[page]": page,
          "pagination[pageSize]": 50,
        },
      });

      const posts = res.data.data;
      console.log(`➡️  Posts fetched: ${posts.length}`);

      if (!posts.length) { hasMore = false; break; }

      for (const post of posts) {
        const attrs = post.attributes || post;
        const postId = post.id;
        const documentId = post.documentId || post.id;

        console.log(`\n🔍 Post ID: ${postId}`);

        let content =
          attrs?.content ||
          attrs?.description ||
          attrs?.body ||
          attrs?.post_content ||
          "";

        if (!content) { console.log("   ⚠️  No content — skipping"); continue; }

        // Quick check before doing heavy work
        if (!content.includes("metaapply.io/wp-content/uploads")) {
          console.log("   ⏭️  No WP images — skipping");
          continue;
        }

        const { updatedContent, replacedCount } = await processContent(content);

        if (replacedCount > 0 && updatedContent !== content) {
          console.log(`\n   ✏️  Updating post ${postId} (${replacedCount} image(s))...`);

          await axios.put(
            `${POSTS_URL}/${documentId}`,
            { data: { content: updatedContent } },
            { headers: HEADERS }
          );

          totalPostsUpdated++;
          totalReplaced += replacedCount;
          console.log(`   ✅ Post ${postId} saved.`);
        } else {
          console.log("   ⚠️  Patterns found but nothing replaced — check logs above");
        }
      }

      page++;
    }

    console.log("\n" + "=".repeat(50));
    console.log("🎉 Done!");
    console.log(`   Posts updated:   ${totalPostsUpdated}`);
    console.log(`   Images replaced: ${totalReplaced}`);
    console.log("=".repeat(50));
  } catch (err) {
    console.error("❌ Fatal error:", err.response?.data || err.message);
  }
};

run();