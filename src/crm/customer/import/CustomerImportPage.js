import { useEffect, useState, useContext } from "react";
import { Button } from "primereact/button";

import { useNavigate } from "react-router-dom";

import { ToastContext } from "../../../providers/ToastProvider";
import CustomerPanel from "./CustomerPanel";
import ErrorPanel from "./ErrorPanel";
import CustomerDialog from "./CustomerDialog";

import CustomerService from "../service";

const customerService = new CustomerService();

export default function CustomerImport() {
  const navigate = useNavigate();
  const toast = useContext(ToastContext);

  const [options, setOptions] = useState({
    country: { choices: [] },
    industry: { choices: [] },
  });

  const [parsedData, setParsedData] = useState([]);
  const [errorData, setErrorData] = useState([]);
  const [customerData, setCustomerData] = useState({
    data: {},
    errors: {},
    has_error: false,
    parsed_data: { about: "" },
  });
  const [customerEditDialog, setCustomerEditDialog] = useState(false);

  const getOptions = () => {
    customerService
      .getCustomerOptions()
      .then((data) => {
        setOptions(data.options);
      })
      .catch((_) => toast.showWarning("There was an error fetching data"));
  };

  useEffect(() => {
    const map_data = navigate.location.state.data;
    const erDt = [];
    const prDt = [];
    map_data.forEach((dt) => {
      if (dt.has_error) {
        erDt.push(dt);
      } else {
        prDt.push(dt);
      }
    });
    setErrorData(erDt);
    setParsedData(prDt);

    getOptions();
  }, [navigate]); // eslint-disable-line react-hooks/exhaustive-deps

  const editCustomer = (customer) => {
    let newCustomer = customer;
    setCustomerData(newCustomer);
    setCustomerEditDialog(true);
  };

  const saveEditDialog = () => {
    setCustomerEditDialog(false);
  };

  const hideDialog = () => {
    setCustomerEditDialog(false);
  };

  const customerDialogFooter = (
    <>
      <Button
        label="Cancel"
        icon="pi pi-times"
        className="p-button-text"
        onClick={hideDialog}
      />
      <Button
        label="Save"
        type="Submit"
        icon="pi pi-check"
        className="p-button-text"
        onClick={saveEditDialog}
      />
    </>
  );

  const confirmDeleteCustomer = (customer) => {
    setCustomerData(customer);
    setCustomerEditDialog(false);
  };

  const actionBodyTemplate = (rowData) => {
    return (
      <>
        <Button
          icon="pi pi-pencil"
          className="p-button-rounded p-button-success mr-2"
          onClick={() => editCustomer(rowData)}
        />
        <Button
          icon="pi pi-trash"
          className="p-button-rounded p-button-warning"
          onClick={() => confirmDeleteCustomer(rowData)}
        />
      </>
    );
  };

  const onInputChange = (e, name) => {
    const val = (e.target && e.target.value) || "";
    let _customerData = { ...customerData };
    _customerData.parsed_data[`${name}`] = val;
    setCustomerData(_customerData);
  };

  const countryBodyTemplate = (rowData) => {
    return (
      <div>
        {options.country.choices.map((cOpt) => {
          if (cOpt.value === rowData.parsed_data.country) {
            return (
              <span key={cOpt.value} className="image-text">
                {cOpt.display_name}
              </span>
            );
          }
          return "";
        })}
      </div>
    );
  };

  const industryBodyTemplate = (rowData) => {
    return (
      <div>
        {options.industry.choices.map((iOpt) => {
          if (iOpt.value === rowData.parsed_data.industry) {
            return (
              <span key={iOpt.value} className="image-text">
                {iOpt.display_name}
              </span>
            );
          }
          return "";
        })}
      </div>
    );
  };

  return (
    <>
      <div className="import-panel">
        <CustomerPanel
          parsedData={parsedData}
          setParsedData={setParsedData}
          countryBodyTemplate={countryBodyTemplate}
          industryBodyTemplate={industryBodyTemplate}
          actionBodyTemplate={actionBodyTemplate}
        />
        <ErrorPanel
          errorData={errorData}
          setErrorData={setErrorData}
          countryBodyTemplate={countryBodyTemplate}
          industryBodyTemplate={industryBodyTemplate}
          actionBodyTemplate={actionBodyTemplate}
        />
      </div>
      <CustomerDialog
        customerData={customerData}
        onInputChange={onInputChange}
        options={options}
        customerEditDialog={customerEditDialog}
        customerDialogFooter={customerDialogFooter}
        hideDialog={hideDialog}
      />
    </>
  );
}
