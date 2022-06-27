import { useNavigate } from "react-router-dom";
import { Card } from "primereact/card";
import { Button } from "primereact/button";
import moment from "moment";

export function ExistingCustomerCard({ customer }) {
  const navigate = useNavigate();

  const footer = (
    <span>
      <Button
        label="View Customer"
        className="p-button-sm m-2"
        onClick={(_) => navigate(`/crm/customer/${customer.id}`)}
      />
    </span>
  );

  return (
    <div className="sm:col-12 lg:col-6 ">
      <Card title={customer.customer} footer={footer} className="m-2">
        <p>Country: {customer.country}</p>
        <p>Location: {customer.location}</p>
        <p>Current Stage: {customer.current_stage}</p>
        <p>Status: {customer.outcome}</p>
        <p>Contact Person: {customer.contact_person}</p>
        <p>Area of specialization: {customer.area_of_specialization}</p>
        <p>Created By: {customer.created_by}</p>
        <p>Created On: {moment(customer.created_on).format("MMMM Do YYYY")}</p>
        <p>
          Last Modified On:{" "}
          {moment(customer.modified_on).format("MMMM Do YYYY")}
        </p>
        <p>Industry: {customer.industry_name}</p>
      </Card>
    </div>
  );
}
