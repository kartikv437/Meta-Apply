import { fetchEvents, fetchEventBySlug } from "@/services/events";
import EventHero from "@/components/sections/Pages/eventinner/EventHero";
import EventMainSection from "@/components/sections/Pages/eventinner/EventMainSection";
import PastEvents from "@/components/sections/Pages/eventinner/PastEvents";
import { generateSEO } from "@/lib/seo";
import Breadcrumb from "@/components/Breadcrumb";
import { SITE_URL } from "@/lib/seo";

// const SITE_URL = process.env.NEXT_PUBLIC_STRAPI_URL;

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const event = await fetchEventBySlug(slug);

  if (!event) {
    return {
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const isPastEvent = event.category?.toLowerCase() === "past";

  const seo = {
    ...event?.seo,
    canonicalURL: `${SITE_URL}/event/${slug}`,
  };

 return {
    ...generateSEO(seo),
    robots: {
      index: !isPastEvent,
      follow: !isPastEvent,
    },
  };
}

const EventDetailPage = async ({ params }: Props) => {
  const { slug } = await params;

  const [event, events] = await Promise.all([
    fetchEventBySlug(slug),
    fetchEvents(),
  ]);

  if (!event) return <div>Event not found</div>;

  return (
    <>
      <EventHero event={event} />

      <Breadcrumb/>

      <EventMainSection event={event} />

      <PastEvents
        events={events.filter((item: any) => item.slug !== event.slug)}
      />
    </>
  );
};

export default EventDetailPage;
