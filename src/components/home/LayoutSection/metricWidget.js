import { useEffect, useState } from "react";

import { EventCountGraph } from "../../event/Widget/";
import InquiryGraph from "../../inquiry/widget/InquiryGraph";
import CustomerCountGraph from "../../customer/widgets/CustomerCountGraph";

import "./widget.scss";
import WidgetService from "./services";

const widgetService = new WidgetService();

export default function MetricWidget() {
  const [customerNo, setCustomerNo] = useState(0);
  const [eventNo, setEventNo] = useState(0);
  const [inquiryNo, setInquiryNo] = useState(0);

  useEffect(() => {
    widgetService
      .getCustomerList("/api/customer/")
      .then((res) => {
        setCustomerNo(res.length);
      })
      .catch((err) => console.error(err));
    widgetService
      .getEventList()
      .then((res) => {
        setEventNo(res.length);
      })
      .catch((err) => console.error(err));
    widgetService
      .getInquiryList()
      .then((res) => {
        setInquiryNo(res.length);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div style={{ margin: "1rem" }}>
      <div className="grid p-fluid dashboard">
        <div className="col-12 lg:col-4">
          <div className="card summary">
            <div className="flex justify-content-between">
              <span className="title">Customers</span>
              <div className="spl-graph">
                <CustomerCountGraph />
              </div>
            </div>
            <span className="detail">Total No.of Customers</span>
            <span className="count customer">{customerNo}</span>
          </div>
        </div>
        <div className="col-12 lg:col-4">
          <div className="card summary">
            <div className="flex justify-content-between">
              <span className="title">Events </span>
              <div className="spl-graph">
                <EventCountGraph />
              </div>
            </div>
            <span className="detail">Total No.of Events</span>
            <span className="count event">{eventNo}</span>
          </div>
        </div>
        <div className="col-12 lg:col-4">
          <div className="card summary">
            <div className="flex justify-content-between">
              <span className="title">Inquiries </span>
              <div className="spl-graph">
                <InquiryGraph />
              </div>
            </div>
            <span className="detail">Total No.of Inquiries</span>
            <span className="count inquiry">{inquiryNo}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
