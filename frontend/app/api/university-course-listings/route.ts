import { NextResponse } from "next/server";
import { getFullListings } from "@/lib/courseListingsCache";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const records = await getFullListings();
    return NextResponse.json({ records });
  } catch (error) {
    console.error("[api/university-course-listings] Failed to load full listings:", error);
    return NextResponse.json(
      { error: "Failed to load full listings" },
      { status: 500 },
    );
  }
}