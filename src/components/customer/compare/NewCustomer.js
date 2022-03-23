import { useNavigate } from "react-router-dom";
import { Panel } from "primereact/panel";
import { Card } from "primereact/card";
import { Button } from "primereact/button";
import moment from "moment";

export function NewCustomer({ customer }) {
  let history = useNavigate();

  const footer = (
    <span>
      <Button
        label="Approve"
        className="p-button-sm p-button-success m-2"
        onClick={(_) =>
          history.push(`/customer/confirm-prospect-addition/${customer.id}`)
        }
      />
      <Button
        label="View Customer"
        className="p-button-sm m-2"
        onClick={(_) => history.push(`/customer/${customer.id}`)}
      />
    </span>
  );

  return (
    <Panel header="New Customer">
      <Card title={customer.customer} footer={footer}>
        <p>Country: {customer.country}</p>
        <p>Location: {customer.location}</p>
        <p>Current Stage: {customer.current_stage}</p>
        <p>Status: {customer.outcome}</p>
        <p>Contact Person: {customer.contact_person}</p>
        <p>Area of specialization: {customer.area_of_specialization}</p>
        <p>Created By: {customer.created_by}</p>
        <p>Created On: {moment(customer.created_on).format("MMMM Do YYYY")}</p>
        <p>Industry: {customer.industry_name}</p>
      </Card>
    </Panel>
  );
}
