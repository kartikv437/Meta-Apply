import { fetchEvents } from "@/services/events";
import EventsTabs from "./EventsTabs";
import UpcomingTable from "./UpcomingTable";

const EventsPageSection = async () => {
  const data = await fetchEvents();

  const upcomingEvents = data.filter(
    (event: any) => event.category === "upcoming"
  );

  const pastEvents = data.filter(
    (event: any) => event.category === "past"
  );

  return (
    <>
      <UpcomingTable events={upcomingEvents} />

      <EventsTabs upcoming={upcomingEvents} past={pastEvents} />
    </>
  );
};

export default EventsPageSection;