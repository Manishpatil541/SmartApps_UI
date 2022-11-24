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
import Addholiday from './Human resource/Addholidays'
import Payslip from './payslip_generate/Payslip'
import HeaderMT from "./Home/Header";
import ConfirmTrainee from "./Human resource/ConfirmTrainee";
import Policy from "./policy/Policy"
import LeaveBalanceReport from "./Human resource/leavebalancereport";
import Dynamic from "./Human resource/dynamic";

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
          <Route path="confirmtrainee" element={<ConfirmTrainee />} />
          <Route path="policy" element={<Policy />} />
          <Route path="leavebalancereport" element={<LeaveBalanceReport />} />
          {/* <Route exact path="add-policy" element={<AddPolicy />} /> */}

        </Route>
      </Routes>
    </ScopedCssBaseline>

  )
}

export default Mtapp
