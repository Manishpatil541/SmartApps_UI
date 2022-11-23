import {
  BrowserRouter as Router,
  Outlet,
  Route,
  Routes
  // useRouteMatch
} from "react-router-dom";
import CreateLeaves from '../lmt/leaves/leaveapplication'
import ScopedCssBaseline from "@mui/material/ScopedCssBaseline";
import Consolidated from "./Human resource/Consolidated";
import Dynamic from './Human resource/dynamic'
import Addholiday from './Human resource/Addholidays'
import Payslip from './payslip_generate/Payslip'
import HeaderMT from "./Home/Header";
import LeaveBalanceReport from "./Human resource/leavebalancereport";
import ConfirmTrainee from "./Human resource/ConfirmTrainee";
import TimeSheetSettings from "./timesheetSettings/TimeSheetSettings";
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
          <Route path="consolidated" element={<Consolidated />} />
          <Route path="dynamic" element={<Dynamic />} />
          <Route path="addholiday" element={<Addholiday />} />
          <Route path="payslip" element={<Payslip />} />
          <Route path="leavebalancereport" element={<LeaveBalanceReport />} />
          <Route path="timesheetsettings" element={<TimeSheetSettings />} />
          <Route path="confirmTrainee" element={<ConfirmTrainee />} />
          <Route path="import" element={<UploadTemplate />} />
          {/* <Route path="import" element={<ImportPage />} /> */}
        </Route>
      </Routes>
    </ScopedCssBaseline>

  )
}

export default Mtapp
