import React from "react";
import {
  BrowserRouter as Router,
  Outlet,
  Route,
  Routes,
} from "react-router-dom";
import ScopedCssBaseline from "@mui/material/ScopedCssBaseline";
// import Payslip from './payslip_generate/Payslip'
import Addholiday from "./Consolidated Timesheet/Addholidays";
import HeaderMT from "./Home/Header";
import ConfirmTrainee from "./Consolidated Timesheet/ConfirmTrainee";
import TimeSheetSettings from "./timesheetSettings/TimeSheetSettings";
// import Policy from "./policy/Policy"
import Consolidated from "./Consolidated Timesheet/consolidatedsheet";
import UploadTemplate from "./upload_payslip/upload_template";
import User from "./users/user";
import AddUser from "./users/adduser";
import EditUser from "./users/edituser";
import AssignLeave from "./Consolidated Timesheet/AssignLeave";
import LeaveBalanceReport from "./Consolidated Timesheet/leavebalancereport";
import LeaveBalanceEL from "./Consolidated Timesheet/leavebalanceEL";
import ConvetEmployee from "./Consolidated Timesheet/convertemployee";
import { connect } from "react-redux";
import PolicyService from "../mt/policy/policyservice.js";
import CircularProgress from "@mui/material/CircularProgress";
const Holiday = React.lazy(() =>
  import("./Consolidated Timesheet/Addholidays")
);
const Policy = React.lazy(() => import("./policy/Policy"));
const Payslip = React.lazy(() => import("./payslip_generate/Payslip"));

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
  console.log(userRole);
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
              {/* <Route path="addholiday" element={<Addholiday />} /> */}
              <Route
                exact
                path="addholiday"
                element={
                  <React.Suspense fallback="Loading....">
                    <Holiday />
                  </React.Suspense>
                }
              />
              <Route
                exact
                path="policy"
                element={
                  <React.Suspense
                    fallback={
                      <CircularProgress
                        sx={{ marginLeft: "45%", marginTop: "15%" }}
                      />
                    }
                  >
                    <Policy />
                  </React.Suspense>
                }
              />
              {/* <Route path="policy" element={<Policy />} /> */}
              <Route
                exact
                path="payslip"
                element={
                  <React.Suspense
                    fallback={
                      <CircularProgress
                        sx={{ marginLeft: "45%", marginTop: "15%" }}
                      />
                    }
                  >
                    <Payslip />
                  </React.Suspense>
                }
              />
              {/* <Route path="payslip" element={<Payslip />} /> */}
            </>
          ) : null}

          {userRole === "CEO" ||
          userRole === "Admin" ||
          userRole === "HR Admin" ||
          userRole === "Program Manager" ||
          userRole === "Technical Manager" ? (
            <>
              <Route path="confirmTrainee" element={<ConfirmTrainee />} />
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
              <Route
                path="leavebalancereport"
                element={<LeaveBalanceReport />}
              />
              <Route path="timesheetsettings" element={<TimeSheetSettings />} />
              <Route path="import" element={<UploadTemplate />} />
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
