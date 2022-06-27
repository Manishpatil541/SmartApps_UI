import { useEffect, useState, useContext } from "react";
import { Link } from "react-router-dom";
import { Card, Table } from "react-bootstrap";
import axios from "../../../axiosInstance";
import { ToastContext } from "../../../providers/ToastProvider";

export default function RecentlyModifiedCustomerPO() {
  const [customerPoList, setCustomerPoList] = useState([]);

  const toast = useContext(ToastContext);

  const getRecentlyModifiedCustomerPO = () => {
    axios
      .get("api/customer_po/po/?ordering=-modified_on&limit=5")
      .then((res) => {
        setCustomerPoList(res.data.results);
      })
      .catch((_) => toast.showWarning("There was an error fetching data"));
  };

  useEffect(() => {
    getRecentlyModifiedCustomerPO();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <Card>
      <Card.Body>
        <Table responsive>
          <thead>
            <tr>
              <th>Customer</th>
              <th>PO Number</th>
              <th>Expiry Date</th>
            </tr>
          </thead>
          <tbody>
            {customerPoList.map((customer) => {
              return (
                <tr key={customer.id}>
                  <td>
                    <Link to={"/customerpo/" + customer.id}>
                      {customer.customer}
                    </Link>
                  </td>
                  <td>{customer.po_no}</td>
                  <td>{customer.expiry_date}</td>
                </tr>
              );
            })}
          </tbody>
        </Table>
      </Card.Body>
      <Card.Body>
        <Link className="float-right" to="/crm/customerpo">
          Show all
        </Link>
      </Card.Body>
    </Card>
  );
}
