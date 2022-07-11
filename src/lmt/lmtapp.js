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

import LeaveAvailability from "./leaveavailability";
import CustomizedDialogs from "./fullday";
import LeaveHistory from "./leaves/leavehistory";
import Swipe from "./Forgotswipe/Forgotswipe";
import Timesheet from "./Timesheet/timesheet";
import EmpolyeeSearch from "./EmployeeSearch/EmployeeSearch";

function LmtApp() {
  return (
    <ScopedCssBaseline>
      <Routes>
        <Route
          path="/"
          element={
            <>
              {" "}
              <Header /> <Outlet />
            </>
          }
        >
          <Route path="createLeaves" element={<CreateLeaves />} />
          <Route path="applycompoff" element={<Applycompoff />} />
          <Route path="india" element={<India />} />
          <Route path="timesheet" element={<Timesheet />} />

          <Route path="Swipe" element={<Swipe />} />
          <Route path="EmpolyeeSearch" element={<EmpolyeeSearch />} />
          {/* <Route path="halfday" element={<Halfday />} /> */}
          {/* <Route path="leave" element={<LeaveHistory />} /> */}
          {/* <Route path="dialogue" element={<CustomizedDialogs />} /> */}
          {/* <Route path="projecreate" element={<ProjectCreate />} />
            <Route path="asignroles" element={<AsignRoles />} />
            <Route path="editproject/:projectId" element={<EditProject />} />
            <Route path="createprojectcode" element={<CreateProjectCode />} />
            <Route path="assignprojectcode" element={<AssignProjectCode />} />
            <Route path="projectreport" element={<ProjectReport />} />
            <Route
              path="confirm_project/:projectId"
              element={<ConfirmrProject />}
            />
            <Route
              path="reject_project/:projectId"
              element={<RejectProject />}
            />  */}
          {/* <Route
              path="closed_project/:projectId"
              element={<ClosedProjects />}
            /> */}
        </Route>
      </Routes>
    </ScopedCssBaseline>
  );
}

export default LmtApp;
