import { useNavigate } from "react-router-dom";
import { Dialog } from "primereact/dialog";
import { Skeleton } from "primereact/skeleton";
import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import { Dropdown } from "primereact/dropdown";
import { InputTextarea } from "primereact/inputtextarea";
import InquiryService from "../service";
import { useFormData } from "../../../common/field";
import React, { useState, useEffect, useContext, useRef } from "react";
import { ToastContext } from "../../../providers/ToastProvider";

const inquiryService = new InquiryService();
export default function AddInquiryDialog({ isVisible, hideDialog }) {
  // initiating options with empty array for choices to overcome *undefined error*
  const [options, setOptions] = useState({
    region: { choices: [] },
    types: { choices: [] },
    inquery_status: { choices: [] },
    Reasons: { choices: [] },
  });

  console.log(options.inquery_status.choices);
  const [inquiryDetails, , handleOnChange] = useFormData({});
  const [submitted, setSubmitted] = useState(false);

  let navigate = useNavigate();

  const dialogDivAppendRef = useRef(null);
  const toast = useContext(ToastContext);

  const getOptions = () => {
    inquiryService
      .getInquiryOptions()
      .then((data) => {
        setOptions(data.options);
      })
      .catch((_) => toast.showWarning("There was an error fetching data"));
  };

  useEffect(() => {
    getOptions();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const addInquiry = (e) => {
    inquiryService
      .addInquiry(inquiryDetails)
      .then((inquiry) => {
        return navigate(`/inquiry/${inquiry.id}`);
      })
      .catch((_) => toast.showWarning("There was an error fetching data"));

    e.preventDefault();
  };

  const inquiryDialogFooter = (
    <>
      <Button
        label="Close"
        icon="pi pi-times"
        className="p-button-text"
        onClick={hideDialog}
      />
      <Button
        label="Add"
        icon="pi pi-check"
        className="p-button-text"
        type="submit"
      />
    </>
  );

  const selectedCountryTemplate = (option, props) => {
    if (option) {
      return (
        <div className="country-item country-item-value">
          <span
            className={`flag-icon flag-icon-${option.value.toLowerCase()}`}
            width={30}
          ></span>
          <span> {option.display_name}</span>
        </div>
      );
    }

    return <span>{props.placeholder}</span>;
  };

  const countryOptionTemplate = (option) => {
    return (
      <div className="country-item">
        <span
          className={`flag-icon flag-icon-${option.value.toLowerCase()}`}
          width={30}
        ></span>
        <div>{option.display_name}</div>
      </div>
    );
  };

  const dateBodyTemplate = (rowData) => {
    return (
      <React.Fragment>
        <span className="p-column-title"></span>
        <span>{rowData.dateofinquiry}</span>
      </React.Fragment>
    );
  };

  const addInquiryForm = (
    <>
      <div className="field">
        <div className="field">
          <label htmlFor="ref_no">Reference No</label>
          <InputText
            id="ref_no"
            name="ref_no"
            placeholder="Self Reference"
            value={inquiryDetails.ref_no}
            onChange={handleOnChange}
            type="text"
          />
        </div>
        <div className="field">
          <label htmlFor="owner">Owner *</label>
          <InputText
            id="owner"
            name="owner"
            value={inquiryDetails.owner}
            onChange={handleOnChange}
            type="text"
            required
          />
        </div>

        <div className="field">
          <label htmlFor="types">Types*</label>
          <Dropdown
            id="types"
            name="types"
            value={inquiryDetails.types}
            onChange={handleOnChange}
            options={options.types.choices}
            optionLabel="display_name"
            optionValue="value"
            className={!inquiryDetails.types && submitted ? "p-invalid" : ""}
            placeholder="Select a Type"
            required
          />
        </div>

        <div className="field">
          <label htmlFor="customername">Customer Name *</label>
          <InputText
            id="customername"
            name="customername"
            value={inquiryDetails.customername}
            onChange={handleOnChange}
            type="name"
            required
          />
        </div>

        <div className="field">
          <label htmlFor="contactperson">Contact Person *</label>
          <InputText
            id="contactperson"
            name="contactperson"
            value={inquiryDetails.contactperson}
            onChange={handleOnChange}
            type="text"
            required
          />
        </div>

        <div className="field">
          <label htmlFor="contactnumber">Contact Number*</label>
          <InputText
            id="contactnumber"
            name="contactnumber"
            value={inquiryDetails.contactnumber}
            onChange={handleOnChange}
            type="string"
          />
        </div>

        <div className="field">
          <label htmlFor="customeremail_id">Customer Email *</label>
          <InputText
            id="customeremail_id"
            name="customeremail_id"
            value={inquiryDetails.customeremail_id}
            onChange={handleOnChange}
            type="email"
          />
        </div>

        <div className="field">
          <label htmlFor="region">Region *</label>
          <Dropdown
            id="region"
            name="region"
            value={inquiryDetails.region}
            onChange={handleOnChange}
            options={options.region.choices}
            optionLabel="display_name"
            optionValue="value"
            filter
            showClear
            filterBy="display_name"
            placeholder="Select a Country"
            className={!inquiryDetails.region && submitted ? "p-invalid" : ""}
            valueTemplate={selectedCountryTemplate}
            itemTemplate={countryOptionTemplate}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="customeraddress">Customer Address *</label>
          <InputTextarea
            id="customeraddress"
            name="customeraddress"
            value={inquiryDetails.customeraddress}
            onChange={handleOnChange}
            type="text"
            required
          />
        </div>

        <div className="field">
          <label htmlFor="dateofinquiry">Date Of Inquiry *</label>
          <InputText
            id="dateofinquiry"
            name="dateofinquiry"
            value={inquiryDetails.dateofinquiry}
            onChange={handleOnChange}
            type="date"
            // min={new Date().toISOString().split("T")[0]}
            body={dateBodyTemplate}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="targetdate">Target Date *</label>
          <InputText
            id="targetdate"
            name="targetdate"
            value={inquiryDetails.targetdate}
            onChange={handleOnChange}
            type="date"
            // min={new Date().toISOString().split("T")[0]}
            body={dateBodyTemplate}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="briefinquirydescription">
            Brief Inquiry Description *
          </label>
          <InputTextarea
            id="briefinquirydescription"
            name="briefinquirydescription"
            value={inquiryDetails.briefinquirydescription}
            onChange={handleOnChange}
            type="text"
            required
          />
        </div>
        <div className="field">
          <label htmlFor="region">Status *</label>
          <Dropdown
            id="inquery_status"
            name="inquery_status"
            value={inquiryDetails.inquery_status}
            onChange={handleOnChange}
            options={options.inquery_status.choices}
            optionLabel="display_name"
            optionValue="value"
            // filter
            showClear
            // filterBy="display_name"
            placeholder="Select Status"
            className={
              !inquiryDetails.inquery_status && submitted ? "p-invalid" : ""
            }
            valueTemplate={selectedCountryTemplate}
            itemTemplate={countryOptionTemplate}
            required
          />
        </div>
        {inquiryDetails.inquery_status === "Loss" ? (
          <div className="field">
            <label htmlFor="region">Reason for Loss *</label>
            <Dropdown
              id="Reasons"
              name="Reasons"
              value={inquiryDetails.Reasons}
              onChange={handleOnChange}
              options={options.Reasons.choices}
              optionLabel="display_name"
              optionValue="value"
              // filter
              showClear
              // filterBy="display_name"
              placeholder="Select reason"
              className={
                !inquiryDetails.Reasons && submitted ? "p-invalid" : ""
              }
              valueTemplate={selectedCountryTemplate}
              itemTemplate={countryOptionTemplate}
              required
            />
          </div>
        ) : (
          " "
        )}
        {inquiryDetails.Reasons === "Others" ? (
          <div className="field">
            <label htmlFor="description_for_loss">Reason/Comments *</label>
            <InputTextarea
              id="description_for_loss"
              name="description_for_loss"
              value={inquiryDetails.description_for_loss}
              onChange={handleOnChange}
              type="text"
              required
            />
          </div>
        ) : (
          " "
        )}
      </div>
    </>
  );

  const skeleton = (
    <>
      <Skeleton />
      <br></br>
      <Skeleton />
      <br></br>
      <Skeleton width="50%" />
    </>
  );

  return (
    <div>
      <form onSubmit={addInquiry} onInvalid={() => setSubmitted(true)}>
        {/* append the dialog to this div */}
        <div ref={dialogDivAppendRef}></div>

        {/* Dialog should be appended to a div inside form */}
        <Dialog
          visible={isVisible}
          appendTo={dialogDivAppendRef.current}
          style={{ width: "60%" }}
          footer={inquiryDialogFooter}
          header="Inquiry Details"
          modal
          className="p-fluid"
          onHide={hideDialog}
        >
          {options ? addInquiryForm : skeleton}
        </Dialog>
      </form>
    </div>
  );
}
