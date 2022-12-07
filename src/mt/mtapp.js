
import {
  BrowserRouter as Router,
  Outlet,
  Route,
  Routes
  // useRouteMatch
} from "react-router-dom";
import CreateLeaves from '../lmt/leaves/EmployeeLeaves/LeaveApplication'
import ScopedCssBaseline from "@mui/material/ScopedCssBaseline";
import Payslip from './payslip_generate/Payslip'
import Addholiday from './Consolidated Timesheet/Addholidays'
import HeaderMT from "./Home/Header";
import ConfirmTrainee from "./Consolidated Timesheet/ConfirmTrainee";
import TimeSheetSettings from "./timesheetSettings/TimeSheetSettings";
import Policy from "./policy/Policy"
import Consolidated from "./Consolidated Timesheet/consolidatedsheet";
import UploadTemplate from "./upload_payslip/upload_template";
import User from "./users/user";
import AddUser from "./users/adduser"
import EditUser from "./users/edituser";
import { UserDetailPage } from "./users";
import AssignLeave from "./Consolidated Timesheet/AssignLeave";
import LeaveBalanceReport from "./Consolidated Timesheet/leavebalancereport";
import LeaveBalanceEL from "./Consolidated Timesheet/leavebalanceEL";
import ConvetEmployee from "./Consolidated Timesheet/ConvetEmployee";
// import EditUser from "./users/edituser";
// import { UserDetailPage } from "./users";

function Mtapp() {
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
          <Route path="addholiday" element={<Addholiday />} />
          <Route path="consolidated" element={<Consolidated />} />
          <Route path="leavebalancereport" element={<LeaveBalanceReport />} />
          <Route path="confirmTrainee" element={<ConfirmTrainee />} />
          <Route path="timesheetsettings" element={<TimeSheetSettings />} />
          <Route path="payslip" element={<Payslip />} />
          <Route path="import" element={<UploadTemplate />} />
          <Route path="policy" element={<Policy />} />
          <Route path="users" element={<User />} />
          <Route path="adduser" element={<AddUser />} />
          <Route path="assignleave" element={<AssignLeave />} />
          <Route path="leavebalanceEL" element={<LeaveBalanceEL />} />
          <Route path="convetEmployee" element={<ConvetEmployee />} />
          {/* <Route path="adduser" element={<AddUser />} /> */}
          {/* <Route path=":profileId" element={<UserDetailPage />} /> */}
          <Route path="edit/:pk" element={<EditUser />} />

        </Route>
      </Routes>
    </ScopedCssBaseline>

  )
}

export default Mtapp
