import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Panel } from "primereact/panel";
import Spinner from "../../../hoc/Spinner/Spinner";
import EventService from "../service";
import EditEventSideBar from "../crud/EditEventSideBar";
import { EventRefreshContext } from "../context";

const eventService = new EventService();
export function EventDetailPage() {
  // get Inquiry id from url param
  let { eventId } = useParams();

  const [event, setEvent] = useState();

  const getEvent = () => {
    eventService.getEventDetails(eventId).then((data) => setEvent(data));
  };

  useEffect(() => {
    eventService.getEventDetails(eventId).then((data) => setEvent(data));
  }, [eventId]);

  return (
    <EventRefreshContext.Provider value={getEvent}>
      {event ? (
        <div className="grid">
          <div className="col-12 md:col-8 md:col-offset-2">
            <Panel header="Event Details">
              <EditEventSideBar event={event} />
            </Panel>
          </div>
        </div>
      ) : (
        <Spinner />
      )}
    </EventRefreshContext.Provider>
  );
}
