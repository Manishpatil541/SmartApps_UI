import { useEffect, useState, useContext } from "react";
import { connect } from "react-redux";
import { Panel } from "primereact/panel";
import { useParams } from "react-router-dom";
import { ToastContext } from "../../../providers/ToastProvider";

import { ExistingCustomerCard, NewCustomer } from "../compare";
import CustomerService from "../service";
import { hasListApprovalPerm } from "../../../permissions";

const customerService = new CustomerService();
function _ComparingApprovalCustomer({ user }) {
  const toast = useContext(ToastContext);

  let { customerId } = useParams();
  const [customer, setCustomer] = useState({});
  const [similarCustomers, setSimilarCustomers] = useState([]);

  useEffect(() => {
    customerService
      .getCustomerDetail(customerId)
      .then((data) => setCustomer(data))
      .catch((_) => toast.showWarning("There was an error fetching data"));

    customerService
      .getSimilarCustomer(customerId)
      .then((data) => setSimilarCustomers(data))
      .catch((_) => toast.showWarning("There was an error fetching data"));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <>
      {user && hasListApprovalPerm(user) ? (
        <div className="grid">
          <div className="col">
            <NewCustomer customer={customer} />
          </div>
          <div className="col">
            <Panel header="Existing Customers">
              <div className="grid">
                {!similarCustomers.length
                  ? "No similar customer to compare"
                  : null}
                {similarCustomers.map((customer) => (
                  <ExistingCustomerCard customer={customer} key={customer.id} />
                ))}
              </div>
            </Panel>
          </div>
        </div>
      ) : (
        <div>You are not authorized</div>
      )}
    </>
  );
}

const mapStateToProps = (state) => {
  return {
    user: state.user,
  };
};

const ComparingApprovalCustomer = connect(mapStateToProps)(
  _ComparingApprovalCustomer
);

export { ComparingApprovalCustomer };
