import { useState, useEffect } from "react";
import CustomerInvoiceService from "../service";
import { CustomerInvoiceRefreshContext } from "../context";
import { useParams } from "react-router";
import { Panel } from "primereact/panel";
import Spinner from "../../../hoc/Spinner/Spinner";
import EditCustomerInvoice from "../crud/EditCustomerInvoice";

const customerInvoiceService = new CustomerInvoiceService();
export function CustomerInvoiceDetailPage() {
  let { customerInvoiceId } = useParams();

  const [customerInvoice, setCustomerInvoice] = useState();

  const getCustomerInvoice = () => {
    customerInvoiceService
      .getCustomerInvoiceDetail(customerInvoiceId)
      .then((data) => setCustomerInvoice(data));
  };

  useEffect(() => {
    customerInvoiceService
      .getCustomerInvoiceDetail(customerInvoiceId)
      .then((data) => setCustomerInvoice(data));
  }, [customerInvoiceId]);

  return (
    <CustomerInvoiceRefreshContext.Provider
      value={{
        getCustomerInvoice: getCustomerInvoice,
        customerInvoice: customerInvoice,
      }}
    >
      {customerInvoice ? (
        <div className="grid">
          <div className="col-12 md:col-8 md:col-offset-2">
            <Panel header="Customer Invoice Details">
              <EditCustomerInvoice customerInvoice={customerInvoice} />
            </Panel>
          </div>
        </div>
      ) : (
        <Spinner />
      )}
    </CustomerInvoiceRefreshContext.Provider>
  );
}
