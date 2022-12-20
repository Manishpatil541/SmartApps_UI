import { useEffect, useState, useContext } from "react";
import { Link } from "react-router-dom";
import { Card, Table } from "react-bootstrap";
import moment from "moment";

import { ToastContext } from "../../../providers/ToastProvider";
import CustomerService from "../service";

const customerService = new CustomerService();

export default function InactiveLeads() {
  const [customers, setCustomers] = useState([]);
  const toast = useContext(ToastContext);
  const getRecentlyModifiedCustomers = () => {
    customerService
      .getInactiveLeadsCustomer()
      .then((res) => setCustomers(res.results))
      .catch((_) => toast.showWarning("There was an error fetching data"));
  };

  useEffect(() => {
    getRecentlyModifiedCustomers();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <>
      <Table responsive>
        <thead>
          <tr>
            <th>Customer</th>
            <th>Current Stage</th>
            <th>Last Updated</th>
            <th>Last Updated on</th>
          </tr>
        </thead>
        <tbody>
          {customers?.map((customer) => {
            return (
              <tr key={customer.id}>
                <td>
                  <Link to={"/customer/" + customer.id}>
                    {customer.customer}
                  </Link>
                </td>
                <td>{customer.current_stage}</td>
                <td>
                  {moment().diff(moment(customer.modified_on), "days")} days ago
                </td>
                <td>{moment(customer.modified_on).format("DD-MM-YY")}</td>
              </tr>
            );
          })}
        </tbody>
      </Table>
      <Card.Body>
        <Link className="float-right" to="/crm/customer">
          Show all
        </Link>
      </Card.Body>
    </>
  );
}
