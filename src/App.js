import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { Provider } from "react-redux";
import React, { useState, useEffect, useCallback } from "react";

import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import "./index.css";

// react-grid-layout css
import "react-grid-layout/css/styles.css";
import "react-resizable/css/styles.css";

import "./datatable.scss";

// prime react
//import 'primereact/resources/themes/vela-orange/theme.css';
import "primereact/resources/themes/bootstrap4-light-blue/theme.css";

import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";
import "primeflex/primeflex.css";

// flag icon css
import "flag-icon-css/css/flag-icon.min.css";

import Login from "./login/containers/Login";
import Activate from "./login/containers/Activate";
import ResetPassword from "./login/containers/ResetPassword";
import ResetPasswordConfirm from "./login/containers/ResetPasswordConfirm";
import Signup from "./login/containers/Signup";
import Layout from "./login/hocs/Layout";
// import NotificationPage from "./crm/home/Notification/NotificationPage";
import ToastProvider from "./providers/ToastProvider";
import UserProvider from "./providers/UserProvider";
import store from "./store";
import ChangePassword from "./login/containers/ChangePassword";
import FrontPage from "./login/frontpage";
import CrmApp from "./crm/crmapp";
import PmtApp from "./pmt/pmtapp";
import LmtApp from "./lmt/lmtapp";
import Mtapp from "./mt/mtapp";
import Birthday from "./lmt/EmployeeSearch/Birthday";
import Profile from "./profile/ProfileView";
import { connect } from "react-redux";
import PolicyService from "./mt/policy/policyservice";
const LazyLmtApp = React.lazy(() => import("./lmt/lmtapp"))
const LazyMtApp = React.lazy(() => import("./mt/mtapp"))

const payslipservice = new PolicyService();

function App({ user }) {
  const [profileDetail, setProfileDetail] = useState({});

  const getProfile = React.useCallback(() => {
    if (user) {
      payslipservice
        .getProfileDetails(user)
        .then((response) => setProfileDetail(response))
        .catch((err) => console.error(err));
    }
  }, [user]);

  useEffect(() => {
    getProfile();
  }, [getProfile]);

  let userRole = profileDetail.role;
  let userGroup = profileDetail.group

  return (
    <>
      {/* <Provider store={store}> */}
      <ToastProvider>
        <UserProvider>
          <Routes>
            <Route exact path="/login" element={<Login />} />
            <Route exact path="/signup" element={<Signup />} />
            <Route exact path="/reset-password" element={<ResetPassword />} />
            <Route
              exact
              path="/password/reset/confirm/:uid/:token"
              element={<ResetPasswordConfirm />}
            />
            <Route exact path="/activate/:uid/:token" element={<Activate />} />
            <Route path="/" element={<Layout />}>
              <Route index element={<FrontPage />} />
              {userRole === "CEO" || userRole === "BDE" || userRole === "Admin" || userRole === "HR Admin"
                || userRole === "Finance" || userRole === "Program Manager" ? (
                <Route exact path="/crm/*" element={<CrmApp />} />
              ) : null}
              {userRole === "CEO" || userRole === "Admin" || userRole === "HR Admin"
                || userRole === "Technical Manager" || userRole === "Program Manager" ? (
                <Route exact path="/pmt/*" element={<PmtApp />} />
              ) : null}

              <Route exact path="/lmt/*" element={ <React.Suspense fallback= "Loading....">
                <LazyLmtApp />
              </React.Suspense> } />
              <Route exact path="/mt/*" element={ <React.Suspense fallback= "Loading....">
                <LazyMtApp />
              </React.Suspense> } />
              <Route exact path="/user-profile/*" element={<Profile />} />
              <Route path="change_password" element={<ChangePassword />} />
            </Route>
          </Routes>
        </UserProvider>
      </ToastProvider>
      {/* </Provider> */}

      {/* <Birthday /> */}
    </>
  );
}

// export default App;

const mapStateToProps = (state) => {
  return {
    user: state.user,
  };
};
export default connect(mapStateToProps)(App);
