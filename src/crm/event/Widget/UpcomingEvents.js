import { useState, useEffect, useContext } from "react";
import axios from "../../../axiosInstance";
import { Link } from "react-router-dom";
import { ToastContext } from "../../../providers/ToastProvider";

export default function UpcomingEvents(props) {
  const [events, setEvents] = useState([]);

  const toast = useContext(ToastContext);

  const getUpcomingEvents = () => {
    axios
      .get("/api/events/upcoming-events/")
      .then((res) => setEvents(res.data))
      .catch((err) => {
        if (err.response.status === 405) {
          toast.showWarning(err.response.statusText, err.response.data.error);
        } else if (err.response.status !== 405) {
          toast.showWarning("There was an error fetching data");
        }
      });
  };

  useEffect(() => {
    getUpcomingEvents();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="mx-2 my-2">
      {events.length !== 0 ? (
        events.slice(0, 5).map((event) => {
          return (
            <div key={event.id} className="d-block py-2 border-bottom">
              <div>
                <small
                  className="text_muted"
                  style={{ color: "blue", fontWeight: "lighter" }}
                >
                  {event.start_date}
                </small>
                <p
                  className="font-weight-semibold text-gray mb-0"
                  style={{ color: "#ffa630" }}
                >
                  <span style={{ color: "#2e5077" }}>
                    {event.customer_name_value}
                  </span>{" "}
                  | {event.subject}
                </p>
              </div>
            </div>
          );
        })
      ) : (
        <p className="text-center" style={{ padding: "25%", marginTop: "25%" }}>
          No Upcoming Events for you
        </p>
      )}
      <div className="card-body">
        <Link className="float-right" to="/crm/event">
          Show all
        </Link>
      </div>
    </div>
  );
}
