
import {
  BrowserRouter as Router,
  Outlet,
  Route,
  Routes
  // useRouteMatch
} from "react-router-dom";
import CreateLeaves from '../lmt/leaves/EmployeeLeaves/LeaveApplication'
import ScopedCssBaseline from "@mui/material/ScopedCssBaseline";
// import Consolidated from "./Human resource/Consolidated";
import Payslip from './payslip_generate/Payslip'
import Addholiday from './Human resource/Addholidays'
import HeaderMT from "./Home/Header";
import ConfirmTrainee from "./Human resource/ConfirmTrainee";
import TimeSheetSettings from "./timesheetSettings/TimeSheetSettings";
import Policy from "./policy/Policy"
import Consolidated from "./Human resource/consolidated";
import UploadTemplate from "./upload_payslip/upload_template"
import AssignLeave from "./Human resource/AssignLeave";
import LeaveBalanceReport from "./Human resource/leavebalancereport";
import LeaveBalanceEL from "./Human resource/leavebalanceEL";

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
          {/* <Route path="consolidated" element={<Consolidated />} /> */}
          <Route path="consolidated" element={<Consolidated />} />
          <Route path="leavebalancereport" element={<LeaveBalanceReport />} />
          <Route path="confirmTrainee" element={<ConfirmTrainee />} />
          <Route path="timesheetsettings" element={<TimeSheetSettings />} />
          <Route path="payslip" element={<Payslip />} />
          <Route path="import" element={<UploadTemplate />} />
          {/* <Route exact path="add-policy" element={<AddPolicy />} /> */}
          <Route path="assignleave" element={<AssignLeave />} />
          <Route path="leavebalanceEL" element={<LeaveBalanceEL />} />

        </Route>
      </Routes>
    </ScopedCssBaseline> 

  )
}

export default Mtapp
