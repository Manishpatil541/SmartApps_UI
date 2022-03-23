import { useState, useEffect, useContext } from "react";
import { Dialog } from "primereact/dialog";
import { TabView, TabPanel } from "primereact/tabview";
import { Calendar } from "primereact/calendar";
import { Button } from "primereact/button";
import moment from "moment";

import { ToastContext } from "../../../providers/ToastProvider";
import EventService from "../service";
import "./planAhead.scss";

const eventService = new EventService();

export default function CompletedPlans() {
  const [completedSideBar, setCompletedSideBar] = useState(false);
  const [dates, setDates] = useState(null);
  const [filteredData, setFilteredData] = useState({
    completed: [],
    partially_completed: [],
    not_available: [],
    yet_to_start: [],
    next_week: [],
    timestamp: [],
  });
  const [disabled, setDisabled] = useState(true);

  const toast = useContext(ToastContext);

  useEffect(() => {
    if (dates !== null) {
      if (dates[0] !== null && dates[1] !== null) {
        setDisabled(false);
      }
    }
  }, [dates]);

  const onClickMoreDetail = () => {
    setCompletedSideBar(true);
  };

  const matchFilter = (filteringData) => {
    let completed = [];
    let partially_completed = [];
    let not_available = [];
    let yet_to_start = [];
    let timestamp = [];
    let next_week = [];
    filteringData.map((fData) => {
      if (
        fData.plan_ahead_types.log[fData.plan_ahead_types.log.length - 1]
          .value === "Completed"
      ) {
        completed.push(fData);
      } else if (
        fData.plan_ahead_types.log[fData.plan_ahead_types.log.length - 1]
          .value === "Yet to Start"
      ) {
        yet_to_start.push(fData);
      } else if (
        fData.plan_ahead_types.log[fData.plan_ahead_types.log.length - 1]
          .name === "Timestamp"
      ) {
        timestamp.push(fData);
      } else if (
        fData.plan_ahead_types.log[fData.plan_ahead_types.log.length - 1]
          .value === "Not Available"
      ) {
        not_available.push(fData);
      } else if (
        fData.plan_ahead_types.log[fData.plan_ahead_types.log.length - 1]
          .value === "Partially Complete"
      ) {
        partially_completed.push(fData);
      } else if (
        fData.plan_ahead_types.log[fData.plan_ahead_types.log.length - 1]
          .value === "Next Week"
      ) {
        next_week.push(fData);
      }
      return setFilteredData({
        ...filteredData,
        completed: completed,
        yet_to_start: yet_to_start,
        timestamp: timestamp,
        not_available: not_available,
        partially_completed: partially_completed,
        next_week: next_week,
      });
    });
  };

  const onClickSearchDatePicker = () => {
    eventService
      .getPlanAheadWithinDates(dates)
      .then((res) => matchFilter(res))
      .catch((_) => toast.showError("Ouch Something Wrong Happened"));
  };

  const header = (
    <div>
      <Calendar
        id="range"
        value={dates}
        onChange={(e) => setDates(e.value)}
        selectionMode="range"
        readOnlyInput
        placeholder="Select Range of Dates"
        numberOfMonths={2}
        className="spl-date-picker ml-2"
        yearNavigator
        yearRange="2000: 2300"
        style={{ width: "200px !important" }}
        showIcon
      />
      <Button
        className="p-button-secondary ml-2 inline"
        label="Search"
        onClick={onClickSearchDatePicker}
        disabled={disabled}
      />
    </div>
  );

  return (
    <>
      <Dialog
        visible={completedSideBar}
        style={{ width: "60vw" }}
        header={header}
        onHide={() => setCompletedSideBar(false)}
        position="top"
        className="custom-tab-panel"
      >
        <TabView>
          <TabPanel header="Completed">
            {filteredData.completed.length === 0
              ? "No Data to show"
              : filteredData.completed.map((ff) => {
                  return (
                    <div key={ff.company_name}>
                      <p>
                        <strong>{ff.customer_name}</strong> Completed on{" "}
                        {moment(ff.modified_on).format(
                          "MMMM Do YYYY, h:mm:ss a"
                        )}
                      </p>
                    </div>
                  );
                })}
          </TabPanel>
          <TabPanel header="Yet to Start">
            {filteredData.yet_to_start.length === 0
              ? "No Data to show"
              : filteredData.yet_to_start.map((c) => {
                  return (
                    <div key={c.company_name}>
                      <p>
                        <strong>{c.customer_name}</strong> added on{" "}
                        {moment(c.modified_on).format(
                          "MMMM Do YYYY, h:mm:ss a"
                        )}
                      </p>
                    </div>
                  );
                })}
          </TabPanel>
          <TabPanel header="Time Stamp">
            {filteredData.timestamp.length === 0
              ? "No Data to show"
              : filteredData.timestamp.map((c) => {
                  return (
                    <div key={c.company_name}>
                      <p>
                        <strong>{c.customer_name}</strong> Time Stamped on{" "}
                        {moment(c.modified_on).format(
                          "MMMM Do YYYY, h:mm:ss a"
                        )}
                      </p>
                    </div>
                  );
                })}
          </TabPanel>
          <TabPanel header="Next Week">
            {filteredData.next_week.length === 0
              ? "No Data to show"
              : filteredData.next_week.map((c) => {
                  return (
                    <div key={c.company_name}>
                      <p>
                        <strong>{c.customer_name}</strong> Changed to next week
                        on{" "}
                        {moment(c.modified_on).format(
                          "MMMM Do YYYY, h:mm:ss a"
                        )}
                      </p>
                    </div>
                  );
                })}
          </TabPanel>
          <TabPanel header="Partially Completed">
            {filteredData.partially_completed.length === 0
              ? "No Data to show"
              : filteredData.partially_completed.map((c) => {
                  return (
                    <div key={c.company_name}>
                      <p>
                        <strong>{c.customer_name}</strong> Partially completed
                        on{" "}
                        {moment(c.modified_on).format(
                          "MMMM Do YYYY, h:mm:ss a"
                        )}
                      </p>
                    </div>
                  );
                })}
          </TabPanel>
          <TabPanel header="Not Available">
            {filteredData.not_available.length === 0
              ? "No Data to show"
              : filteredData.not_available.map((c) => {
                  return (
                    <div key={c.company_name}>
                      <p>
                        <strong>{c.customer_name}</strong> Not Available on{" "}
                        {moment(c.modified_on).format(
                          "MMMM Do YYYY, h:mm:ss a"
                        )}
                      </p>
                    </div>
                  );
                })}
          </TabPanel>
        </TabView>
      </Dialog>

      <Button
        label="More Info"
        className="p-button-success ml-2"
        onClick={onClickMoreDetail}
      />
    </>
  );
}
