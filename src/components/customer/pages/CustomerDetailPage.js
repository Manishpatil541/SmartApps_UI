import { useState, useEffect, useContext } from "react";
import { useParams } from "react-router-dom";
import { Panel } from "primereact/panel";
import { TabPanel, TabView } from "primereact/tabview";

import Spinner from "../../../hoc/Spinner/Spinner";
import CustomerService from "../service";
import StagePanel from "../stages";
import EditCustomerSideBar from "../crud/EditCustomerSideBar";
import CustomerOutcome from "../crud/CustomerOutcome";
import Notes from "../notes";
import { CustomerRefreshContext } from "../context";
import { WeekPlan } from "../planAhead/WeekPlan";
import { AdditionalCustomerContact } from "../contact";
import { ApproveRejectCustomerButton } from "../compare";
import { UserContext } from "../../../providers/UserProvider";
import { InputTextarea } from "primereact/inputtextarea";
import { Button } from "primereact/button";
import { ToastContext } from "../../../providers/ToastProvider";

const customerService = new CustomerService();
export function CustomerDetailPage() {
  // get customer id from url param
  let { customerId } = useParams();
  const toast = useContext(ToastContext);
  const [customer, setCustomer] = useState();
  const [competitor, setCompetitor] = useState();

  const user = useContext(UserContext);

  const getCustomer = () => {
    customerService
      .getCustomerDetail(customerId)
      .then((data) => setCustomer(data));
  };

  useEffect(() => {
    customerService
      .getCustomerDetail(customerId)
      .then((data) => setCustomer(data));
  }, [customerId]);

  const handleSubmit = (e) => {
    let data = {
      competitors: competitor,
    };
    customerService.patchCustomer(customer.id, data).then((_) => {
      toast.showSuccess("saved");
      getCustomer();
    });
    e.preventDefault();
  };

  return (
    <CustomerRefreshContext.Provider
      value={{ getCustomer: getCustomer, customer: customer }}
    >
      {customer ? (
        <div className="grid">
          <div className="col-12 md:col-3 lg:col-3">
            <Panel header="Customer Detail">
              <EditCustomerSideBar customer={customer} />
            </Panel>
          </div>
          <div className="col-12 md:col-6 lg:col-6">
            <TabView className="mt-2">
              <TabPanel header="Stages">
                {customer.confirmed_addition ? (
                  <StagePanel customer={customer} />
                ) : (
                  <strong>Can't edit stage. Customer {customer.outcome}</strong>
                )}
              </TabPanel>
              <TabPanel header="Additional Contacts">
                <AdditionalCustomerContact customer={customer} />
              </TabPanel>
            </TabView>
          </div>
          <div className="col-12 md:col-3 lg:col-3">
            <Panel header="Other">
              <Notes customerId={customerId} />
              <hr></hr>
              {customer.confirmed_addition ? <CustomerOutcome /> : null}
            </Panel>
            {user.hasPermission(["CEO", "Admin"]) ? (
              <Panel header="Customer Rejection">
                <ApproveRejectCustomerButton customer={customer} />
              </Panel>
            ) : null}
            <WeekPlan />

            <Panel header="Competitors">
              <InputTextarea
                type="text"
                rows={5}
                cols={40}
                name="competitors"
                value={!competitor ? customer.competitors : competitor}
                onChange={(e) => setCompetitor(e.target.value)}
                style={{ width: "100%" }}
              />
              <Button
                type="submit"
                label="Save"
                className="block mx-auto"
                icon="pi pi-check"
                onClick={handleSubmit}
              />
            </Panel>
          </div>
        </div>
      ) : (
        <Spinner />
      )}
    </CustomerRefreshContext.Provider>
  );
}
