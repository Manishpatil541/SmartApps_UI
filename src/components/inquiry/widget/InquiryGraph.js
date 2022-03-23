import { useState, useEffect, useRef, useReducer, useContext } from "react";
import { Dialog } from "primereact/dialog";
import { Button } from "primereact/button";
import { Chart } from "primereact/chart";

import { ToastContext } from "../../../providers/ToastProvider";
import { inquiryReducer, FILTERS } from "../reducer/InquiryReducer";
import InquiryService from "../service";
import "../inquiry.scss";

const inquiryService = new InquiryService();

export default function InquiryGraph() {
  const toast = useContext(ToastContext);

  const [filterType, setFilterType] = useState();
  const [showInquiryGraph, setShowInquiryGraph] = useState(false);
  const [basicData, setBasicData] = useState({});
  const [basicOptions, setBasicOptions] = useState({});

  const chartRef = useRef(null);

  const [state, dispatch] = useReducer(inquiryReducer, {
    inquiry: [],
    filteredInquiry: [],
  });

  useEffect(() => {
    inquiryService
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
      labels: state.filteredInquiry.map((v) => v.date),
      datasets: [
        {
          label: "Number of Inquirys",
          backgroundColor: "#007be5",
          data: state.filteredInquiry.map((v) => v.inquiry),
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
        onClick={() => setShowInquiryGraph(true)}
        onMouseOver={() => setShowInquiryGraph(true)}
      />
      <Dialog
        header="Inquiry Count Graph"
        visible={showInquiryGraph}
        style={{ width: "50vw" }}
        onHide={() => setShowInquiryGraph(false)}
      >
        <div onMouseLeave={() => setShowInquiryGraph(false)}>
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
