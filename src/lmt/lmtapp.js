import {
  BrowserRouter as Router,
  Outlet,
  Route,
  Routes,
  // useRouteMatch
} from "react-router-dom";
import React, { useState, useEffect, useCallback } from "react";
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
import CreateLeaves from "./leaves/EmployeeLeaves/LeaveApplication";
import Holiday from "./holidays/holiday";

import Fullday from "./leaves/EmployeeLeaves/Fullday";
import Halfday from "./leaves/EmployeeLeaves/Halfday";
import LeaveAvailability from "./leaves/EmployeeLeaves/LeaveAvailability";
// import Timesheet from "./Timesheet/TimeSheetPage";
import TimeSheetPage from "./Timesheet/EmployeeTimesheet/TimeSheetPage";

import EmpolyeeSearch from "./EmployeeSearch/EmployeeSearch";
import Employeetimesheet from "./Timesheet/managerTimesheet/employeetimesheet";
import LeaveHistory from "./leaves/EmployeeLeaves/LeaveHistory";
import { Box } from "@mui/material";
import ManiCompoff from "./Compoff/./EmployeeCompoff/MainCompoff";
import Manangercompoff from "./Compoff/ManagerCompoff/ManagerLeaveApproval";
import HeaderLMT from "../lmt/home/header";
import Swipe from "./ForgotSwipe/EmployeeForgotSwipe/Forgotswipe";
import MForgotSwipe from "./ForgotSwipe/ManagerForgotSwipe/ManagerSwipeApproval";
import Leaveapproval from "./leaves/ManagerLeaves/LeavesTabPage";
import PolicyService from "../mt/policy/policyservice.js";
import { connect } from "react-redux";
import { LMT } from "../userRoles";
import RolePermissionLayout from "../RolePermissionLayout";
import BirthdayList from "./EmployeeSearch/BirthdayList";
import TimeSheet from "./Timesheet/EmployeeTimesheet/TimeSheet";

const payslipservice = new PolicyService();

function LmtApp({ user }) {
  const [profileDetail, setProfileDetail] = useState({});

  const getProfile = React.useCallback(() => {
    if (user) {
      payslipservice
        .getProfileDetails(user)
        .then((response) => setProfileDetail(response))
        .catch((err) => console.error(err));
    }
  }, [user]);

  useEffect(() => {
    getProfile();
  }, [getProfile]);

  let userRole = profileDetail.role;
  let userGroup = profileDetail.group;

  return (
    <ScopedCssBaseline>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <HeaderLMT />
              <Outlet />
            </>
          }
        >
          <Route path="createleaves" element={<CreateLeaves />} />
          <Route path="compoff" element={<ManiCompoff />} />
          <Route path="holiday" element={<Holiday />} />
          <Route path="timesheet" element={<TimeSheet />} />
          <Route path="Swipe" element={<Swipe />} />
          <Route path="empolyeeSearch" element={<EmpolyeeSearch />} />

          <Route
            exact
            path="managerCompoff"
            element={
              <RolePermissionLayout userRole={userRole} allowedRoles={LMT}>
                <Manangercompoff />
              </RolePermissionLayout>
            }
          />
          <Route
            exact
            path="leaveapproval"
            element={
              <RolePermissionLayout userRole={userRole} allowedRoles={LMT}>
                <Leaveapproval />
              </RolePermissionLayout>
            }
          />
          <Route
            exact
            path="employeetimesheet"
            element={
              <RolePermissionLayout userRole={userRole} allowedRoles={LMT}>
                <Employeetimesheet />
              </RolePermissionLayout>
            }
          />
          <Route
            exact
            path="ManagerForgotSwipe"
            element={
              <RolePermissionLayout userRole={userRole} allowedRoles={LMT}>
                <MForgotSwipe />
              </RolePermissionLayout>
            }
          />
          <Route
            exact
            path="ManagerForgotSwipe"
            element={
              <RolePermissionLayout userRole={userRole} allowedRoles={LMT}>
                <MForgotSwipe />
              </RolePermissionLayout>
            }
          />
          <Route
            exact
            path="managerCompoff"
            element={
              <RolePermissionLayout userRole={userRole} allowedRoles={LMT}>
                <Manangercompoff />
              </RolePermissionLayout>
            }
          />
          <Route
            exact
            path="leaveapproval"
            element={
              <RolePermissionLayout userRole={userRole} allowedRoles={LMT}>
                <Leaveapproval />
              </RolePermissionLayout>
            }
          />
          <Route
            exact
            path="employeetimesheet"
            element={
              <RolePermissionLayout userRole={userRole} allowedRoles={LMT}>
                <Employeetimesheet />
              </RolePermissionLayout>
            }
          />
          <Route
            exact
            path="ManagerForgotSwipe"
            element={
              <RolePermissionLayout userRole={userRole} allowedRoles={LMT}>
                <MForgotSwipe />
              </RolePermissionLayout>
            }
          />

          <Route path="leaveHistory" element={<LeaveHistory />} />
        </Route>
      </Routes>
    </ScopedCssBaseline>
  );
}

const mapStateToProps = (state) => {
  return {
    user: state.user,
  };
};
export default connect(mapStateToProps)(LmtApp);
