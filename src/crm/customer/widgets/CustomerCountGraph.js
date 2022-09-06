import { useState, useEffect, useRef, useReducer, useContext } from "react";
import { Dialog } from "primereact/dialog";
import { Button } from "primereact/button";
import { Chart } from "primereact/chart";

import { ToastContext } from "../../../providers/ToastProvider";
import { customerReducer, FILTERS } from "../reducer/CustomerReducer";
import CustomerService from "../service";

const customerService = new CustomerService();

export default function CustomerCountGraph() {
  const toast = useContext(ToastContext);

  const [filterType, setFilterType] = useState();
  const [showCustomerGraph, setShowCustomerGraph] = useState(false);
  const [basicData, setBasicData] = useState({});
  const [basicOptions, setBasicOptions] = useState({});

  const chartRef = useRef(null);

  const [state, dispatch] = useReducer(customerReducer, {
    customers: [],
    filteredCustomer: [],
  });
 console.log(state)
  useEffect(() => {
    customerService
      .getCustomerWonDateWiseCount()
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
      labels: state.filteredCustomer.map((v) => v.outcome_date),
      datasets: [
        {
          label: "Number of Customers",
          backgroundColor: "#20d077",
          data: state.filteredCustomer.map((v) => v.customers),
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
        onClick={() => setShowCustomerGraph(true)}
        onMouseOver={() => setShowCustomerGraph(true)}
      />
      <Dialog
        header="Customer Won Count Graph"
        visible={showCustomerGraph}
        style={{ width: "50vw" }}
        onHide={() => setShowCustomerGraph(false)}
      >
        <div onMouseLeave={() => setShowCustomerGraph(false)}>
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
