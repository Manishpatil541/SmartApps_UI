import React, { useState, useEffect, useCallback } from "react";
import { Dropdown } from "primereact/dropdown";
import { Button } from "primereact/button";

import moment from "moment";

import EventService from "../service";
import PlanAheadPanel from "./planAheadPanel";
import CompletedPlans from "./CompletedPlans";

const eventService = new EventService();

export default function PlanAhead() {
  const [customerData, setCustomerData] = useState();
  const [dropdownOptions, setDropdownOptions] = useState({
    industry: [],
    country: [],
  });
  const [selectedIndustry, setSelectedIndustry] = useState("");
  const [selectedCountry, setSelectedCountry] = useState("");
  const [lastWeek, setLastWeek] = useState();
  const [thisWeek, setThisWeek] = useState();
  const [nextWeek, setNextWeek] = useState();

  const pGetPlanAhead = () => {
    eventService
      .getPlanAhead()
      .then((res) => setCustomerData(res))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    pGetPlanAhead();
    eventService
      .getOptions()
      .then((res) =>
        setDropdownOptions({
          industry: res.industry.choices,
          country: res.country.choices,
        })
      )
      .catch((err) => console.error(err));
  }, []);

  const lastWeekData = useCallback(() => {
    const lMonday = moment()
      .subtract(1, "weeks")
      .startOf("isoWeek")
      .format("DD/MM/YYYY");
    const lFriday = moment(lMonday, "DD/MM/YYYY")
      .add(4, "day")
      .format("DD/MM/YYYY");
    if (customerData) {
      return customerData.filter(
        (c) =>
          moment(c.expiry_week, "YYYY-MM-DD") >=
            moment(lMonday, "DD/MM/YYYY") &&
          moment(c.expiry_week, "YYYY-MM-DD") <= moment(lFriday, "DD/MM/YYYY")
      );
    }
  }, [customerData]);

  const thisWeekData = useCallback(() => {
    const tMonday = moment().startOf("isoWeek").format("DD/MM/YYYY");
    const tFriday = moment(tMonday, "DD/MM/YYYY")
      .add(4, "day")
      .format("DD/MM/YYYY");
    if (customerData) {
      return customerData.filter(
        (c) =>
          moment(c.expiry_week, "YYYY-MM-DD") >=
            moment(tMonday, "DD/MM/YYYY") &&
          moment(c.expiry_week, "YYYY-MM-DD") <= moment(tFriday, "DD/MM/YYYY")
      );
    }
  }, [customerData]);

  const nextWeekData = useCallback(() => {
    const nMonday = moment()
      .add(1, "weeks")
      .startOf("isoWeek")
      .format("DD/MM/YYYY");

    const nFriday = moment(nMonday, "DD/MM/YYYY")
      .add(4, "day")
      .format("DD/MM/YYYY");

    if (customerData) {
      return customerData.filter(
        (c) =>
          moment(c.expiry_week, "YYYY-MM-DD") >=
            moment(nMonday, "DD/MM/YYYY") &&
          moment(c.expiry_week, "YYYY-MM-DD") <= moment(nFriday, "DD/MM/YYYY")
      );
    }
  }, [customerData]);

  useEffect(() => {
    setLastWeek(lastWeekData);
    setThisWeek(thisWeekData);
    setNextWeek(nextWeekData);
  }, [lastWeekData, thisWeekData, nextWeekData]);

  const onClickSearch = () => {
    eventService
      .getPlanAhead(selectedIndustry, selectedCountry)
      .then((res) => setCustomerData(res))
      .catch((err) => console.error(err));
  };

  const onClickClear = () => {
    setSelectedCountry("");
    setSelectedIndustry("");
    pGetPlanAhead();
  };

  const onSelectIndustry = (e) => {
    setSelectedIndustry(e.value);
  };

  const onSelectCountry = (e) => {
    setSelectedCountry(e.value);
  };

  return (
    <>
      <div className="mx-3 my-3 flex justify-content-center">
        <div>
          <CompletedPlans />
        </div>
        <div>
          <Dropdown
            value={selectedIndustry}
            options={dropdownOptions.industry}
            onChange={(e) => onSelectIndustry(e)}
            optionLabel="display_name"
            optionValue="value"
            placeholder="Select Industry"
            filterPlaceholder="Search Industry"
            filter
            filterBy="display_name"
            style={{ width: "220px" }}
            className="ml-2"
          />
          <Dropdown
            className="ml-2"
            value={selectedCountry}
            options={dropdownOptions.country}
            onChange={(e) => onSelectCountry(e)}
            optionLabel="display_name"
            optionValue="value"
            placeholder="Select Country"
            filterPlaceholder="Search Country"
            filter
            filterBy="display_name"
            style={{ width: "220px" }}
          />
          <Button
            label="Search"
            className="p-button-secondary ml-2"
            onClick={onClickSearch}
          />
          <Button
            label="Clear"
            className="p-button-info ml-2"
            onClick={onClickClear}
          />
        </div>
      </div>
      <div className="grid">
        <div className="col-12 lg:col-3 ">
          <PlanAheadPanel header="Last Week" value={lastWeek} />{" "}
        </div>
        <div className="col-12 lg:col-6">
          <PlanAheadPanel header="This Week" value={thisWeek} />{" "}
        </div>
        <div className="col-12 lg:col-3">
          <PlanAheadPanel header="Next Week" value={nextWeek} />{" "}
        </div>
      </div>
    </>
  );
}
