import { useState, useEffect, useRef, useReducer, useContext } from "react";
import { Dialog } from "primereact/dialog";
import { Button } from "primereact/button";
import { Chart } from "primereact/chart";

import { ToastContext } from "../../../providers/ToastProvider";
import { eventReducer, FILTERS } from "./reducer/eventReducer";
import EventService from "../service";
import "../event.scss";

const eventService = new EventService();

export default function EventCountGraph() {
  const toast = useContext(ToastContext);

  const [filterType, setFilterType] = useState();
  const [showEventGraph, setShowEventGraph] = useState(false);
  const [basicData, setBasicData] = useState({});
  const [basicOptions, setBasicOptions] = useState({});

  const chartRef = useRef(null);

  const [state, dispatch] = useReducer(eventReducer, {
    events: [],
    filteredEvents: [],
  });

  useEffect(() => {
    eventService
      .getDateWiseCount()
      .then((response) => {
        dispatch({ type: "set", payload: response });

        // set default filter
        setFilterType(FILTERS.ONE_YEAR);
        dispatch({ type: FILTERS.ONE_YEAR });
      })
      .catch((_) => toast.showWarning("There was an error fetching data"));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const filterOptions = [
    { name: "Today", value: FILTERS.TODAY },
    { name: "Five Days", value: FILTERS.FIVE_DAYS },
    { name: "One Month", value: FILTERS.ONE_MONTH },
    { name: "Six Months", value: FILTERS.SIX_MONTH },
    { name: "One Year", value: FILTERS.ONE_YEAR },
    { name: "Max", value: FILTERS.MAX },
  ];

  useEffect(() => {
    setBasicData({
      labels: state.filteredEvents.map((v) => v.date),
      datasets: [
        {
          label: "Number of Events",
          backgroundColor: "#f9c851",
          data: state.filteredEvents.map((v) => v.events),
        },
      ],
    });

    setBasicOptions({
      legend: false,
      scales: state.scales,
    });
  }, [state]);

  const handlebtnFilterChange = (fltrVal) => {
    setFilterType(fltrVal);
    dispatch({ type: fltrVal });
  };

  return (
    <>
      <Button
        icon="pi pi-chart-bar"
        className="p-button-success p-button-text"
        onClick={() => setShowEventGraph(true)}
        onMouseOver={() => setShowEventGraph(true)}
      />
      <Dialog
        header="Event Count Graph"
        visible={showEventGraph}
        style={{ width: "50vw" }}
        onHide={() => setShowEventGraph(false)}
      >
        <div onMouseLeave={() => setShowEventGraph(false)}>
          <>
            <span className="p-buttonset mb-3">
              <Button
                id="0"
                label={filterOptions[0].name}
                onClick={() => handlebtnFilterChange(filterOptions[0].value)}
                className={
                  (filterType === 0
                    ? "p-button-success"
                    : "p-button-text p-button-plain") + " ml-1"
                }
              />
              <Button
                id="1"
                label={filterOptions[1].name}
                onClick={() => handlebtnFilterChange(filterOptions[1].value)}
                className={
                  (filterType === 1
                    ? "p-button-success"
                    : "p-button-text p-button-plain") + " ml-1"
                }
              />
              <Button
                id="2"
                label={filterOptions[2].name}
                onClick={() => handlebtnFilterChange(filterOptions[2].value)}
                className={
                  (filterType === 2
                    ? "p-button-success"
                    : "p-button-text p-button-plain") + " ml-1"
                }
              />
              <Button
                id="3"
                label={filterOptions[3].name}
                onClick={() => handlebtnFilterChange(filterOptions[3].value)}
                className={
                  (filterType === 3
                    ? "p-button-success"
                    : "p-button-text p-button-plain") + " ml-1"
                }
              />
              <Button
                id="4"
                label={filterOptions[4].name}
                onClick={() => handlebtnFilterChange(filterOptions[4].value)}
                className={
                  (filterType === 4
                    ? "p-button-success"
                    : "p-button-text p-button-plain") + " ml-1"
                }
              />
              <Button
                id="5"
                label={filterOptions[5].name}
                onClick={() => handlebtnFilterChange(filterOptions[5].value)}
                className={
                  (filterType === 5
                    ? "p-button-success"
                    : "p-button-text p-button-plain") + " ml-1"
                }
              />
            </span>
            <Chart
              ref={chartRef}
              type="bar"
              data={basicData}
              options={basicOptions}
            />
          </>
        </div>
      </Dialog>
    </>
  );
}
