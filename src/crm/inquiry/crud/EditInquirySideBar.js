import { useState, useEffect, useContext } from "react";
import { Dropdown } from "primereact/dropdown";
import { Divider } from "primereact/divider";
import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import { InputTextarea } from "primereact/inputtextarea";
import InquiryService from "../service";
import { useFormData } from "../../../common/field";
import { ToastContext } from "../../../providers/ToastProvider";

const inquiryService = new InquiryService();
export default function EditInquirySideBar({ inquiry }) {
  // initiating options with empty array for choices to overcome *undefined error*
  const [options, setOptions] = useState({
    country: { choices: [] },
    types: { choices: [] },
    region: { choices: [] },
    inquery_status: { choices: [] },
    Reasons: { choices: [] },
  });

  const [inquiryDetails, , handleOnChange] = useFormData(inquiry);
  const [editing, setEditing] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const toast = useContext(ToastContext);

  const getOptions = () => {
    inquiryService.getInquiryOptions().then((data) => {
      setOptions(data.options);
    });
  };

  useEffect(() => {
    getOptions();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const updateInquiry = (e) => {
    inquiryService
      .updateInquiry(inquiry.id, inquiryDetails)
      .then((inquiry) => toast.showSuccess("Saved"))
      .catch((_) => toast.showWarning("There was an error fetching data"));

    setEditing(false);
    e.preventDefault();
  };
  const inquiryEditHeader = (
    <div>
      <div className="text-center">
        <Button
          label="Save"
          icon="pi pi-check"
          className="p-button-text"
          type="submit"
          disabled={!editing}
        />
        <Button
          label="Edit"
          icon="pi pi-pencil"
          type="button"
          className="p-button-text"
          disabled={editing}
          onClick={() => setEditing(true)}
        />
      </div>
    </div>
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

  const updateInquiryForm = (
    <>
      <div className="p-fluid formgrid grid">
        <div className="field col">
          <label htmlFor="irr_no">IRR No *</label>
          <InputText
            id="irr_no"
            name="irr_no"
            value={inquiryDetails.irr_no}
            onChange={handleOnChange}
            type="text"
            disabled
          />
        </div>
        <div className="field">
          <label htmlFor="ref_no">Reference No</label>
          <InputText
            id="ref_no"
            name="ref_no"
            value={inquiryDetails.ref_no}
            onChange={handleOnChange}
            type="text"
          />
        </div>
        <div className="field col">
          <label htmlFor="owner">Owner *</label>
          <InputText
            id="owner"
            name="owner"
            value={inquiryDetails.owner}
            onChange={handleOnChange}
            type="text"
          />
        </div>
      </div>

      <div className="p-fluid formgrid grid">
        <div className="field col">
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
          />
        </div>

        <div className="field col">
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
      </div>

      <div className="p-fluid formgrid grid">
        <div className="field col">
          <label htmlFor="contactperson">Contact Person *</label>
          <InputText
            id="contactperson"
            name="contactperson"
            value={inquiryDetails.contactperson}
            onChange={handleOnChange}
            type="text"
            disabled={!editing}
            required
          />
        </div>

        <div className="field col">
          <label htmlFor="contactnumber">Contact Number *</label>
          <InputText
            id="contactnumber"
            name="contactnumber"
            value={inquiryDetails.contactnumber}
            onChange={handleOnChange}
            type="text"
            required
          />
        </div>
      </div>

      <div className="p-fluid formgrid grid">
        <div className="field col">
          <label htmlFor="customeremail_id">Customer Email *</label>
          <InputText
            id="customeremail_id"
            name="customeremail_id"
            value={inquiryDetails.customeremail_id}
            onChange={handleOnChange}
            type="email"
          />
        </div>

        <div className="field col">
          <label htmlFor="region">Region*</label>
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
            placeholder="Select a Region"
            className={!inquiryDetails.country && submitted ? "p-invalid" : ""}
            valueTemplate={selectedCountryTemplate}
            itemTemplate={countryOptionTemplate}
            required
          />
        </div>
      </div>

      <div className="p-fluid formgrid grid">
        <div className="field col-12">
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
      </div>

      <div className="p-fluid formgrid grid">
        <div className="field col">
          <label htmlFor="dateofinquiry">Date Of Inquiry *</label>
          <InputText
            id="dateofinquiry"
            name="dateofinquiry"
            value={inquiryDetails.dateofinquiry}
            onChange={handleOnChange}
            type="date"
            // min={new Date().toISOString().split("T")[0]}
            required
          />
        </div>

        <div className="field col">
          <label htmlFor="targetdate">Target Date *</label>
          <InputText
            id="targetdate"
            name="targetdate"
            value={inquiryDetails.targetdate}
            onChange={handleOnChange}
            type="date"
            // min={new Date().toISOString().split("T")[0]}
            required
          />
        </div>
      </div>
      <div className="p-fluid formgrid grid">
        <div className="field col-12">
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
      </div>
      <div className="p-fluid formgrid grid">
        <div className="field col-12">
          <label htmlFor="region">Status*</label>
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
            placeholder="inquery status"
            className={
              !inquiryDetails.inquery_status && submitted ? "p-invalid" : ""
            }
            valueTemplate={selectedCountryTemplate}
            itemTemplate={countryOptionTemplate}
            required
          />
        </div>
      </div>
      <div className="p-fluid formgrid grid">
        <div className="field col-12">
          <label htmlFor="Reasons">Reason for Loss *</label>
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
      </div>
      <div className="p-fluid formgrid grid">
        <div className="field col-12">
          <label htmlFor="description_for_loss">
          Reason/Comments *
          </label>
          <InputTextarea
            id="description_for_loss"
            name="description_for_loss"
            value={inquiryDetails.description_for_loss}
            onChange={handleOnChange}
            type="text"
            required
          />
        </div>
      </div>
    </>
  );

  return (
    <div>
      <form onSubmit={updateInquiry} onInvalid={() => setSubmitted(true)}>
        {inquiryEditHeader}
        <Divider />
        {updateInquiryForm}
      </form>
    </div>
  );
}
