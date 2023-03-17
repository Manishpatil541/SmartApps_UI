import { ListCustomerPo } from "../crud";
import { TabView, TabPanel } from "primereact/tabview";
import { CustomerPoRefreshContext } from "../context";
import { ListPoApproval } from "../crud/ListPoApproval";
import { ListRejectedPo } from "../crud/ListRejectedPo";
import { useSearchParams } from "react-router-dom";
import { useState } from "react";

export function CustomerPoListPage() {
  const [searchParams] = useSearchParams();
  const [activeIndex, setActiveIndex] = useState(
    searchParams.get("activeTab") ? Number(searchParams.get("activeTab")) : 0
  );

  return (

    <CustomerPoRefreshContext.Provider>
      <div style={{ position: "relative", top: "100px" }}>
        <div className="m-2">
          <TabView
            activeIndex={activeIndex}
            onTabChange={(e) => setActiveIndex(e.index)}
          >
            <TabPanel header="PO List">
              <ListCustomerPo />
            </TabPanel>
            <TabPanel header="PO Approval">
              <ListPoApproval />
            </TabPanel>
            <TabPanel header="Rejected PO">
              <ListRejectedPo />
            </TabPanel>
          </TabView>
        </div>
      </div>
    </CustomerPoRefreshContext.Provider>
  );
}
