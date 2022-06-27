import { useFormData } from "../../../common/field";
import { Dialog } from "primereact/dialog";
import { useEffect, useContext, useRef } from "react";

import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import { Dropdown } from "primereact/dropdown";

import CustomerService from "../service";
import { useState } from "react";
import { ToastContext } from "../../../providers/ToastProvider";

const customerService = new CustomerService();
export default function AdditionalContactForm({
  visible,
  onHide,
  onSubmit,
  contact,
  addContact = false,
  showCustomer = false,
}) {
  const [options, setOptions] = useState({
    country: { choices: [] },
    customer: { choice: [] },
  });
  const [contactDetails, setContactDetails, handleOnChange] = useFormData(
    contact
      ? contact
      : {
          customer: "",
          contact_name: "",
          designation: "",
          country: "",
          location: "",
          email: "",
          phone: "",
        }
  );
  const [submitted, setSubmitted] = useState(false);

  const dialogDivAppendRef = useRef(null);

  const toast = useContext(ToastContext);

  useEffect(() => {
    if (contact) {
      let c = contact;

      // set null values to empty string
      c.designation = c.designation ? c.designation : "";
      c.phone = c.phone ? c.phone : "";

      setContactDetails(c);
    }
    // eslint-disable-next-line
  }, [contact]);

  useEffect(() => {
    customerService
      .getCustomerContactOptions()
      .then((data) => setOptions(data))
      .catch((_) => toast.showWarning("Error fetching data"));
  }, [toast]); // eslint-disable-line react-hooks/exhaustive-deps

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

  const addCustomerContactForm = (
    <div style={{ width: "90vw" }}>
      <div className="p-fluid formgrid grid m-5">
        {showCustomer ? (
          <div className="field col-12">
            <label htmlFor="customer">Customer Name*</label>
            <Dropdown
              id="customer"
              name="customer"
              value={contactDetails.customer}
              onChange={handleOnChange}
              options={options.customer.choices}
              optionLabel="display_name"
              optionValue="value"
              className={
                !contactDetails.customer && submitted ? "p-invalid" : ""
              }
              required
            />
          </div>
        ) : null}
        <div className="field col-12">
          <label htmlFor="contact_name">Contact Name *</label>
          <InputText
            id="contact_name"
            name="contact_name"
            value={contactDetails.contact_name}
            onChange={handleOnChange}
            type="text"
            required
          />
        </div>
        <div className="field col-12">
          <label htmlFor="country">Country *</label>
          <Dropdown
            id="country"
            name="country"
            value={contactDetails.country}
            onChange={handleOnChange}
            options={options.country.choices}
            optionLabel="display_name"
            optionValue="value"
            filter
            showClear
            filterBy="display_name"
            placeholder="Select a Country"
            className={!contactDetails.country && submitted ? "p-invalid" : ""}
            valueTemplate={selectedCountryTemplate}
            itemTemplate={countryOptionTemplate}
            required
          />
        </div>
        <div className="field col-12">
          <label htmlFor="location">Location *</label>
          <InputText
            id="location"
            name="location"
            value={contactDetails.location}
            onChange={handleOnChange}
            type="text"
            required
          />
        </div>
        <div className="field col-12">
          <label htmlFor="designation">Designation</label>
          <InputText
            id="designation"
            name="designation"
            value={contactDetails.designation}
            onChange={handleOnChange}
            type="text"
          />
        </div>
        <div className="field col-12 md:col-6">
          <label htmlFor="email">Contact Email *</label>
          <InputText
            id="email"
            name="email"
            value={contactDetails.email}
            onChange={handleOnChange}
            type="email"
            required
          />
        </div>
        <div className="field col-12 md:col-6">
          <label htmlFor="phone">Contact Number</label>
          <InputText
            id="phone"
            name="phone"
            value={contactDetails.phone}
            onChange={handleOnChange}
            type="string"
          />
        </div>
      </div>
    </div>
  );

  const formFooter = (
    <>
      <Button
        label="Close"
        icon="pi pi-times"
        className="p-button-text"
        onClick={onHide}
      />
      <Button
        label={addContact ? "Add" : "Update"}
        icon="pi pi-check"
        className="p-button-text"
        type="submit"
      />
    </>
  );

  const submitForm = async (e) => {
    e.preventDefault();

    let success = await onSubmit(contactDetails);

    if (success) {
      onHide();
      setContactDetails({
        customer: "",
        contact_name: "",
        designation: "",
        location: "",
        country: "",
        email: "",
        phone: "",
      });
    }
  };

  return (
    <form onSubmit={submitForm} onInvalid={() => setSubmitted(true)}>
      {/* append the dialog to this div */}
      <div ref={dialogDivAppendRef}></div>

      {/* Dialog should be appended to a div inside form */}
      <Dialog
        header="Contact"
        appendTo={dialogDivAppendRef.current}
        visible={visible}
        onHide={onHide}
        footer={formFooter}
      >
        {addCustomerContactForm}
      </Dialog>
    </form>
  );
}
