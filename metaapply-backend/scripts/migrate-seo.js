const axios = require("axios");

/* ---------------------------------------
   WORDPRESS API
--------------------------------------- */

const WP_API =
  "https://metaapply.io/wp-json/wp/v2/posts?categories=20&per_page=100&page=6";

/* ---------------------------------------
   STRAPI SETTINGS
--------------------------------------- */

const STRAPI_BASE =
  "https://strapi-backend.azurewebsites.net/api/posts";

const STRAPI_TOKEN =
  "ce2dabaf5086466cfc34209ba33dc8082c8c24578c85a94ff009b61d6e485f885a608aa71988a236b2b0b7693d81fd16f4cf278239e6131b3dc20635992163dd9817e008493c3897443daa031730c2f704349e7caac95396d069a39d1f97a609f54d9d2a42106bb6fc175c89b05228374102a32deb71d165bcdf5674d8832c53";

/* ---------------------------------------
   MAIN FUNCTION
--------------------------------------- */

async function migrateSEO() {
  try {
    console.log(
      "\nFetching WordPress pages...\n"
    );

    const wpRes = await axios.get(WP_API);

    const pages = wpRes.data;

    console.log(
      `Found ${pages.length} WordPress pages\n`
    );

    for (const page of pages) {
      try {
        const seo =
          page.yoast_head_json;

        if (!seo) {
          console.log(
            `Skipping ${page.slug} (No SEO)`
          );
          continue;
        }

        const slug = page.slug;

        console.log(
          `Checking Strapi entry for: ${slug}`
        );

        /* ---------------------------------------
           FIND EXISTING STRAPI ENTRY
        --------------------------------------- */

        const strapiRes =
          await axios.get(
            `${STRAPI_BASE}?filters[slug][$eq]=${slug}`,
            {
              headers: {
                Authorization:
                  `Bearer ${STRAPI_TOKEN}`,

                  "Content-Type": "application/json",
              },
            }
          );

        const existingEntry =
          strapiRes.data.data[0];

        /* ---------------------------------------
           IF ENTRY DOES NOT EXIST
        --------------------------------------- */

        if (!existingEntry) {
          console.log(
            `No matching Strapi entry found for: ${slug}\n`
          );

          continue;
        }

        const documentId = existingEntry.documentId || existingEntry.id; 
        
        console.log( `Found Strapi documentId: ${documentId}` );

        /* ---------------------------------------
           SEO PAYLOAD
        --------------------------------------- */

        const payload = {
          data: {
            seo: {
              metaTitle:
                seo.title || "",

              metaDescription:
                seo.description || "",

              focusKeyphrase:
                seo.focuskw || "",

              canonicalURL:
                seo.canonical || "",

              robotsIndex:
                seo.robots?.index ===
                "index",

              robotsFollow:
                seo.robots?.follow ===
                "follow",

              ogTitle:
                seo.og_title || "",

              ogDescription:
                seo.og_description || "",

              ogURL:
                seo.og_url || "",

              ogType:
                seo.og_type || "",

              ogSiteName:
                seo.og_site_name || "",

              ogImage: 2641,

              twitterCard:
                seo.twitter_card || "",

              twitterSite:
                seo.twitter_site || "",

              schema:
                seo.schema || {},
            },
          },
        };

        /* ---------------------------------------
           UPDATE EXISTING ENTRY
        --------------------------------------- */

        await axios.put(
          `${STRAPI_BASE}/${documentId}`,
          payload,
          {
            headers: {
              Authorization:
                `Bearer ${STRAPI_TOKEN}`,

                "Content-Type": "application/json",
            },
          }
        );

        console.log(
          `SEO updated successfully for: ${slug}\n`
        );
      } catch (pageErr) {
        console.error(
          `Error processing page: ${page.slug}`
        );

        console.error(pageErr.message);
      }
    }

    console.log(
      "\nSEO migration completed.\n"
    );
  } catch (err) {
    console.error(
      "\nMigration Failed\n"
    );

    console.error(
      err.response?.data || err.message
    );
  }
}

migrateSEO();