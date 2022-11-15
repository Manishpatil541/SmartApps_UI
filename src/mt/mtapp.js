 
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
import ExcelAppBar from './Components/appbar'
import Dynamic from './Human resource/dynamic'
import ConfirmTrainee from "./Human resource/ConfirmTrainee";
function Mtapp() {
    return (
        <ScopedCssBaseline>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <ExcelAppBar />
              </>
            }
          >
            <Route path="consolidated" element={<Consolidated />} />
            <Route path="dynamic" element={<Dynamic />} />
            <Route path="confrimTrainee" element={<ConfirmTrainee />} />
           </Route>
        </Routes>
      </ScopedCssBaseline>
   
    )
}

export default Mtapp
