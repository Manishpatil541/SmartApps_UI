import React, { useState, useEffect } from "react";
import { Button } from "primereact/button";
import { Toolbar } from "primereact/toolbar";
import { Dialog } from "primereact/dialog";
import { Dropdown } from "primereact/dropdown";
import { InputText } from "primereact/inputtext";
import PlanningService from "../service";
import StackedGraph from "./StackedGraph";
import BdeStackedGraph from "./BdeStackedGraph";


const planningService = new PlanningService();

function PlanningChart() {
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

  const [bdeOptions, setBdeOptions] = useState({
    bde: {
      choices: [],
    },
  });

  // console.log(bdeOptions)
  const [displayBasic1, setDisplayBasic1] = useState(false);
  const [displayBasic, setDisplayBasic] = useState(false);
  const [displayBasic2, setDisplayBasic2] = useState(false);
  const [editDialogDisplay, setEditDialogDisplay] = useState(false);

  const [planningDetails, setplanningDetails] = useState();
  const [quarterData, setQuarterData] = useState([]);

  const [description, setDescription] = useState("");
  const [quarter, setQuarter] = useState("");
  const [year, setYear] = useState("");
  const [bdeYear, setBdeYear] = useState("");
  const [filterYear, setFilteryear] = useState([]);
  const [selectedGraph, setSelectedGraph] = useState(null);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [chartData, setChartData] = useState([]);
  const [totalChartData, setTotalChartData] = useState([]);
  const [target, setTarget] = useState("");
  const [BdeTarget, setBdeTarget] = useState("");
  const [industry, setIndustry] = useState("");
  const [bde, setBde] = useState("");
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
  }, []);

  useEffect(() => {
    planningService
      .getBdeOptions()
      .then((res) => setBdeOptions(res.options))
      .catch((err) => console.error(err));

  }, []);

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
      <div className="row">
        <div className="col">
          <Dropdown value={selectedGraph} options={cities}
            onChange={onCityChange}
            optionLabel="name"
            placeholder="Select a Option"
            style={{ width: 180 }}
          />

        </div>
        <div className="col">
          <Button
            label="Department"
            onChange={onCityChange}
            icon="pi pi-plus"
            className="p-button-success mr-2"
            onClick={() => onClick("displayBasic")}
          />
        </div>
        <div className="col">
          <Button
            label="BDE"
            icon="pi pi-plus"
            className="p-button-success mr-2"
            onClick={() => onClick1("displayBasic1")}
          />
        </div>

      </div>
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

  const onSubmitHandle1 = () => {
    const data = {
      bde_name: bde,
      target_value: BdeTarget,
      year: bdeYear,
    };
    planningService
      .postBdePlanning(data)
      .then((_) => {
        setDisplayBasic(false);
        setDisplayBasic1(false)
        setBdeYear("");
        setBde("");
        setBdeTarget("");
      })
      .catch((err) => {
        console.error(err);
      });
  };

  const onSubmitHandle = () => {
    const data = {
      industry: industry,
      target_value: target,
      year: year,
    };
    planningService
      .postDepartmentPlanning(data)
      .then((_) => {
        setDisplayBasic(false);
        setDisplayBasic2(false)
        setYear("");
        setIndustry("");
        setTarget("");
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
        style={{ width: 100, marginLeft: 200, fontSize: "0.9rem" }}
        onClick={onSubmitHandle}
      />
    );
  };

  const footer1 = () => {
    return (
      <Button
        label="Submit"
        type="submit"
        style={{ width: 100, marginLeft: 200, fontSize: "0.9rem" }}
        onClick={onSubmitHandle1}
      />
    );
  };

  const cities = [
    { name: 'Department' },
    { name: 'BDE' },
  ];

  const onCityChange = (e) => {
    setSelectedGraph(e.value);
  }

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

  const dialogFuncMap1 = {
    'displayBasic1': setDisplayBasic1,

  }

  const onClick1 = (name, position) => {
    dialogFuncMap1[`${name}`](true);

  }

  const onHide1 = (name) => {
    dialogFuncMap1[`${name}`](false);
  }

  return (
    <div>
      <Toolbar left={leftToolbarTemplate}></Toolbar>
      <div className="grid">
        <div className="col-0.5">
          <div
            className="grid flex-column justify-content-between"
            style={{ margin: "2rem", height: "30em", display: "flex" }}
          >
          
          </div>
        </div>
        <div className="col-11.5" >
          <h5 className="text-center" style={{ margin: 25 }}>

          </h5>
          <div  >
            {selectedGraph?.name === "Department" ?
              <StackedGraph />
              :
              <BdeStackedGraph />
            }
          </div>
        </div>
      </div>

      <div className="card">
        <Dialog
          header="Create Plan"
          visible={displayBasic}
          style={{ width: "700px" }}
          onHide={() => onHide("displayBasic")}
          footer={footer}
        >
          <div className="row">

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
            />
          </div>
          <div className="row">
            <div style={{ marginTop: "25px" }}>
              {departmentData.map((d, idx) => {
                return (
                  <div className="row " key={idx}>
                    <div className="col">
                      <span className="p-float-label">
                        <Dropdown
                          id="industry"
                          className="col"
                          value={industry}
                          options={
                            options.department.child.children.industry
                              .choices
                          }
                          optionLabel="display_name"
                          filter
                          filterBy="display_name"
                          optionValue="value"
                          onChange={(e) =>
                            setIndustry(e.target.value, "industry", idx)
                          }
                          style={{ width: 280, marginLeft: 20 }}

                        />
                        <label
                          htmlFor="industry"
                          style={{ marginLeft: 80 }}
                        >
                          Select Department*
                        </label>
                      </span>
                    </div>
                    <div className="col">
                      <span className="p-float-label">
                        <InputText
                          id="targetValue"
                          className="col ml-4"
                          value={target}
                          onChange={(e) =>
                            setTarget(
                              e.target.value,
                              "target_value",
                              idx
                            )
                          }
                          style={{ width: 280, height: 50 }}

                        />
                        <label
                          htmlFor="targetValue"
                          style={{ marginLeft: 50 }}
                        >
                          Enter Target Value
                        </label>
                      </span>
                    </div>
                  </div>
                );
              })}

            </div>
          </div>
        </Dialog>
      </div>

      {/* {dialog 2} */}

      <Dialog header="Create Plan"
        visible={displayBasic1}
        style={{ width: '50vw' }}
        onHide={() => onHide1('displayBasic1')}
        footer={footer1}
      >
        <div className="row">
          <h6>Year* </h6>
          <Dropdown
            value={bdeYear}
            options={options.year.choices}
            onChange={(e) => setBdeYear(e.target.value)}
            id="year"
            name="year"
            placeholder="Select Year"
            style={{ width: 180 }}
            className="ml-2"
            optionLabel="display_name"
            optionValue="value"
          />
        </div>
        <div className="row">
          <div style={{ marginTop: "25px" }}>
            {departmentData.map((d, idx) => {
              return (
                <div className="row " key={idx}>
                  <div className="col">
                    <span className="p-float-label">
                      <Dropdown
                        id="industry"
                        className="col"
                        value={bde}
                        options={
                          bdeOptions.bde.choices
                        }
                        optionLabel="display_name"
                        filter
                        filterBy="display_name"
                        optionValue="value"
                        onChange={(e) =>
                          setBde(e.target.value, "bde", idx)
                        }
                        style={{ width: 280, marginLeft: 20 }}

                      />
                      <label
                        htmlFor="industry"
                        style={{ marginLeft: 30 }}
                      >
                        Select Bde*
                      </label>
                    </span>
                  </div>
                  <div className="col">
                    <span className="p-float-label">
                      <InputText
                        id="targetValue"
                        className="col ml-4"
                        value={BdeTarget}
                        onChange={(e) =>
                          setBdeTarget(
                            e.target.value,
                            "target_value",
                            idx
                          )
                        }
                        style={{ width: 280, height: 50 }}
                      />
                      <label
                        htmlFor="targetValue"
                        style={{ marginLeft: 50 }}
                      >
                        Enter Target Value
                      </label>
                    </span>
                  </div>
                </div>
              );
            })}

          </div>
        </div>
      </Dialog>
    </div>
  );
}
export default PlanningChart;
