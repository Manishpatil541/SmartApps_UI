import React, { useState, useEffect } from "react";
import { Button } from "primereact/button";
import { Toolbar } from "primereact/toolbar";
import FinancialChart from "./FinancialChart";
import { Dialog } from "primereact/dialog";
import { Dropdown } from "primereact/dropdown";
import { InputText } from "primereact/inputtext";
import { InputTextarea } from "primereact/inputtextarea";
import PlanningService from "./service";
import "./planning.css";

const planningService = new PlanningService();

function QuarterlyPlanning() {
  const [options, setOptions] = useState({
    quarter: { choices: [] },

    department: {
      child: {
        children: {
          industry: {
            choices: [],
          },
        },
      },
    },
    year: { choices: [] },
  });

  const [displayBasic, setDisplayBasic] = useState(false);
  const [editDialogDisplay, setEditDialogDisplay] = useState(false);
  const [startDate, setStartDate] = useState("");
  const [targetDate, setTargetDate] = useState("");
  const [planningDetails, setplanningDetails] = useState();
  const [quarterData, setQuarterData] = useState([]);

  const [description, setDescription] = useState("");
  const [quarter, setQuarter] = useState("");
  const [year, setYear] = useState("");
  const [filterYear, setFilteryear] = useState([]);

  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [chartData, setChartData] = useState([]);
  const [totalChartData, setTotalChartData] = useState([]);
  const [departmentData, setDepartmentData] = useState([
    {
      industry: "",
      target_value: 0,
    },
  ]);

  const fetchYearChartData = (yearSent = selectedYear, qrtr = "Q1") => {
    planningService
      .getRevenuePlanningChart(yearSent, qrtr)
      .then((res) => {
        setTotalChartData(res);
        setChartData(res.filter((tcd) => tcd.quarter === qrtr));
      })
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    planningService
      .getRevenuePlanningOptions()
      .then((res) => setOptions(res.options))
      .catch((err) => console.error(err));
    fetchYearChartData();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const fetchPlanningList = (selYear) => {
    planningService.getRevenuePlanning().then((res) => {
      setplanningDetails(res);
      setFilteryear(res.filter((pd) => pd.year === selYear));
    });
  };

  useEffect(() => {
    fetchPlanningList(selectedYear);
  }, [selectedYear]); // eslint-disable-line react-hooks/exhaustive-deps

  const quarterFilter = (q) => {
    setQuarterData(filterYear.filter((qt) => qt.quarter === q)[0]);
    setEditDialogDisplay(true);
  };

  const dialogFuncMap = {
    displayBasic: setDisplayBasic,
  };

  const onClick = (name, position) => {
    dialogFuncMap[`${name}`](true);
  };

  const onHide = (name) => {
    dialogFuncMap[`${name}`](false);
  };

  const leftToolbarTemplate = () => {
    return (
      <Button
        label="New"
        icon="pi pi-plus"
        className="p-button-success mr-2"
        onClick={() => onClick("displayBasic")}
      />
    );
  };

  const onChangeInput = (value, key, index) => {
    setDepartmentData(
      departmentData.map((d, i) => {
        if (index === i) {
          d[key] = value;
          return d;
        } else {
          return d;
        }
      })
    );
  };

  const onChangeEditDepartmentInput = (value, key, index) => {
    let newDepartment = quarterData.department.map((d, i) => {
      if (index === i) {
        d[key] = value;
        return d;
      } else {
        return d;
      }
    });

    setQuarterData({
      ...quarterData,
      department: newDepartment,
    });
  };

  const addDepartment = () => {
    setDepartmentData([
      ...departmentData,
      {
        dept: "",
        target: 0,
      },
    ]);
    //  let newOptions = {...options};
    //  console.log(newOptions)
    // newOptions.splice(idx, 1);
    // setOptions(newOptions)
  };

  const addEditDepartment = () => {
    setQuarterData({
      ...quarterData,
      department: [
        ...quarterData.department,
        {
          industry: "",
          target_value: 0,
        },
      ],
    });
  };

  const removeItem = (idx) => {
    let newdepartmentData = [...departmentData];
    newdepartmentData.splice(idx, 1);
    setDepartmentData(newdepartmentData);
  };

  const removeEditItem = (idx) => {
    let newdepartmentData = [...quarterData.department];
    newdepartmentData.splice(idx, 1);
    setQuarterData({
      ...quarterData,
      department: newdepartmentData,
    });
  };

  const fetchQuarter = (quarterName) => {
    fetchYearChartData(selectedYear, quarterName);
    let dt = totalChartData.filter((tcd) => tcd.quarter === quarterName);
    setChartData(dt);
  };

  const onSubmitHandle = () => {
    const data = {
      department: departmentData,
      quarter: quarter,
      year: year,
      planning_description: description,
      start_date: startDate,
      target_date: targetDate,
    };

    planningService
      .postRevenuePlanning(data)
      .then((_) => {
        setDisplayBasic(false);
        setQuarter("");
        setStartDate("");
        setTargetDate("");
        setYear("");
        setDescription("");
        setDepartmentData([
          {
            industry: "",
            target_value: 0,
          },
        ]);
      })
      .catch((err) => {
        console.error(err);
      });
  };

  const onSubmitEditHandle = () => {
    planningService
      .putRevenuePlanningDetail(quarterData?.id, quarterData)
      .then((_) => {
        setEditDialogDisplay(false);
        fetchYearChartData();
        fetchPlanningList(selectedYear);
      })
      .catch((err) => console.error(err));
  };

  const footer = () => {
    return (
      <Button
        label="Submit"
        type="submit"
        style={{ width: 100, marginLeft: 800, fontSize: "0.9rem" }}
        onClick={onSubmitHandle}
      />
    );
  };

  const footerEdit = () => {
    return (
      <Button
        label="Submit"
        type="submit"
        style={{ width: 100, marginLeft: 800, fontSize: "0.9rem" }}
        onClick={onSubmitEditHandle}
      />
    );
  };

  return (
    <div>
      <Toolbar left={leftToolbarTemplate}></Toolbar>
      <div className="grid">
        <div className="col-3">
          <div
            className="grid flex-column justify-content-between"
            style={{ margin: "2rem", height: "30em", display: "flex" }}
          >
            <div className="col">
              <span>
                <Dropdown
                  value={selectedYear}
                  options={options?.year?.choices}
                  optionLabel="display_name"
                  optionValue="value"
                  filter
                  filterBy="display_name"
                  onChange={(e) => setSelectedYear(e.target.value)}
                  placeholder="Year"
                  className="quarter-item"
                />
              </span>
            </div>
            <div className="col">
              <span>
                <Button
                  label="1st Quarter"
                  className="p-button-info quarter-item"
                  onClick={() => fetchQuarter("Q1")}
                />
                <Button
                  className="p-button-info"
                  icon="pi pi-pencil"
                  onClick={() => quarterFilter("Q1")}
                />
              </span>
            </div>
            <div className="col">
              <span>
                <Button
                  label="2nd Quarter"
                  className="p-button-info quarter-item"
                  onClick={() => fetchQuarter("Q2")}
                />
                <Button
                  className="p-button-info"
                  icon="pi pi-pencil"
                  onClick={() => quarterFilter("Q2")}
                />
              </span>
            </div>

            <div className="col">
              <span>
                <Button
                  label="3rd Quarter"
                  className="p-button-info quarter-item"
                  onClick={() => fetchQuarter("Q3")}
                />
                <Button
                  className="p-button-info"
                  icon="pi pi-pencil"
                  onClick={() => quarterFilter("Q3")}
                />
              </span>
            </div>
            <div className="col">
              <span>
                <Button
                  label="4th Quarter"
                  className="p-button-info quarter-item"
                  onClick={() => fetchQuarter("Q4")}
                />
                <Button
                  className="p-button-info"
                  icon="pi pi-pencil"
                  onClick={() => quarterFilter("Q4")}
                />
              </span>
            </div>
          </div>
        </div>
        <div className="col-9">
          <h5 className="text-center" style={{ margin: 25 }}>
            Quarterly Plan - Planned vs Achieved Graph
          </h5>
          <div>
            <FinancialChart chartData={chartData} />
          </div>
        </div>
      </div>
      <div>
        <div className="card">
          <Dialog
            header="Create Plan"
            visible={displayBasic}
            style={{ width: "70vw" }}
            onHide={() => onHide("displayBasic")}
            footer={footer}
          >
            <div className="row">
              <div className="col">
                <h6>Quarter*</h6>
                <Dropdown
                  id="quarter"
                  name="quarter"
                  onChange={(e) => setQuarter(e.target.value)}
                  placeholder="Select a Quarter"
                  // style={{ width: 300 }}
                  className="ml-2"
                  options={options.quarter.choices}
                  optionLabel="display_name"
                  optionValue="value"
                  value={quarter}
                  required
                />
              </div>
              <div className="col">
                <h6>Year* </h6>
                <Dropdown
                  value={year}
                  options={options.year.choices}
                  onChange={(e) => setYear(e.target.value)}
                  id="year"
                  name="year"
                  placeholder="Select Year"
                  style={{ width: 180 }}
                  className="ml-2"
                  optionLabel="display_name"
                  optionValue="value"
                  required
                />
              </div>
              <div className="col">
                <h6>Start Date*</h6>
                <InputText
                  type="date"
                  id="start_date"
                  name="start_date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  required
                />
              </div>
              <div className="col">
                <h6>Target Date*</h6>
                <InputText
                  type="date"
                  id="target_date"
                  name="target_date"
                  value={targetDate}
                  onChange={(e) => setTargetDate(e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="p-fluid">
              <div className="field">
                <h6 style={{ marginTop: 15 }}>Brief Description</h6>
                <InputTextarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  placeholder="Enter Description"
                />
                <div className="mt-5 m-3">
                  {departmentData.map((d, idx) => {
                    return (
                      <div className="row mt-5" key={idx}>

                        <span className="p-float-label">
                          <Dropdown
                            id="industry"
                            className="col"
                            value={d.industry}
                            options={
                              options.department.child.children.industry
                                .choices
                            }
                            optionLabel="display_name"
                            filter
                            filterBy="display_name"
                            optionValue="value"
                            onChange={(e) =>
                              onChangeInput(e.target.value, "industry", idx)
                            }
                            style={{ width: 420 }}
                            required
                          />
                          <label
                            htmlFor="industry"
                            style={{ marginLeft: 20 }}
                          >
                            Department*
                          </label>
                        </span>

                        <div>
                          <span className="p-float-label">
                            <InputText
                              id="targetValue"
                              className="col ml-4"
                              value={d.target_value}
                              onChange={(e) =>
                                onChangeInput(
                                  e.target.value,
                                  "target_value",
                                  idx
                                )
                              }
                              style={{ width: 420 }}
                              required
                            />
                            <label
                              htmlFor="targetValue"
                              style={{ marginLeft: 20 }}
                            >
                              Planned Target*
                            </label>
                          </span>
                        </div>
                        <Button
                          icon="pi pi-plus"
                          onClick={addDepartment}
                          hidden={idx !== 0}
                          className="p-button-rounded p-button-text"
                        />
                        <Button
                          icon="pi pi-times"
                          className="p-button-rounded p-button-danger p-button-text"
                          hidden={idx === 0}
                          onClick={() => removeItem(idx)}
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </Dialog>

          {/* second dialog */}

          <Dialog
            header="Edit Plan"
            visible={editDialogDisplay}
            style={{ width: "70vw" }}
            onHide={() => setEditDialogDisplay(false)}
            footer={footerEdit}
          >
            <div className="row">
              <div className="col">
                <h6>Quarter*</h6>
                <Dropdown
                  id="quarter"
                  name="quarter"
                  onChange={(e) =>
                    setQuarterData({ ...quarterData, quarter: e.target.value })
                  }
                  placeholder="Select a Quarter"
                  className="ml-2"
                  options={options.quarter.choices}
                  optionLabel="display_name"
                  optionValue="value"
                  value={quarterData?.quarter || ""}
                  required
                />
              </div>
              <div className="col">
                <h6>Year* </h6>
                <Dropdown
                  value={quarterData?.year || ""}
                  options={options.year.choices}
                  onChange={(e) =>
                    setQuarterData({ ...quarterData, year: e.target.value })
                  }
                  id="year"
                  name="year"
                  placeholder="Select Year"
                  style={{ width: 180 }}
                  className="ml-2"
                  optionLabel="display_name"
                  optionValue="value"
                  required
                />
              </div>
              <div className="col">
                <h6>Start Date*</h6>

                <InputText
                  type="date"
                  id="start_date"
                  name="start_date"
                  value={quarterData?.start_date || ""}
                  onChange={(e) =>
                    setQuarterData({
                      ...quarterData,
                      start_date: e.target.value,
                    })
                  }
                  required
                />
              </div>
              <div className="col">
                <h6>Target Date*</h6>

                <InputText
                  type="date"
                  id="target_date"
                  name="target_date"
                  value={quarterData?.target_date || ""}
                  onChange={(e) =>
                    setQuarterData({
                      ...quarterData,
                      target_date: e.target.value,
                    })
                  }
                  required
                />
              </div>
            </div>
            <div className="p-fluid">
              <div className="field">
                <h6 style={{ marginTop: 15 }}>Brief Description</h6>
                <InputTextarea
                  id="planning_description"
                  name="planning_description"
                  value={quarterData?.planning_description || ""}
                  onChange={(e) =>
                    setQuarterData({
                      ...quarterData,
                      planning_description: e.target.value,
                    })
                  }
                  rows={3}
                  placeholder="Enter Description"
                />
                <div className="mt-5 m-3">
                  {quarterData?.department?.map((d, idx) => {
                    return (
                      <div className="row mt-5" key={idx}>
                        <div>
                          <span className="p-float-label">
                            <Dropdown
                              id="industry"
                              className="col"
                              value={d.industry}
                              options={
                                options.department.child.children.industry
                                  .choices
                              }
                              optionLabel="display_name"
                              filter
                              filterBy="display_name"
                              optionValue="value"
                              onChange={(e) =>
                                onChangeEditDepartmentInput(
                                  e.target.value,
                                  "industry",
                                  idx
                                )
                              }
                              style={{ width: 420 }}
                              required
                            />
                            <label
                              htmlFor="industry"
                              style={{ marginLeft: 20 }}
                            >
                              Department*
                            </label>
                          </span>
                        </div>
                        <div>
                          <span className="p-float-label">
                            <InputText
                              id="targetValue"
                              className="col ml-4"
                              value={d.target_value}
                              onChange={(e) =>
                                onChangeEditDepartmentInput(
                                  e.target.value,
                                  "target_value",
                                  idx
                                )
                              }
                              style={{ width: 420 }}
                              required
                            />
                            <label
                              htmlFor="targetValue"
                              style={{ marginLeft: 20 }}
                            >
                              Planned Target*
                            </label>
                          </span>
                        </div>
                        <Button
                          icon="pi pi-plus"
                          onClick={addEditDepartment}
                          hidden={idx !== 0}
                          className="p-button-rounded p-button-text"
                        />
                        <Button
                          icon="pi pi-times"
                          className="p-button-rounded p-button-danger p-button-text"
                          hidden={idx === 0}
                          onClick={() => removeEditItem(idx)}
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </Dialog>
          
        </div>
      </div>
    </div>
  );
}
export default QuarterlyPlanning;
