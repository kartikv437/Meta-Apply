import { generateSEO }
from "@/lib/seo";

export async function pageMetadata(
  data: any
) {
  return generateSEO(
    data?.seo
  );
}