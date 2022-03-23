import { useState, useContext } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Panel } from "primereact/panel";
import { Button } from "primereact/button";
import { Ripple } from "primereact/ripple";

import { ToastContext } from "../../../providers/ToastProvider";
import CustomerService from "../service";
import "./customerImport.scss";

const customerService = new CustomerService();

export default function CustomerPanel({
  parsedData,
  setParsedData,
  countryBodyTemplate,
  industryBodyTemplate,
  actionBodyTemplate,
}) {
  const [selectedCustomers, setSelectedCustomers] = useState([]);
  const toast = useContext(ToastContext);

  const onUploadAllHandle = () => {
    Object.entries(selectedCustomers).map((selectedCustomer) => {
      customerService
        .addCustomer(selectedCustomer[1].parsed_data)
        .then(() => {
          // Remove the selected and uploaded data from the parsed Data
          const newParsedData = parsedData.filter(
            (pr) => !selectedCustomers.includes(pr)
          );
          setParsedData(newParsedData);

          // setting the selected Customers empty or else
          setSelectedCustomers([]);

          toast.showSuccess("Successfully Added");
        })
        .catch((err) => {
          let errMess = err.response.data;
          Object.entries(errMess).map((eMsg) => {
            toast.showError(`${eMsg[0]}`, `${eMsg[1]}`);
            return null;
          });
        });
      return null;
    });
  };

  const template = (options) => {
    const toggleIcon = options.collapsed
      ? "pi pi-chevron-down"
      : "pi pi-chevron-up";
    const className = `${options.className} justify-content-between`;
    const titleClassName = `${options.titleClassName} pl-1`;

    return (
      <div className={className}>
        <span className={titleClassName}>Uploaded</span>
        <div>
          <Button
            label="Upload"
            className="p-button-success mr-5"
            onClick={onUploadAllHandle}
            disabled={!selectedCustomers || !selectedCustomers.length}
          />
          <button
            className={options.togglerClassName}
            onClick={options.onTogglerClick}
          >
            <span className={toggleIcon}></span>
            <Ripple />
          </button>
        </div>
      </div>
    );
  };
  return (
    <Panel headerTemplate={template} toggleable>
      <DataTable
        value={parsedData}
        selection={selectedCustomers}
        onSelectionChange={(e) => setSelectedCustomers(e.value)}
        className="custom-datatable-header"
        emptyMessage="No Data to Show"
      >
        <Column
          selectionMode="multiple"
          headerStyle={{ width: "3rem" }}
        ></Column>
        <Column field="parsed_data.customer" header="Customer *"></Column>
        <Column field="parsed_data.website" header="Website *"></Column>
        <Column
          field="parsed_data.industry"
          header="Industry *"
          body={industryBodyTemplate}
        ></Column>
        <Column
          field="parsed_data.country"
          header="Country *"
          body={countryBodyTemplate}
        ></Column>
        <Column field="parsed_data.location" header="Location *"></Column>
        <Column
          field="parsed_data.contact_person"
          header="Contact Person *"
        ></Column>
        <Column
          field="parsed_data.contact_email"
          header="Contact Email *"
        ></Column>
        <Column
          field="parsed_data.contact_number"
          header="Contact Number *"
        ></Column>
        <Column
          field="parsed_data.area_of_specialization"
          header="Area of Specialization"
        ></Column>
        <Column field="parsed_data.comments" header="Comments"></Column>
        <Column field="parsed_data.about" header="About"></Column>
        <Column header="Action" body={actionBodyTemplate}></Column>
      </DataTable>
    </Panel>
  );
}
