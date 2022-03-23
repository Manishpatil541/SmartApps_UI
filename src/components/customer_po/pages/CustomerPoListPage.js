import { ListCustomerPo } from "../crud";
import { TabView, TabPanel } from "primereact/tabview";
import { CustomerPoRefreshContext } from "../context"
import {ListPoApproval} from "../crud/ListPoApproval"
import { ListRejectedPo } from "../crud/ListRejectedPo"

export function CustomerPoListPage() {
  return (
    <CustomerPoRefreshContext.Provider>
      <div className="m-2">
        <TabView>
          <TabPanel header="PO List">
            <ListCustomerPo />
          </TabPanel>
          <TabPanel header= "PO Approval">
            <ListPoApproval />
          </TabPanel>
          <TabPanel header="Rejected PO">
            <ListRejectedPo />
          </TabPanel>
        </TabView>
      </div>
    </CustomerPoRefreshContext.Provider>
  );
}
