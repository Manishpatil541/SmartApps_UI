import { useState } from "react";
import { Dialog } from "primereact/dialog";
import { Panel } from "primereact/panel";
import moment from "moment";

import "./widget.scss";

export default function DailyTasks({
  events,
  reminder,
  reminderEvent,
  weekPlans,
}) {
  const [displayPosition, setDisplayPosition] = useState(false);
  const [position, setPosition] = useState("center");

  const dialogFuncMap = {
    displayPosition: setDisplayPosition,
  };

  const onClick = (name, position) => {
    dialogFuncMap[`${name}`](true);

    if (position) {
      setPosition(position);
    }
  };

  const onHide = (name) => {
    dialogFuncMap[`${name}`](false);
  };

  return (
    <>
      <button
        className="btn btn-primary mr-4 d-inline"
        onClick={() => onClick("displayPosition", "top")}
      >
        Daily Tasks
      </button>
      <Dialog
        key="daily tasks dialog"
        visible={displayPosition}
        position={position}
        modal
        style={{ width: "80vw" }}
        onHide={() => onHide("displayPosition")}
        draggable={false}
        resizable={false}
        header={`Daily Tasks for ${moment().format("DD-MM-YYYY")}`}
      >
        <div key="row-1" className="grid my-3">
          <Panel header="Customer Note Reminders" className="col-12 lg:col-6 md:col-12 task-scroll">
            {reminder.length !== 0 ? (
              reminder.map((remind) => {
                return (
                  <div key={remind.id} className="d-block py-2 border-bottom ">
                    <div>
                      <p
                        className="font-weight-semibold text-gray mb-0"
                        style={{ color: "#ffa630" }}
                      >
                        <span style={{ color: "#2e5077" }}>
                          {remind.customer_name.slice(0, 25)}
                          {".."}
                        </span>{" "}
                        | {moment(remind.remind_on).format("HH:mm")}
                      </p>
                    </div>
                  </div>
                );
              })
            ) : (
              <p>No Reminders</p>
            )}
          </Panel>

          <Panel header="General Note Reminders" className="col-12 lg:col-6 md:col-12 task-scroll">
            {reminderEvent.length !== 0 ? (
              reminderEvent.map((remind) => {
                return (
                  <div key={remind.id} className="d-block py-2 border-bottom">
                    <div>
                      <p
                        className="font-weight-semibold text-gray mb-0"
                        style={{ color: "#ffa630" }}
                      >
                        <span style={{ color: "#2e5077" }}>
                          {remind.message.slice(0, 30)}
                          {".."}
                        </span>{" "}
                        | {moment(remind.remind_on).format("HH:mm")}
                      </p>
                    </div>
                  </div>
                );
              })
            ) : (
              <p>No Reminders</p>
            )}
          </Panel>
        </div>
        <div key="row-2" className="grid my-3">
          <Panel header="Event Reminder" className="col-12 lg:col-6 md:col-12 task-scroll">
            {events.length !== 0 ? (
              events.map((event) => {
                return (
                  <div key={event.id} className="d-block py-2 border-bottom">
                    <div>
                      <p
                        className="font-weight-semibold text-gray mb-0"
                        style={{ color: "#ffa630" }}
                      >
                        <span style={{ color: "#2e5077" }}>
                          {event.customer_name_value.slice(0, 15)}
                          {".."}
                        </span>{" "}
                        | {event.activity_type}
                      </p>
                    </div>
                  </div>
                );
              })
            ) : (
              <p>No Events</p>
            )}
          </Panel>

          <Panel header="This Week Plans Reminder" className="col-12 lg:col-6 md:col-12 task-scroll">
            {weekPlans.length !== 0 ? (
              weekPlans.map((remind) => {
                return (
                  <div
                    key={remind.customer_name}
                    className="d-block py-2 border-bottom"
                  >
                    <div>
                      <small
                        className="text_muted"
                        style={{ color: "blue", fontWeight: "lighter" }}
                      >
                        {remind.industry} | {remind.country}
                      </small>
                      <p
                        className="font-weight-semibold text-gray mb-0"
                        style={{ color: "#ffa630" }}
                      >
                        <span style={{ color: "#2e5077" }}>
                          {remind.customer_name}
                        </span>
                      </p>
                    </div>
                  </div>
                );
              })
            ) : (
              <p>No Week Plans</p>
            )}
          </Panel>
        </div>
      </Dialog>
    </>
  );
}
