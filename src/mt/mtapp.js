<<<<<<< HEAD

=======
>>>>>>> 1c90abc88bb5121a3d46ef43f0f208eb3c8b27ed
import {
  BrowserRouter as Router,
  Outlet,
  Route,
  Routes
  // useRouteMatch
} from "react-router-dom";
import CreateLeaves from '../lmt/leaves/EmployeeLeaves/LeaveApplication'
import ScopedCssBaseline from "@mui/material/ScopedCssBaseline";
import Consolidated from "./Human resource/Consolidated";
import Dynamic from './Human resource/dynamic'
import Payslip from './payslip_generate/Payslip'
import Addholiday from './Human resource/Addholidays'
import HeaderMT from "./Home/Header";
import LeaveBalanceReport from "./Human resource/leavebalancereport";
import ConfirmTrainee from "./Human resource/ConfirmTrainee";
import TimeSheetSettings from "./timesheetSettings/TimeSheetSettings";
import Policy from "./policy/Policy"
import UploadTemplate from "./upload_payslip/upload_template"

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
          <Route path="dynamic" element={<Dynamic />} />
          <Route path="leavebalancereport" element={<LeaveBalanceReport />} />
          <Route path="confirmTrainee" element={<ConfirmTrainee />} />
          <Route path="timesheetsettings" element={<TimeSheetSettings />} />
          <Route path="payslip" element={<Payslip />} />
          <Route path="import" element={<UploadTemplate />} />
          <Route path="policy" element={<Policy />} />

        </Route>
      </Routes>
    </ScopedCssBaseline>

  )
}

export default Mtapp
