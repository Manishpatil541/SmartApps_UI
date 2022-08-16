import {
  BrowserRouter as Router,
  Outlet,
  Route,
  Routes,
  // useRouteMatch
} from "react-router-dom";

import "bootstrap/dist/css/bootstrap.min.css";
import "../App.css";

import "react-grid-layout/css/styles.css";
import "react-resizable/css/styles.css";

import "../datatable.scss";

import "primereact/resources/themes/bootstrap4-light-blue/theme.css";

import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";
import "primeflex/primeflex.css";

import "flag-icon-css/css/flag-icon.min.css";

import Header from "../lmt/home/header";
// import Createproject from "./createproject/createproject";
import ProjectTable from "../pmt/createproject/approvedProject";
import ProjectCreate from "../pmt/createproject/projectcreate";
import ScopedCssBaseline from "@mui/material/ScopedCssBaseline";
import RejectProject from "../pmt/createproject/rejectedProjects";
import AsignRoles from "../pmt/asignroles/asignRoles";
import EditProject from "../pmt/createproject/editProject";
import CreateProjectCode from "../pmt/createprojectcode/CreateProjectCode";
import AssignProjectCode from "../pmt/assignprojectcode/AssignProjectCode";
import ProjectReport from "../pmt/projectreport/ProjectReport";
import ConfirmrProject from "../pmt/options/confirmProject";
import ClosedProjects from "../pmt/createproject/closedProjects";
import CreateLeaves from "./leaves/leaveapplication";
import Applycompoff from "./compoff/applycompoff";
import India from "./holidays/india";
import Leaveapproval from './M-Employee leaves/leaveapproval'
import Fullday from './leaves/fullday'
import Halfday from './leaves/halfday'
import LeaveAvailability from './leaves/leaveavailability'
import Swipe from './Forgotswipe/Forgotswipe';
import Timesheet from './Timesheet/timesheet'
import EmpolyeeSearch from "./EmployeeSearch/EmployeeSearch";
import Mcompoff from "./M_Compoff/M-Compoffapprovals"
import InTime from "./Forgotswipe/intime";
import Outtime from "./Forgotswipe/Outtime";
import InOuttime from "./Forgotswipe/Inout";
import ODD from "./Forgotswipe/Odd";
import CompoffHistory from "./M_Compoff/compoffhistory"
import Mcompoffleaveapprovals from "./M_Compoff/Mcompoffleaveapprovals"
 
import Compoffapply from './compoff/compoffapply'
import Availcompoff from './compoff/availcompoff'
import Compoffavailability from './compoff/compoffavailability'
import Employeetimesheet from './M-Timesheet/employeetimesheet'
import { Component } from "react";
import MForgotSwipe from "./M-Forgotswipe/M-forgotswipe"
import LeaveHistory from "./leaves/leavehistory"
import { Box } from "@mui/material";

import Responsive from "./Components/Responsive"
import VerticalTabs from "./Components/vertical"
function LmtApp() {
  return (
    <ScopedCssBaseline>
      <Routes>
        <Route
          path="/"
          element={
            <>
              {" "}
            
                <Header />
              {/* </Box> */}
              {/* <Box mt="62px" ml="20px"> */}
                {/* <Outlet /> */}
              {/* </Box> */}
             
                {/* <Box    ml=" 320px"style={{position:"relative",top:"160px"}} >     */}
                {/* <Outlet    /> */}
                    {/* </Box>      */}
            </>
          }
        >
           <Route path="createleaves" element={<CreateLeaves />} />
          <Route path="applycompoff" element={<Applycompoff />} />
          <Route path="india" element={<India />} />
          <Route path="timesheet" element={<Timesheet />} /> 
          <Route path="Swipe" element={<Swipe />} />
          <Route path="EmpolyeeSearch" element={<EmpolyeeSearch />} /> 
           <Route path="leaveapproval" element={<Leaveapproval />} /> 
           <Route path="inTime" element={< InTime />} />
          <Route path="outtime" element={< Outtime />} />
          <Route path="inout" element={< InOuttime />} />
          <Route path="odd" element={< ODD />} />
           <Route path="applycompoff" element={< Compoffapply />} />
         
           <Route path="ManagerCompoff" element={< Mcompoff />} />
          <Route path="CompoffHistory" element={< CompoffHistory />} />
          <Route path="Mcompoffleaveapprovals" element={< Mcompoffleaveapprovals />} />
      
          <Route path="employeetimesheet" element={<Employeetimesheet />} />
          <Route path="compoffapply" element={<Compoffapply />} />
          <Route path="availcompoff" element={<Availcompoff />} />
           <Route path="compoffavailability" element={<Compoffavailability />} />
          <Route path="MforgotSwipe" element={<MForgotSwipe />} /> 
           <Route path="leaveHistory" element={<LeaveHistory />} />
         
          

           <Route path="responsive" element={<Responsive />} /> 
           <Route path="verticalTabs" element={<VerticalTabs />} /> 
        </Route>
      </Routes>
    </ScopedCssBaseline>
  );
}

export default LmtApp;
