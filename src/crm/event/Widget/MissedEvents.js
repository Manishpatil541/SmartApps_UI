import { useState, useEffect } from "react";
import axios from "../../../axiosInstance";
import { Link } from "react-router-dom";
import { Card } from "react-bootstrap";
import moment from "moment";

export default function MissedEvents() {
  const [missedEvents, setMissedEvents] = useState([]);

  const getMissedEvents = () => {
    axios
      .get("/api/events/?ordering=start_date&status_type=Planned")
      .then((res) => setMissedEvents(res.data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    getMissedEvents();
  }, []);
  return (
    <>
      {missedEvents ? (
        <>
          <table className="table table-striped">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Subject</th>
                <th>Dated On</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {missedEvents
                .filter((w) => w.has_expired)
                .slice(0, 5)
                .map((mEvent) => {
                  return (
                    <tr key={mEvent.id}>
                      <td>
                        <Link to={"/event/" + mEvent.id}>
                          {mEvent.customer_name_value}
                        </Link>
                      </td>
                      <td>{mEvent.subject.substring(0, 10)}..</td>
                      <td>
                        {moment().diff(moment(mEvent.start_date), "days")} days
                        ago
                      </td>
                      <td>{mEvent.status_type}</td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
          <Card.Body>
            <Link className="float-right" to="/crm/event">
              Show all
            </Link>
          </Card.Body>
        </>
      ) : (
        <p>No Missed Events</p>
      )}
    </>
  );
}
