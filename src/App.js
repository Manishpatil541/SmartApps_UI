import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { Provider } from "react-redux";

import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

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

import Home from "./components/home/index";

import Customer from "./components/customer";
import {
  CustomerListPage,
  CustomerDetailPage,
  ComparingApprovalCustomer,
  AdditionalContactPage,
} from "./components/customer/pages";
import CustomerImportPage from "./components/customer/import/CustomerImportPage";
import ConfirmProspectAddition from "./components/customer/options/ConfirmProspectAddition";
import RejectProspectAddition from "./components/customer/options/RejectProspectAddition";

import Event from "./components/event";
import { EventListPage, EventDetailPage, EventCalendarPage } from "./components/event/pages";
import PlanAhead from "./components/event/planAhead/PlanAhead";

import Inquiry from "./components/inquiry";
import { InquiryListPage, InquiryDetailPage } from "./components/inquiry/pages";

import CustomerPo from "./components/customer_po";
import { CustomerPoListPage, CustomerPoDetailPage } from "./components/customer_po/pages";
import ConfirmCustomerPO from "./components/customer_po/options/ConfirmCustomerPo";
import RejectCustomerPO from './components/customer_po/options/RejectCustomerPo';

import CustomerInvoice from "./components/invoice";
import { CustomerInvoiceListPage, CustomerInvoiceDetailPage } from "./components/invoice/pages";

import ReportIndex from "./components/report";
import Report from "./components/report/report";
import GenerateReport from "./components/report/generate/GenerateReport";


import Login from "./components/login/containers/Login";
import Activate from "./components/login/containers/Activate";
import ResetPassword from "./components/login/containers/ResetPassword";
import ResetPasswordConfirm from "./components/login/containers/ResetPasswordConfirm";
import Signup from "./components/login/containers/Signup";
import Layout from "./components/login/hocs/Layout";
import NotificationPage from "./components/home/Notification/NotificationPage";
import ToastProvider from "./providers/ToastProvider";
import UserProvider from "./providers/UserProvider";
import store from "./store";
import Profile from "./components/profile/ProfileView";
import ChangePassword from "./components/login/containers/ChangePassword";
import Search from "./components/search_header/Search";
import { TimelineList } from "./components/timeline/TimelinePage";
import Planning from "./components/planning/Planning";

function App() {
  return (
    <Provider store={store}>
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
              <Route index element={<Home />} />
              <Route path="customer" element={<Customer />} >
                <Route path="contacts" element={<AdditionalContactPage />} />
                <Route path="import" element={<CustomerImportPage />} />
                <Route path="confirm-prospect-addition/:customerId" element={<ConfirmProspectAddition />} />
                <Route path="reject-prospect-addition/:customerId" element={<RejectProspectAddition />} />
                <Route path="compare-prospect/:customerId" element={<ComparingApprovalCustomer />} />
                <Route path=":customerId" element={<CustomerDetailPage />} />
                <Route index element={<CustomerListPage />} />
              </Route>
              <Route path="event" element={<Event />} >
                <Route path="plan-ahead" element={<PlanAhead />} />
                <Route path="calendar" element={<EventCalendarPage />} />
                <Route path=":eventId" element={<EventDetailPage />} />
                <Route index element={<EventListPage />} />
              </Route>
              <Route path="inquiry" element={<Inquiry />} >
                <Route path=":InquiryId" element={<InquiryDetailPage />} />
                <Route index element={<InquiryListPage />} />
              </Route>
              <Route path="customerpo" element={<CustomerPo />} >
                <Route path=":customerPoId" element={<CustomerPoDetailPage />} />
                <Route index element={<CustomerPoListPage />} />
              </Route>
              <Route path="invoice" element={<CustomerInvoice />} >
                <Route path=":customerInvoiceId" element={<CustomerInvoiceDetailPage />} />
                <Route index element={<CustomerInvoiceListPage />} />
              </Route>
              <Route path="report" element={<ReportIndex />} >
                <Route path="generate" element={<GenerateReport />} />
                <Route index element={<Report />} />
              </Route>
              <Route path="planning" element={<Planning />}></Route>
              <Route path="notification" element={<NotificationPage />} />
              <Route path="profile" element={<Profile />} />
              <Route path="change_password" element={<ChangePassword />} />
              <Route path="search" element={<Search />} />
              <Route path="timeline" element={<TimelineList />} />
              <Route path="*" element={() => <div>404 Not found </div>} />
            </Route>
          </Routes>
        </UserProvider>
      </ToastProvider>
    </Provider>
  );
}

export default App;
