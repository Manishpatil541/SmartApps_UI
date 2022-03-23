import { useState, useEffect, useContext } from "react";
import { Panel } from "primereact/panel";
import { Calendar } from "primereact/calendar";
import { Button } from "primereact/button";
import { Dropdown } from "primereact/dropdown";
import { connect } from "react-redux";
import moment from "moment";

import { ToastContext } from "../../providers/ToastProvider";

import ReportService from "./service";
import SummaryReportGraph from "./summaryGraph";
import CustomerPanel from "./template/customerTemplate";
import ConvertedCustomerPanel from "./template/convertedCustomerTemplate";
import Eventpanel from "./template/eventTemplate";
import InquiryTemplate from "./template/inquiryTemplate";
import CustomerPoTemplate from "./template/customerPoTemplate";
import PlanAheadTemplate from "./template/planAheadTemplate";
import GraphTemplate from "./GraphTemplate";
import { hasPermission } from "../../permissions";

import "./report.scss";
import { InputText } from "primereact/inputtext";

const reportService = new ReportService();

function Report({ user }) {
  const toast = useContext(ToastContext);

  const [dates, setDates] = useState(null);
  const [userData, setUserData] = useState([]);
  const [selectedUser, setSelectedUser] = useState();
  const [disabled, setDisabled] = useState(true);

  const [report, setReport] = useState({
    customers: [],
    converted_customer: [],
    events: [],
    inquirys: [],
    customerpos: [],
    planaheads: [],
  });

  const [graphData, setGraphData] = useState({
    customers: [],
    converted_customer: [],
    events: [],
    inquirys: [],
    customerpos: [],
    planaheads: [],
  });

  const fetchReport = (start_date, end_date, userId = selectedUser) => {
    reportService
      .getReportSummary([start_date, end_date], userId)
      .then((response) =>
        setReport({
          customers: response.customers,
          converted_customer: response.converted_customer,
          events: response.events,
          inquirys: response.inquirys,
          customerpos: response.customerpos,
          planaheads: response.planahead,
        })
      )
      .then((_) => toast.showSuccess("Data Fetched Successfully"))
      .catch((err) => {
        if (err.response.status === 404) {
          toast.showError("No Data Found");
        } else if (err.response.status === 405) {
          toast.showError("Not Authorised to fetch Data");
        }
        toast.showError("Something Happened while Fetching");
      });

    reportService
      .getGraphData([start_date, end_date], userId)
      .then((res) => {
        setGraphData({
          customers: res.customers,
          converted_customer: res.converted_customer,
          events: res.events,
          inquirys: res.inquirys,
          customerpos: res.customerpos,
          planaheads: res.planahead,
        });
      })
      .catch((_) =>
        toast.showError("Something happened wrong in fetching Data")
      );
  };

  useEffect(() => {
    if (dates !== null) {
      if (dates[0] !== null && dates[1] !== null) {
        setDisabled(false);
      }
    }
  }, [dates]);

  useEffect(() => {
    const startDate = moment().subtract(30, "days");
    const endDate = moment();

    if (user) {
      if (hasPermission(user, ["Admin", "CEO", "Manager"])) {
        reportService
          .getUserEmails()
          .then((res) => setUserData(res))
          .catch((_) => toast.showError("Ouch Something happened wrong"));

        fetchReport(startDate, endDate, user.id);
      } else {
        setUserData([user]);
        setSelectedUser(user.id);
        fetchReport(startDate, endDate, user.id);
      }
    }
    // eslint-disable-next-line
  }, [user]);

  const onUserChange = (e) => {
    setSelectedUser(e.value);
  };

  return user ? (
    <Panel header="Summary Report">
      <div className="card">
        <div className="field mx-5 my-2">
          <Calendar
            id="range"
            className="report-calendar"
            numberOfMonths={2}
            value={dates}
            onChange={(e) => setDates(e.value)}
            selectionMode="range"
            placeholder="Select Range of Dates"
            yearNavigator
            yearRange="1900:2200"
            readOnlyInput
          />
          {hasPermission(user, ["Admin", "CEO", "Manager"]) ? (
            <Dropdown
              className="ml-2"
              value={selectedUser}
              options={userData}
              filter
              filterBy="email"
              onChange={onUserChange}
              optionLabel="email"
              placeholder="Select User"
              optionValue="id"
            />
          ) : (
            <InputText value={user.email} disabled className="ml-2" />
          )}
          <Button
            label="Fetch"
            className="ml-2"
            onClick={() => fetchReport(dates[0], dates[1])}
            disabled={disabled}
          />
        </div>
        <div className="grid">
          <div className="col-12 md:col-12 lg:col-4 px-5 py-3 flex  flex-column
 justify-content-evenly">
            <div className="card summary">
              <div className="flex justify-content-between">
                <span className="title">Prospect Added</span>
                <div className="sp-graph">
                  <GraphTemplate
                    header="Prospect Created Chart"
                    label="No.of prospects created"
                    date={graphData.customers.map((cc) => cc.created_on__date)}
                    value={graphData.customers.map((cc) => cc.customers)}
                    isAvailable={
                      graphData.customers.length !== 0 ? true : false
                    }
                  />
                </div>
                <span className="count customers">
                  {report.customers ? report.customers.length : 0}
                </span>
              </div>
            </div>
            <div className="card summary">
              <div className="flex justify-content-between">
                <span className="title">Converted Customer</span>
                <div className="sp-graph">
                  <GraphTemplate
                    header="Converted customer Chart"
                    label="No.of Customers converted"
                    date={graphData.converted_customer.map(
                      (cc) => cc.outcome_date
                    )}
                    value={graphData.converted_customer.map(
                      (cc) => cc.customers
                    )}
                    isAvailable={
                      graphData.converted_customer.length !== 0 ? true : false
                    }
                  />
                </div>
                <span className="count converted">
                  {report.converted_customer
                    ? report.converted_customer.length
                    : 0}
                </span>
              </div>
            </div>
            <div className="card summary">
              <div className="flex justify-content-between">
                <span className="title">Events</span>
                <div className="sp-graph">
                  <GraphTemplate
                    header="Events created Chart"
                    label="No.of Events created"
                    date={graphData.events.map((cc) =>
                      moment(cc.created_time__date).format("YYYY-MM-DD")
                    )}
                    value={graphData.events.map((cc) => cc.events)}
                    isAvailable={graphData.events.length !== 0 ? true : false}
                  />
                </div>
                <span className="count events">
                  {report.events ? report.events.length : 0}
                </span>
              </div>
            </div>
          </div>
          <div className="col-12 md:col-12 lg:col-4 px-5 py-3">
            <SummaryReportGraph
              customers={report.customers ? report.customers.length : 0}
              converted_customers={
                report.converted_customer ? report.converted_customer.length : 0
              }
              events={report.events ? report.events.length : 0}
              inquirys={report.inquirys ? report.inquirys.length : 0}
              customerpos={report.customerpos ? report.customerpos.length : 0}
              planaheads={report.planaheads ? report.planaheads.length : 0}
            />
          </div>
          <div className="col-12 md:col-12 lg:col-4 px-5 py-3 flex  flex-column
 justify-content-evenly">
            <div className="card summary">
              <div className="flex justify-content-between">
                <span className="title">Inquirys</span>
                <div className="sp-graph">
                  <GraphTemplate
                    header="Inquirys created Chart"
                    label="No.of Inquirys created"
                    date={graphData.inquirys.map((cc) =>
                      moment(cc.created_on__date).format("YYYY-MM-DD")
                    )}
                    value={graphData.inquirys.map((cc) => cc.inquirys)}
                    isAvailable={graphData.inquirys.length !== 0 ? true : false}
                  />
                </div>
                <span className="count inquirys">
                  {report.inquirys ? report.inquirys.length : 0}
                </span>
              </div>
            </div>
            <div className="card summary">
              <div className="flex justify-content-between">
                <span className="title">Customer PO</span>
                <div className="sp-graph">
                  <GraphTemplate
                    header="CustomerPo created Chart"
                    label="No.of Customerpos created"
                    date={graphData.customerpos.map((cc) =>
                      moment(cc.created_on__date).format("YYYY-MM-DD")
                    )}
                    value={graphData.customerpos.map((cc) => cc.customerpos)}
                    isAvailable={
                      graphData.customerpos.length !== 0 ? true : false
                    }
                  />
                </div>
                <span className="count customerpo">
                  {report.customerpos ? report.customerpos.length : 0}
                </span>
              </div>
            </div>
            <div className="card summary">
              <div className="flex justify-content-between">
                <span className="title">Plans Created</span>
                <div className="sp-graph">
                  <GraphTemplate
                    header="Plan Ahead created Chart"
                    label="No.of plans created"
                    date={graphData.planaheads.map((cc) =>
                      moment(cc.created_on__date).format("YYYY-MM-DD")
                    )}
                    value={graphData.planaheads.map((cc) => cc.planahead)}
                    isAvailable={
                      graphData.planaheads.length !== 0 ? true : false
                    }
                  />
                </div>
                <span className="count planAhead">
                  {report.planaheads ? report.planaheads.length : 0}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <CustomerPanel
        header="Prospect Added"
        data={report.customers ? report.customers : null}
      />
      <ConvertedCustomerPanel
        header="Converted Customer"
        data={report.converted_customer ? report.converted_customer : null}
      />
      <Eventpanel header="Events" data={report.events ? report.events : null} />
      <InquiryTemplate
        header="Inquiries"
        data={report.inquirys ? report.inquirys : null}
      />
      <CustomerPoTemplate
        header="Customer PO"
        data={report.customerpos ? report.customerpos : null}
      />
      <PlanAheadTemplate
        header="Completed Plans"
        data={report.planaheads ? report.planaheads : null}
      />
    </Panel>
  ) : null;
}

const mapStateToProps = (state) => ({
  user: state.user,
});

export default connect(mapStateToProps)(Report);
