// widgets
import RecentlyModifiedCustomers from "../../../components/customer/widgets/RecentlyModifiedCustomers";
import RecentlyModifiedCustomerPo from "../../customer_po/widgets/RecentlyModifiedCustomerPO";
import CustomerBubbleMap from "../../../components/customer/widgets/CustomerBubbleMap";
import StageCount from "../../../components/customer/widgets/StageCountGraph";
import UpcomingInquirys from "../../../components/inquiry/widget/UpcomingInquiry";
import { UpcomingEvents } from "../../event/Widget";

// static widgets
import InactiveLeads from "../../../components/customer/widgets/InactiveLeads";
import { MissedEvents } from "../../event/Widget";

export const widgetList = {
  "Recently Modified Customer": <RecentlyModifiedCustomers />,
  "Customer Presence": <CustomerBubbleMap />,
  "Stage Count": <StageCount />,
  "Upcoming Inquiries": <UpcomingInquirys />,
  "Recently Modified CustomerPo": <RecentlyModifiedCustomerPo />,
};

export const staticWidgetList = {
  "Inactive Leads": <InactiveLeads />,
  "Missed Events": <MissedEvents />,
  "Upcoming Events": <UpcomingEvents />,
};
