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

import Header from "./home/Header/Header";
// import Createproject from "./createproject/createproject";
import ProjectTable from "./createproject/approvedProject";
import ProjectCreate from "./createproject/projectcreate";
import ScopedCssBaseline from '@mui/material/ScopedCssBaseline';
import RejectProject from "./options/rejectProject";
import AsignRoles from "./asignroles/asignRoles";
import EditProject from "./createproject/editProject";
import CreateProjectCode from "./createprojectcode/CreateProjectCode";
import AssignProjectCode from "./assignprojectcode/AssignProjectCode";
import ProjectReport from "./projectreport/ProjectReport";
import ConfirmrProject from "./options/confirmProject";
import TimeSheetActivity from "./TimeSheetActivities/TimeSheetActivity";
import EmployeeConfirmation from "./employeeConfirmation/EmployeeConfirmation";
import SideNavbarHeader from "./sidenav/SideNavbar";
import Blog from "./jobRequirements/Blog";
import User from "./jobRequirements/User";
import EmployeeConfirmationDetails from "./employeeConfirmation/employeeConfirmationDetails";


function PmtApp() {

  return (
    <ScopedCssBaseline>
      <Routes>
        <Route path="/" element={<> <Header /> <Outlet /></>}>
          <Route path="projecttable" element={<ProjectTable />} />
          <Route path="projecreate" element={<ProjectCreate />} />
          <Route path="asignroles" element={<AsignRoles />} />
          <Route path="editproject/:projectId" element={<EditProject />} />
          <Route path="createprojectcode" element={<CreateProjectCode />} />
          <Route path="assignprojectcode" element={<AssignProjectCode />} />
          <Route path="projectreport" element={<ProjectReport />} />
          <Route path="timesheetactivity" element={<TimeSheetActivity />} />
          <Route path="blog" element={<Blog />} />
          <Route path="employeeconfirmation" element={<EmployeeConfirmation />} />
          <Route path="employeeconfirmationdetails" element={<EmployeeConfirmationDetails />} />
          <Route path="user" element={<User />} />
          <Route path="reject_project/:projectId" element={<RejectProject />} />
        </Route>
      </Routes>
    </ScopedCssBaseline>
  );
}

export default PmtApp;

