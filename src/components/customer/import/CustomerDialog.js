import { InputText } from "primereact/inputtext";
import { Dropdown } from "primereact/dropdown";
import { Dialog } from "primereact/dialog";

export default function CustomerDialog({
  customerData,
  onInputChange,
  options,
  customerEditDialog,
  customerDialogFooter,
  hideDialog,
}) {
  return (
    <Dialog
      visible={customerEditDialog}
      style={{ width: "1000px" }}
      header="Customer Details"
      modal
      className="p-fluid"
      footer={customerDialogFooter}
      onHide={hideDialog}
    >
      <div className="formgrid grid mt-3">
        <div className="col-12 md:col-12 lg:col-6 p-float-label mb-2">
          <InputText
            id="customer_name"
            value={customerData.parsed_data.customer}
            onChange={(e) => onInputChange(e, "customer")}
            className={customerData.errors.customer ? "p-invalid" : ""}
            required
            autoFocus
          />
          <label htmlFor="customer_name">Customer Name *</label>
          {customerData.errors.customer && (
            <small className="p-error">Enter a valid Customer</small>
          )}
        </div>
        <div className="col-12 md:col-12 lg:col-6 p-float-label">
          <InputText
            id="website"
            type="url"
            value={customerData.parsed_data.website}
            onChange={(e) => onInputChange(e, "website")}
            className={customerData.errors.website ? "p-invalid" : ""}
            required
            autoFocus
          />
          <label htmlFor="website">Website *</label>
          {customerData.errors.website && (
            <small className="p-error">Enter a valid website Address.</small>
          )}
        </div>
      </div>
      <div className="formgrid grid">
        <div className="col-12 md:col-12 lg:col-6 field">
          <label htmlFor="industry">Industry *</label>
          <Dropdown
            name="industry"
            value={customerData.parsed_data.industry}
            onChange={(e) => onInputChange(e, "industry")}
            className={customerData.errors.industry ? "p-invalid" : ""}
            options={options.industry.choices}
            optionLabel="display_name"
            optionValue="value"
            filter
            showClear
            filterBy="display_name"
            placeholder="Select a Industry"
            required
          />
          {customerData.errors.industry && (
            <small className="p-error">
              Enter a valid Industry from the dropdown.
            </small>
          )}
        </div>
        <div className="col-12 md:col-12 lg:col-6 field mb-2">
          <label htmlFor="country">Country *</label>
          <Dropdown
            name="country"
            value={customerData.parsed_data.country}
            onChange={(e) => onInputChange(e, "country")}
            className={customerData.errors.country ? "p-invalid" : ""}
            options={options.country.choices}
            optionLabel="display_name"
            optionValue="value"
            filter
            showClear
            filterBy="display_name"
            placeholder="Select a Country"
            required
          />
          {customerData.errors.country && (
            <small className="p-error">
              Enter a valid Country from the dropdown.
            </small>
          )}
        </div>
      </div>
      <div className="formgrid grid mt-4">
        <div className="col-12 md:col-12 lg:col-6 p-float-label mb-2">
          <InputText
            id="location"
            value={customerData.parsed_data.location}
            onChange={(e) => onInputChange(e, "location")}
            className={customerData.errors.location ? "p-invalid" : ""}
            required
            autoFocus
          />
          <label htmlFor="country">Location *</label>
          {customerData.errors.location && (
            <small className="p-error">Enter a valid location.</small>
          )}
        </div>
        <div className="col-12 md:col-12 lg:col-6 p-float-label mb-2">
          <InputText
            id="contact_person"
            value={customerData.parsed_data.contact_person}
            onChange={(e) => onInputChange(e, "contact_person")}
            className={customerData.errors.contact_person ? "p-invalid" : ""}
            required
            autoFocus
          />
          <label htmlFor="contact_person">Contact Person *</label>
          {customerData.errors.contact_person && (
            <small className="p-error">Enter a valid Contact Person.</small>
          )}
        </div>
      </div>
      <div className="formgrid grid mt-4">
        <div className="col-12 md:col-12 lg:col-6 col-12 md:col-12 lg:col-6 p-float-label mb-4">
          <InputText
            id="contact_email"
            type="email"
            value={customerData.parsed_data.contact_email}
            className={customerData.errors.contact_email ? "p-invalid" : ""}
            onChange={(e) => onInputChange(e, "contact_email")}
            required
            autoFocus
          />
          <label htmlFor="contact_email">Contact Email *</label>
          {customerData.errors.contact_email && (
            <small className="p-error">Enter a valid Email Address.</small>
          )}
        </div>
        <div className="col-12 md:col-12 lg:col-6 col-12 md:col-12 lg:col-6 p-float-label mb-4">
          <InputText
            id="contact_number"
            value={customerData.parsed_data.contact_number}
            onChange={(e) => onInputChange(e, "contact_number")}
            className={customerData.errors.contact_number ? "p-invalid" : ""}
            autoFocus
          />
          <label htmlFor="contact_number">Contact Number</label>
        </div>
      </div>
      <div className="col-12 p-float-label mt-2 mb-4">
        <InputText
          id="comments"
          value={customerData.parsed_data.comments}
          className={customerData.errors.comments ? "p-invalid" : ""}
          onChange={(e) => onInputChange(e, "comments")}
          autoFocus
        />
        <label htmlFor="comments">Comments</label>
      </div>
      <div className="col-12 p-float-label mb-4">
        <InputText
          id="area_of_specialization"
          value={customerData.parsed_data.area_of_specialization}
          onChange={(e) => onInputChange(e, "area_of_specialization")}
          className={
            customerData.errors.area_of_specialization ? "p-invalid" : ""
          }
          autoFocus
        />
        <label htmlFor="area_of_specialization">Area Of Specialization</label>
      </div>
      <div className="col-12 p-float-label mb-4">
        <InputText
          id="about"
          value={customerData.parsed_data.about}
          className={customerData.errors.about ? "p-invalid" : ""}
          onChange={(e) => onInputChange(e, "about")}
          autoFocus
        />
        <label htmlFor="about">About</label>
      </div>
    </Dialog>
  );
}
