import React from "react";
import {
  BrowserRouter as Router,
  Outlet,
  Route,
  Routes,
} from "react-router-dom";
import ScopedCssBaseline from "@mui/material/ScopedCssBaseline";
import Payslip from "./payslip_generate/Payslip";
import Addholiday from "./Consolidated Timesheet/Addholidays";
import HeaderMT from "./Home/Header";
import ConfirmTrainee from "./Consolidated Timesheet/ConfirmTrainee";
import TimeSheetSettings from "./timesheetSettings/TimeSheetSettings";
import Policy from "./policy/Policy";
import Consolidated from "./Consolidated Timesheet/consolidatedsheet";
import UploadCSVTemplate from "./upload_payslip/PayslipImport";
import GenPayslip from "./payslip_generate/Payslip";
import User from "./users/user";
import AddUser from "./users/adduser";
import EditUser from "./users/edituser";
import AssignLeave from "./Consolidated Timesheet/AssignLeave";
import LeaveBalanceReport from "./Consolidated Timesheet/leavebalancereport";
import LeaveBalanceEL from "./Consolidated Timesheet/leavebalanceEL";
import ConvetEmployee from "./Consolidated Timesheet/convertemployee";
import HRDiscussion from "./HRDiscussions/discussions";
import { connect } from "react-redux";
import PolicyService from "../mt/policy/policyservice.js";
import HRDForm from "./HRDiscussions/AddDiscussion";
import Detailpage from "./HRDiscussions/detailpage";
import BirthdayList from "../lmt/EmployeeSearch/BirthdayList";

const policyservice = new PolicyService();

function Mtapp({ user }) {
  const [profileDetail, setProfileDetail] = React.useState({});

  const getProfile = React.useCallback(() => {
    if (user) {
      policyservice
        .getProfileDetails(user)
        .then((response) => setProfileDetail(response))
        .catch((err) => console.error(err));
    }
  }, [user]);

  React.useEffect(() => {
    getProfile();
  }, [getProfile]);

  let userRole = profileDetail.role;
  return (
    <ScopedCssBaseline>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <HeaderMT />
              <Outlet />
            </>
          }
        >
          {userRole === "CEO" ||
          userRole === "BDE" ||
          userRole === "Admin" ||
          userRole === "HR Admin" ||
          userRole === "Finance" ||
          userRole === "Program Manager" ||
          userRole === "Technical Manager" ||
          userRole === "Employee" ||
          userRole === "HR" ? (
            <>
              <Route path="addholiday" element={<Addholiday />} />
              <Route path="policy" element={<Policy />} />
              <Route path="payslip" element={<GenPayslip />} />
            </>
          ) : null}

          {userRole === "CEO" ||
          userRole === "Admin" ||
          userRole === "HR Admin" ||
          userRole === "Program Manager" ||
          userRole === "Technical Manager" ? (
            <>
              <Route path="confirmTrainee" element={<ConfirmTrainee />} />
              <Route path="hrd" element={<HRDiscussion />} />
              <Route path="add-hrd" element={<HRDForm />} />
              <Route path="details/:pk" element={<Detailpage />} />
            </>
          ) : null}
          {userRole === "HR Admin" ||
          userRole === "HR" ||
          userRole === "Admin" ||
          userRole === "Program Manager" ? (
            <>
              <Route path="users" element={<User />} />
              <Route path="adduser" element={<AddUser />} />
              <Route path="edit/:pk" element={<EditUser />} />
            </>
          ) : null}
          {userRole === "HR Admin" ||
          userRole === "Admin" ||
          userRole === "Program Manager" ? (
            <>
              <Route path="convetEmployee" element={<ConvetEmployee />} />
              <Route path="consolidated" element={<Consolidated />} />
              <Route path="Birthday" element={<BirthdayList />} />
              <Route
                path="leavebalancereport"
                element={<LeaveBalanceReport />}
              />
              <Route path="timesheetsettings" element={<TimeSheetSettings />} />
              <Route path="import" element={<UploadCSVTemplate />} />
              <Route path="assignleave" element={<AssignLeave />} />
              <Route path="leavebalanceEL" element={<LeaveBalanceEL />} />
            </>
          ) : null}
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
export default connect(mapStateToProps)(Mtapp);
