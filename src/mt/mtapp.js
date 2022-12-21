import React from 'react'
import {
  BrowserRouter as Router,
  Outlet,
  Route,
  Routes
} from 'react-router-dom'
import ScopedCssBaseline from '@mui/material/ScopedCssBaseline'
import Payslip from './payslip_generate/Payslip'
import Addholiday from './Consolidated Timesheet/Addholidays'
import HeaderMT from './Home/Header'
import ConfirmTrainee from './Consolidated Timesheet/ConfirmTrainee'
import TimeSheetSettings from './timesheetSettings/TimeSheetSettings'
import Policy from './policy/Policy'
import Consolidated from './Consolidated Timesheet/consolidatedsheet'
import UploadTemplate from './upload_payslip/upload_template'
import User from './users/user'
import AddUser from './users/adduser'
import EditUser from './users/edituser'
import AssignLeave from './Consolidated Timesheet/AssignLeave'
import LeaveBalanceReport from './Consolidated Timesheet/leavebalancereport'
import LeaveBalanceEL from './Consolidated Timesheet/leavebalanceEL'
import ConvetEmployee from './Consolidated Timesheet/convertemployee'
import { connect } from 'react-redux'
import PolicyService from '../mt/policy/policyservice.js'
import { MT, MT_Confirm, MT_User, MT_Hr_Admin } from '../userRoles'
import RolePermissionLayout from '../RolePermissionLayout'

const policyservice = new PolicyService()

function Mtapp ({ user }) {
  const [profileDetail, setProfileDetail] = React.useState({})

  const getProfile = React.useCallback(() => {
    if (user) {
      policyservice
        .getProfileDetails(user)
        .then(response => setProfileDetail(response))
        .catch(err => console.error(err))
    }
  }, [user])

  React.useEffect(() => {
    getProfile()
  }, [getProfile])

  let userRole = profileDetail.role
  console.log(userRole)
  return (
    <ScopedCssBaseline>
      <Routes>
        <Route
          path='/'
          element={
            <>
              <HeaderMT />
              <Outlet />
            </>
          }
        >
          <Route
            exact
            path='addholiday'
            element={
              <RolePermissionLayout userRole={userRole} allowedRoles={MT}>
                <Addholiday />
              </RolePermissionLayout>
            }
          />
          <Route
            exact
            path='policy'
            element={
              <RolePermissionLayout userRole={userRole} allowedRoles={MT}>
                <Policy />
              </RolePermissionLayout>
            }
          />
          <Route
            exact
            path='payslip'
            element={
              <RolePermissionLayout userRole={userRole} allowedRoles={MT}>
                <Payslip />
              </RolePermissionLayout>
            }
          />
          <Route
            exact
            path='confirmTrainee'
            element={
              <RolePermissionLayout
                userRole={userRole}
                allowedRoles={MT_Confirm}
              >
                <ConfirmTrainee />
              </RolePermissionLayout>
            }
          />
          <Route
            exact
            path='users'
            element={
              <RolePermissionLayout userRole={userRole} allowedRoles={MT_User}>
                <User />
              </RolePermissionLayout>
            }
          />
          <Route
            exact
            path='adduser'
            element={
              <RolePermissionLayout userRole={userRole} allowedRoles={MT_User}>
                <AddUser />
              </RolePermissionLayout>
            }
          />
          <Route
            exact
            path='edit/:pk'
            element={
              <RolePermissionLayout userRole={userRole} allowedRoles={MT_User}>
                <EditUser />
              </RolePermissionLayout>
            }
          />
          <Route
            exact
            path='convetEmployee'
            element={
              <RolePermissionLayout
                userRole={userRole}
                allowedRoles={MT_Hr_Admin}
              >
                <ConvetEmployee />
              </RolePermissionLayout>
            }
          />
          <Route
            exact
            path='consolidated'
            element={
              <RolePermissionLayout
                userRole={userRole}
                allowedRoles={MT_Hr_Admin}
              >
                <Consolidated />
              </RolePermissionLayout>
            }
          />
          <Route
            exact
            path='leavebalancereport'
            element={
              <RolePermissionLayout
                userRole={userRole}
                allowedRoles={MT_Hr_Admin}
              >
                <LeaveBalanceReport />
              </RolePermissionLayout>
            }
          />
          <Route
            exact
            path='timesheetsettings'
            element={
              <RolePermissionLayout
                userRole={userRole}
                allowedRoles={MT_Hr_Admin}
              >
                <TimeSheetSettings />
              </RolePermissionLayout>
            }
          />
          <Route
            exact
            path='import'
            element={
              <RolePermissionLayout
                userRole={userRole}
                allowedRoles={MT_Hr_Admin}
              >
                <UploadTemplate />
              </RolePermissionLayout>
            }
          />
          <Route
            exact
            path='assignleave'
            element={
              <RolePermissionLayout
                userRole={userRole}
                allowedRoles={MT_Hr_Admin}
              >
                <AssignLeave />
              </RolePermissionLayout>
            }
          />
          <Route
            exact
            path='leavebalanceEL'
            element={
              <RolePermissionLayout
                userRole={userRole}
                allowedRoles={MT_Hr_Admin}
              >
                <LeaveBalanceEL />
              </RolePermissionLayout>
            }
          />
        </Route>
      </Routes>
    </ScopedCssBaseline>
  )
}

const mapStateToProps = state => {
  return {
    user: state.user
  }
}
export default connect(mapStateToProps)(Mtapp)
