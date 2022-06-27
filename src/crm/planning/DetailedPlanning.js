// import React, { useState } from "react";
// import DoughnutChart from "./DoughnutChart";
// import { Toolbar } from "primereact/toolbar";
// import { Button } from "primereact/button";
// import ApexChart from "./TreeMap";
// import PlanningService from "./service";
// import { Calendar } from "primereact/calendar";
// import moment from "moment";
// import { Dropdown } from "primereact/dropdown";
// import DepartmentTreeMap from "./DepartmentTreeMap";
// import DepartmentDoughnutChart from "./DepartmentDoughnutChart";
// // import ApexChart1 from "./treemap/TreeChart";
// import ApexChart1 from "./bdeTable/TreeChart";
// import BdeCustomer from "./bdeTable/BdeTreeMap";
// import DetailedCountryData from "./countryTable/TreeChart";
// import DetailedCustomerData from "./customerTable/TreeChart";

// const planningService = new PlanningService();

// const DetailPlanning = () => {
//   const [graphData, setGraphData] = useState([]);
//   const [dates, setDates] = useState(null);
//   const [bdeData, setBdeData] = useState([]);
//   const [departmentData, setDepartmentData] = useState([]);
//   const [selectedCity, setSelectedBde] = useState({ name: "BDE Revenue" });

//   // console.log(graphData);
//   const leftToolbarTemplate = () => {
//     return (
//       <div className="row">
//         <div className="col">
//           {/* <Calendar
//             id="range"
//             className="report-calendar"
//             numberOfMonths={2}
//             value={dates}
//             onChange={(e) => setDates(e.value)}
//             selectionMode="range"
//             placeholder="Select Range of Dates"
//             yearNavigator
//             yearRange="2005:2045"
//             readOnlyInput
//           /> */}
//           {/* <Button
//             label="Fetch"
//             className="ml-2"
//             onClick={() => {
//               fetchChartData();
//               fetchBdeData();
//               fetchDepartmentTreeMapData();
//             }}
//           /> */}
//           <Dropdown
//             value={selectedCity}
//             options={cities}
//             onChange={onCityChange}
//             style={{ marginLeft: 15 }}
//             optionLabel="name"
//             placeholder="Select Graph"
//           />
//         </div>
//       </div>
//     );
//   };

//   const fetchChartData = () => {
//     let sd = moment(dates[0]).format("YYYY-MM-DD");
//     let td = moment(dates[1]).format("YYYY-MM-DD");
//     planningService.
//       getRevenuePlanningTreeMapData(sd, td).then((res) => {
//         setGraphData(res);
//       });
//   };

//   const fetchDepartmentTreeMapData = () => {
//     let sd = moment(dates[0]).format("YYYY-MM-DD");
//     let td = moment(dates[1]).format("YYYY-MM-DD");
//     planningService.getDepartmentTreeMapData(sd, td).then((res) => {
//       setDepartmentData(res);
//     });
//   };

//   const fetchBdeData = () => {
//     let sd = moment(dates[0]).format("YYYY-MM-DD");
//     let td = moment(dates[1]).format("YYYY-MM-DD");
//     planningService
//       .getRevenuePlanningBdeDepartmentData(sd, td).then((res) => {
//         setBdeData(res);
//         console.log(res);
//       });
//   };

//   const cities = [{ name: "BDE" },
//   { name: "Customer" },
//   { name: "Department" },
//   { name: "Region" }];

//   const onCityChange = (e) => {
//     setSelectedBde(e.value);
//   };

//   return (
//     <div>
//       {/* <Toolbar left={leftToolbarTemplate}></Toolbar> */}
//       <div className="row">
//         <ApexChart1 />
//         {/* {selectedCity.name == "BDE" ? (
//           <ApexChart1/>
//           ) : (
//             <DetailedCustomerData/>
//           )}
//           {selectedCity.name == "Customer" ? (
//             <DoughnutChart graphData={graphData} />
//           ) : (
//             <DepartmentDoughnutChart departmentData={departmentData} />
//           )} */}
//       </div>

//     </div>
//   );
// };
// export default DetailPlanning;

import React, { useState } from "react";
import DoughnutChart from "./DoughnutChart";
import { Toolbar } from "primereact/toolbar";
import { Button } from "primereact/button";
import ApexChart from "./TreeMap";
import PlanningService from "./service";
import { Calendar } from "primereact/calendar";
import moment from "moment";
import { Dropdown } from "primereact/dropdown";
import DepartmentTreeMap from "./DepartmentTreeMap";
import DepartmentDoughnutChart from "./DepartmentDoughnutChart";

const planningService = new PlanningService();

const DetailPlanning = () => {
  const [graphData, setGraphData] = useState([]);
  const [dates, setDates] = useState(null);
  const [bdeData, setBdeData] = useState([]);
  const [departmentData, setDepartmentData] = useState([]);
  const [selectedCity1, setSelectedCity1] = useState({ name: "BDE Revenue" });
 
  console.log(graphData);
  const leftToolbarTemplate = () => {
    return (
      <div className="row">
        <div className="col">
          <Calendar
            id="range"
            className="report-calendar"
            numberOfMonths={2}
            value={dates}
            onChange={(e) => setDates(e.value)}
            selectionMode="range"
            placeholder="Select Range of Dates"
            yearNavigator
            yearRange="2005:2045"
            readOnlyInput
          />
          <Button
            label="Fetch"
            className="ml-2"
            onClick={() => {
              fetchChartData();
              fetchBdeData();
              fetchDepartmentTreeMapData();
            }}
          />
          <Dropdown
            value={selectedCity1}
            options={cities}
            onChange={onCityChange}
            style={{ marginLeft: 15 }}
            optionLabel="name"
            placeholder="Select Graph"
          />
        </div>
      </div>
    );
  };

  const fetchChartData = () => {
    let sd = moment(dates[0]).format("YYYY-MM-DD");
    let td = moment(dates[1]).format("YYYY-MM-DD");
    planningService.getRevenuePlanningTreeMapData(sd, td).then((res) => {
      setGraphData(res);
    });
  };

  const fetchDepartmentTreeMapData = () => {
    let sd = moment(dates[0]).format("YYYY-MM-DD");
    let td = moment(dates[1]).format("YYYY-MM-DD");
    planningService.getDepartmentTreeMapData(sd, td).then((res) => {
      setDepartmentData(res);
    });
  };

  const fetchBdeData = () => {
    let sd = moment(dates[0]).format("YYYY-MM-DD");
    let td = moment(dates[1]).format("YYYY-MM-DD");
    planningService
      .getRevenuePlanningBdeDepartmentData(sd, td).then((res) => {
        setBdeData(res);
        console.log(res);
      });
  };

  const cities = [{ name: "BDE Revenue" }, { name: "Department Revenue" }];

  const onCityChange = (e) => {
    setSelectedCity1(e.value);
  };

  return (
    <div>
      <Toolbar left={leftToolbarTemplate}></Toolbar>
      <div className="row">
        <div className="col-7" style={{}}>
          {selectedCity1.name == "BDE Revenue" ? (
            <ApexChart graphData={graphData} />
          ) : (
            <DepartmentTreeMap departmentData={departmentData} />
          )}
        </div>
        <div className="col-5">
          {selectedCity1.name == "BDE Revenue" ? (
            <DoughnutChart graphData={graphData} />
          ) : (
            <DepartmentDoughnutChart departmentData={departmentData} />
          )}
        </div>
      </div>
    </div>
  );
};
export default DetailPlanning;

