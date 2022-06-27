import { useEffect, useState, useContext } from "react";
import { Link } from "react-router-dom";
import { Card, Table } from "react-bootstrap";
import axios from "../../../axiosInstance";
import { ToastContext } from "../../../providers/ToastProvider";

export default function RecentlyModifiedCustomers() {
  const [customers, setCustomers] = useState([]);

  const toast = useContext(ToastContext);

  const getRecentlyModifiedCustomers = () => {
    axios
      .get("api/customer/?ordering=-modified_on&limit=5")
      .then((res) => {
        setCustomers(res.data.results);
      })
      .catch((_) => toast.showWarning("There was an error fetching data"));
  };

  useEffect(() => {
    getRecentlyModifiedCustomers();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <Card>
      <Card.Body>
        <Table responsive>
          <thead>
            <tr>
              <th>Customer</th>
              <th>Industry</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((customer) => {
              return (
                <tr key={customer.id}>
                  <td>
                    <Link to={"/customer/" + customer.id}>
                      {customer.customer}
                    </Link>
                  </td>
                  <td>{customer.industry_name}</td>
                </tr>
              );
            })}
          </tbody>
        </Table>
      </Card.Body>
      <Card.Body>
        <Link className="float-right" to="/crm/customer">
          Show all
        </Link>
      </Card.Body>
    </Card>
  );
}
