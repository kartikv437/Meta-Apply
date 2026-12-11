import { notFound } from "next/navigation";
import { Metadata } from "next";
import ThankyouHero from "@/components/lp/ThankyouHero";
import LpHeader from "@/components/lp/LpNavbar";
import RawScriptInjector from "../RawScriptInjector";

interface Props {
  params: Promise<{ slug: string }>;
}

const BASE_URL = process.env.NEXT_PUBLIC_STRAPI_URL;

async function getThankyouPage(slug: string) {
  try {
    const res = await fetch(
      `${BASE_URL}/api/lp-thankyou-pages?filters[slug][$eq]=${slug}&pagination[pageSize]=1`,
      { next: { revalidate: 60 } }
    );
    if (!res.ok) return null;
    const json = await res.json();
    return json?.data?.[0] ?? null;
  } catch {
    return null;
  }
}

export async function generateStaticParams() {
  try {
    const res = await fetch(
      `${BASE_URL}/api/lp-thankyou-pages?fields=slug&pagination[pageSize]=100`,
      { next: { revalidate: 3600 } }
    );
    const json = await res.json();
    return (json?.data || [])
      .filter((item: any) => item.slug)
      .map((item: any) => ({ slug: item.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = await getThankyouPage(slug);

  // No page found — return empty metadata (404 will handle it)
  if (!page) return {};

  return {
    title: "Thank You | MetaApply",
    description: "Thank you for filling out your information! We have received your details and someone from our team will be in touch with you soon.",
  };
}

export default async function LpThankyouPage({ params }: Props) {
  const { slug } = await params;

  const page = await getThankyouPage(slug);

  // If not a thankyou page slug → 404
  if (!page) return notFound();

  return (
    <>
      <RawScriptInjector
        headScripts={page.headScripts ?? undefined}
        bodyStartScripts={page.bodyStartScripts ?? undefined}
        bodyEndScripts={page.bodyEndScripts ?? undefined}
      />
      <LpHeader />
      <ThankyouHero whatsappUrl={page.whatsappUrl ?? undefined} />
    </>
  );
}