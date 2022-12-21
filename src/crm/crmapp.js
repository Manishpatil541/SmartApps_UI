import {
  BrowserRouter as Router,
  Outlet,
  Route,
  Routes
} from 'react-router-dom'
import { Provider } from 'react-redux'

import 'bootstrap/dist/css/bootstrap.min.css'
import '../App.css'

import 'react-grid-layout/css/styles.css'
import 'react-resizable/css/styles.css'

import '../datatable.scss'

import 'primereact/resources/themes/bootstrap4-light-blue/theme.css'

import 'primereact/resources/primereact.min.css'
import 'primeicons/primeicons.css'
import 'primeflex/primeflex.css'

import 'flag-icon-css/css/flag-icon.min.css'

import Home from '../crm/home/index'

import Customer from '../crm/customer'
import {
  CustomerListPage,
  CustomerDetailPage,
  ComparingApprovalCustomer,
  AdditionalContactPage
} from '../crm/customer/pages'
import CustomerImportPage from '../crm/customer/import/CustomerImportPage'
import ConfirmProspectAddition from '../crm/customer/options/ConfirmProspectAddition'
import RejectProspectAddition from '../crm/customer/options/RejectProspectAddition'

import Event from '../crm/event'
import {
  EventListPage,
  EventDetailPage,
  EventCalendarPage
} from '../crm/event/pages'
import PlanAhead from '../crm/event/planAhead/PlanAhead'

import Inquiry from '../crm/inquiry'
import { InquiryListPage, InquiryDetailPage } from '../crm/inquiry/pages'

import CustomerPo from '../crm/customer_po'
import {
  CustomerPoListPage,
  CustomerPoDetailPage
} from '../crm/customer_po/pages'
import ConfirmCustomerPO from '../crm/customer_po/options/ConfirmCustomerPo'
import RejectCustomerPO from '../crm/customer_po/options/RejectCustomerPo'

import CustomerInvoice from '../crm/invoice'
import {
  CustomerInvoiceListPage,
  CustomerInvoiceDetailPage
} from '../crm/invoice/pages'

import ReportIndex from '../crm/report'
import Report from '../crm/report/report'
import GenerateReport from '../crm/report/generate/GenerateReport'

import NotificationPage from '../crm/home/Notification/NotificationPage'
import ToastProvider from '../providers/ToastProvider'
import UserProvider from '../providers/UserProvider'
import store from '../store'
// import Profile from "../crm/profile/ProfileView";
// import ChangePassword from "../login/containers/ChangePassword";
import Search from '../crm/search_header/Search'
import { TimelineList } from '../crm/timeline/TimelinePage'
import Planning from '../crm/planning/Planning'
import Header from './home/Header/Header'

function CrmApp () {
  return (
    <Provider store={store}>
      <ToastProvider>
        <UserProvider>
          <Routes>
            <Route
              path='/'
              element={
                <>
                  {' '}
                  <Header /> <Outlet />{' '}
                </>
              }
            >
              <Route path='' element={<Home />} />
              <Route path='customer' element={<Customer />}>
                <Route path='contacts' element={<AdditionalContactPage />} />
                <Route path='import' element={<CustomerImportPage />} />
                <Route
                  path='confirm-prospect-addition/:customerId'
                  element={<ConfirmProspectAddition />}
                />
                <Route
                  path='reject-prospect-addition/:customerId'
                  element={<RejectProspectAddition />}
                />
                <Route
                  path='compare-prospect/:customerId'
                  element={<ComparingApprovalCustomer />}
                />
                <Route path=':customerId' element={<CustomerDetailPage />} />
                <Route index element={<CustomerListPage />} />
              </Route>
              <Route path='event' element={<Event />}>
                <Route path='plan-ahead' element={<PlanAhead />} />
                <Route path='calendar' element={<EventCalendarPage />} />
                <Route path=':eventId' element={<EventDetailPage />} />
                <Route index element={<EventListPage />} />
              </Route>
              <Route path='inquiry' element={<Inquiry />}>
                <Route path=':InquiryId' element={<InquiryDetailPage />} />
                <Route index element={<InquiryListPage />} />
              </Route>
              <Route path='customerpo' element={<CustomerPo />}>
                <Route
                  path='confirm-po-addition/:customerPoId'
                  element={<ConfirmCustomerPO />}
                />
                <Route
                  path='reject-po-addition/:customerPoId'
                  element={<RejectCustomerPO />}
                />
                <Route
                  path=':customerPoId'
                  element={<CustomerPoDetailPage />}
                />
                <Route index element={<CustomerPoListPage />} />
              </Route>
              <Route path='invoice' element={<CustomerInvoice />}>
                <Route
                  path=':customerInvoiceId'
                  element={<CustomerInvoiceDetailPage />}
                />
                <Route index element={<CustomerInvoiceListPage />} />
              </Route>
              <Route path='report' element={<ReportIndex />}>
                <Route path='generate' element={<GenerateReport />} />
                <Route index element={<Report />} />
              </Route>
              <Route path='planning' element={<Planning />}></Route>
              <Route path='notification' element={<NotificationPage />} />
              {/* <Route path="profile" element={<Profile />} /> */}
              {/* <Route path="change_password" element={<ChangePassword />} /> */}
              <Route path='search' element={<Search />} />
              <Route path='timeline' element={<TimelineList />} />
              <Route path='*' element={() => <div>404 Not found </div>} />
            </Route>
          </Routes>
        </UserProvider>
      </ToastProvider>
    </Provider>
  )
}

export default CrmApp
