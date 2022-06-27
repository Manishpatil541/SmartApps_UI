// widgets
import RecentlyModifiedCustomers from "../../customer/widgets/RecentlyModifiedCustomers";
import RecentlyModifiedCustomerPo from "../../customer_po/widgets/RecentlyModifiedCustomerPO";
import CustomerBubbleMap from "../../customer/widgets/CustomerBubbleMap";
import StageCount from "../../customer/widgets/StageCountGraph";
import UpcomingInquirys from "../../inquiry/widget/UpcomingInquiry";
import { UpcomingEvents } from "../../event/Widget";

// static widgets
import InactiveLeads from "../../customer/widgets/InactiveLeads";
import { MissedEvents } from "../../event/Widget";

export const widgetList = {
  "Recently Modified Customer": <RecentlyModifiedCustomers />,
  "Customer Presence": <CustomerBubbleMap />,
  "Stage Count": <StageCount />,
 
};

export const widgetList1 = {
  "Upcoming Inquiries": <UpcomingInquirys />,
  "Recently Modified CustomerPo": <RecentlyModifiedCustomerPo />,
};

export const staticWidgetList = {
  "Inactive Leads": <InactiveLeads />,
  "Missed Events": <MissedEvents />,
  "Upcoming Events": <UpcomingEvents />,
};
