export default {
    publishScheduledBlogs: {
        task: async ({ strapi }: { strapi: any }) => {
            const now = new Date();
            console.log('⏰ Checking scheduled posts at', now.toISOString());

            const entries = await strapi.documents('api::post.post').findMany({
                filters: {
                    publishedAt: { $null: true },
                },
                status: 'draft',
            });

            console.log(`Total drafts found: ${entries.length}`);

            const dueEntries = entries.filter((entry: any) => {
                if (!entry.scheduledAt) return false;
                const scheduledTime = new Date(entry.scheduledAt);
                return scheduledTime.getTime() <= now.getTime();
            });

            console.log(`Found ${dueEntries.length} entries due for publishing`);

            for (const entry of dueEntries) {
                try {
                    // Pehle scheduledAt clear karo taaki dobara match na ho
                    await strapi.documents('api::post.post').update({
                        documentId: entry.documentId,
                        data: {
                            scheduledAt: null,
                        },
                    });

                    // Ab publish karo
                    await strapi.documents('api::post.post').publish({
                        documentId: entry.documentId,
                    });

                    console.log(`✅ Published post: ${entry.title} (id: ${entry.documentId})`);
                } catch (err) {
                    console.error(`❌ Failed to publish ${entry.documentId}:`, err);
                }
            }
        },
        options: {
            rule: '*/1 * * * *',
        },
    },
};