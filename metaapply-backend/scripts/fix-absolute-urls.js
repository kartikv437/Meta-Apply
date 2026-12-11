const axios = require("axios");

const BASE_URL = "https://strapi-backend.azurewebsites.net";
const POSTS_URL = `${BASE_URL}/api/posts`;
const TOKEN = "52909d2341b8aa44126e03c0bef2f4e196112bd8fedc393bfd033e46957563c0a85696538efff3539d4977e474bf385b62b295492fcaa75961ca1c834c0457db1ba5d05c81943acac20d91354b1b8e0ad43a8a50f11b22dbdb07b463bb620822767e3644239a950570a2d28873d6ca73ee6d9686c822bf135c5934f6976102ff";
const HEADERS = { Authorization: `Bearer ${TOKEN}` };

// Simply strips the Strapi domain from any src="/uploads/..." that has it
const fixAbsoluteUrls = (content) => {
  // Replace src="https://strapi-backend.azurewebsites.net/uploads/..."
  // with    src="/uploads/..."
  const fixed = content.replace(
    /src="https:\/\/strapi-backend\.azurewebsites\.net(\/uploads\/[^"]+)"/g,
    'src="$1"'
  );
  return fixed;
};

const run = async () => {
  console.log("🔥 Fixing absolute Strapi URLs to relative...\n");

  let totalFixed = 0;
  let totalPostsUpdated = 0;

  let page = 1;
  let hasMore = true;

  while (hasMore) {
    console.log(`📄 Fetching page ${page}...`);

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

      const content =
        attrs?.content ||
        attrs?.description ||
        attrs?.body ||
        attrs?.post_content ||
        "";

      if (!content) continue;

      // Quick check — skip posts that don't have the absolute Strapi URL
      if (!content.includes("strapi-backend.azurewebsites.net/uploads/")) {
        continue;
      }

      const fixedContent = fixAbsoluteUrls(content);

      if (fixedContent !== content) {
        // Count how many were replaced
        const count = (content.match(/src="https:\/\/strapi-backend\.azurewebsites\.net\/uploads\//g) || []).length;

        console.log(`\n✏️  Post ${postId}: fixing ${count} absolute URL(s)...`);

        await axios.put(
          `${POSTS_URL}/${documentId}`,
          { data: { content: fixedContent } },
          { headers: HEADERS }
        );

        totalFixed += count;
        totalPostsUpdated++;
        console.log(`   ✅ Post ${postId} saved.`);
      }
    }

    page++;
  }

  console.log("\n" + "=".repeat(50));
  console.log("🎉 Done!");
  console.log(`   Posts updated:   ${totalPostsUpdated}`);
  console.log(`   URLs fixed:      ${totalFixed}`);
  console.log("=".repeat(50));
};

run().catch(err => console.error("❌ Error:", err.response?.data || err.message));