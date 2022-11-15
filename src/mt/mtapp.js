 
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
import HeaderMT from "./Home/Header";
import TimeSheetSettings from "./timesheetSettings/TimeSheetSettings";
function Mtapp() {
    return (
        <ScopedCssBaseline>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <HeaderMT />
                <Outlet/>
              </>
            }
          >
            <Route path="consolidated" element={<Consolidated />} />
            <Route path="dynamic" element={<Dynamic />} />
            <Route path="addholiday" element={<Addholiday />} />
            <Route path="timeSheetSettings" element={<TimeSheetSettings />} />
           </Route>
        </Routes>
      </ScopedCssBaseline>
   
    )
}

export default Mtapp
