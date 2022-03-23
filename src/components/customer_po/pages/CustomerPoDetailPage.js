import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Panel } from "primereact/panel";
import Spinner from "../../../hoc/Spinner/Spinner";
import CustomerPoService from "../service";
import EditCustomerPo from "../crud/EditCustomerPo";
import { CustomerPoRefreshContext } from "../context";

const customerPoService = new CustomerPoService();
export function CustomerPoDetailPage() {
  // get customer id from url param
  let { customerPoId } = useParams();

  const [customerPo, setCustomerPo] = useState();

  const getCustomerPo = () => {
    customerPoService
      .getCustomerPoDetail(customerPoId)
      .then((data) => setCustomerPo(data));
  };

  useEffect(() => {
    customerPoService
      .getCustomerPoDetail(customerPoId)
      .then((data) => setCustomerPo(data));
  }, [customerPoId]);

  return (
    <CustomerPoRefreshContext.Provider
      value={{ getCustomerPo: getCustomerPo, customerPo: customerPo }}
    >
      {customerPo ? (
        <div className="grid">
          <div className="col-12 md:col-8 md:col-offset-2">
            <Panel header="CustomerPo Detail">
              <EditCustomerPo customerPo={customerPo} />
            </Panel>
          </div>
        </div>
      ) : (
        <Spinner />
      )}
    </CustomerPoRefreshContext.Provider>
  );
}
