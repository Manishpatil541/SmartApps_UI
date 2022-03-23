import React, { useState, useEffect, useContext } from "react";
import { Timeline } from "primereact/timeline";
import { Link } from "react-router-dom";
import { Card } from "primereact/card";
import { Button } from "primereact/button";
import { Calendar } from "primereact/calendar";
import { Panel } from "primereact/panel";
import { InputText } from "primereact/inputtext";
import moment from "moment";
import { Skeleton } from "primereact/skeleton";
import { ToastContext } from "../../providers/ToastProvider";
import TimelineService from "./service";
import "./Timeline.css";

const timelineService = new TimelineService();

export function TimelineList() {
  const toast = useContext(ToastContext);
  const [dates, setDates] = useState(null);
  const [disabled, setDisabled] = useState(true);
  const [activities, setActivities] = useState([]);
  const [term, setTerm] = useState("");
  const [data, setData] = useState([]);
  const [Loading, setLoading] = useState(true);

  const timelinelist = (_dates = null) => {
    if (!_dates) _dates = dates;
    timelineService
      .getTimelineList(_dates)
      .then((data) => {
        setData(data);
        setActivities(data);
        setLoading(false);
      })
      .catch((_) => toast.showWarning("There was an error fetching data"));
  };

  useEffect(() => {
    if (dates !== null) {
      if (dates[0] !== null && dates[1] !== null) {
        setDisabled(false);
      }
    }
    const startDate = moment().subtract(30, "days");
    const endDate = moment();

    timelinelist([startDate, endDate]);
    // eslint-disable-next-line
  }, [dates]);

  useEffect(() => {
    setActivities(data);
    if (term !== "") {
      const searchedData = activities.filter((obj) =>
        obj.activity.toLowerCase().includes(term.toLowerCase())
      );
      setActivities(searchedData);
      setLoading(false);
    }
    // eslint-disable-next-line
  }, [term]);

  const customizedContent = (item) => {
    if (item.types === "Customer") {
      return (
        <Card
          title={item.activity}
          subTitle={moment(item.date_time).format("LLLL")}
        >
          <Link to={"/customer/" + item.activity_id}>{item.types}</Link>
        </Card>
      );
    } else if (item.types === "Event") {
      return (
        <Card
          title={item.activity}
          subTitle={moment(item.date_time).format("LLLL")}
        >
          <Link to={"/event/" + item.activity_id}>{item.types}</Link>
        </Card>
      );
    } else if (item.types === "Inquiry") {
      return (
        <Card
          title={item.activity}
          subTitle={moment(item.date_time).format("LLLL")}
        >
          <Link to={"/inquiry/" + item.activity_id}>{item.types}</Link>
        </Card>
      );
    }
    return (
      <Card
        title={item.activity}
        subTitle={moment(item.date_time).format("LLLL")}
      >
        <Link to={"/customerpo/" + item.activity_id}>{item.types}</Link>
      </Card>
    );
  };

  return (
    <Panel header="Timeline">
      <div className="flex justify-content-between  flex-wrap mb-3">
        <div className="field" style={{ marginBottom: "0" }}>
          <div className="flex  justify-content-end">
            <Calendar
              id="range"
              className="timeline-calendar"
              numberOfMonths={2}
              value={dates}
              onChange={(e) => setDates(e.value)}
              selectionMode="range"
              placeholder="Select Range of Dates"
              yearNavigator
              yearRange="1900:2200"
              readOnlyInput
            />
            <Button
              label="Fetch"
              className="ml-2"
              onClick={() => timelinelist()}
              disabled={disabled}
            />
          </div>
        </div>
        <div className="input-search mt-2 my-md-auto my-lg-auto">
          <span className="p-input-icon-right mr-3 ">
            <i className="pi pi-search" />
            <InputText
              type="text"
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              placeholder="search"
            />
          </span>
        </div>
      </div>
      {Loading ? (
        <div className="p-fluid formgrid grid">
          <div className="field col-12 md:col-6">
            <Skeleton width="95%" height="150px" />
            <br />
            <Skeleton width="85%" height="150px" />
            <br />
            <Skeleton width="75%" height="150px" />
          </div>
          <div className="field col-12 md:col-6">
            <Skeleton width="95%" height="150px" />
            <br />
            <Skeleton width="85%" height="150px" />
            <br />
            <Skeleton width="75%" height="150px" />
          </div>
        </div>
      ) : (
        <Timeline
          align="alternate"
          value={activities}
          className="customized-timeline"
          content={customizedContent}
        />
      )}
    </Panel>
  );
}
