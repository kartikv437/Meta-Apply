const fs = require("fs");
const csv = require("csv-parser");

// If Node < 18 uncomment below
// const fetch = require("node-fetch");

const STRAPI_URL = "https://strapi-backend.azurewebsites.net";
const API_TOKEN = "3a7bfccbe1e1eb97856fa997a6dcbc1d73556272ff1b981159362a538c0e41602704694762281796233d0c6283ec2feaa54c17ef36f4c771890f22d892f1135d179ba11d63b9f8a0cd969f8ec5913e326b7adb9ff31f0617682137770339bb8933d51de1d45ed6dbba42dea87880424a73ae89d5d5adedd0fe906601cca48e59";

const results = [];

fs.createReadStream("./scripts/date-export.csv")
  .pipe(csv())
  .on("data", (data) => {
    results.push(data);
  })
  .on("end", async () => {
    console.log(`Found ${results.length} rows`);

    for (const item of results) {
      try {
        const slug = item.Slug?.trim();
        const date = item.Date?.trim();

        if (!slug || !date) {
          console.log("Missing slug/date");
          continue;
        }

        // Convert DD-MM-YYYY → ISO format
        const [day, month, year] = date.split("-");

        const formattedDate = `${year}-${month}-${day}T00:00:00.000Z`;

        console.log(`Checking slug: ${slug}`);

        // FIND BLOG USING SLUG
        const findRes = await fetch(
          `${STRAPI_URL}/api/posts?filters[slug][$eq]=${slug}`,
          {
            headers: {
              Authorization: `Bearer ${API_TOKEN}`,
            },
          }
        );

        const findData = await findRes.json();

        if (!findData.data || !findData.data.length) {
          console.log(`❌ Blog not found: ${slug}`);
          continue;
        }

        const blog = findData.data[0];

        const documentId = blog.documentId;

        console.log(`✅ Found documentId: ${documentId}`);

        // UPDATE publishedAt FIELD
        const updateRes = await fetch(
          `${STRAPI_URL}/api/posts/${documentId}`,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${API_TOKEN}`,
            },
            body: JSON.stringify({
              data: {
                published_date: formattedDate,
              },
            }),
          }
        );

        const updated = await updateRes.json();

        if (updated.error) {
          console.log(`❌ Update failed for ${slug}`);
          console.log(updated.error);
        } else {
          console.log(`✅ Updated: ${slug}`);
        }

      } catch (err) {
        console.error("ERROR:", err.message);
      }
    }

    console.log("🎉 DONE");
  });