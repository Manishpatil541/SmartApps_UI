import { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { Dropdown } from "primereact/dropdown";
import { Divider } from "primereact/divider";
import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import { InputTextarea } from "primereact/inputtextarea";
import EventService from "../service";
import { useFormData } from "../../../common/field";
import { ToastContext } from "../../../providers/ToastProvider";

const eventService = new EventService();
export default function EditEventSideBar({ event }) {
  // initiating options with empty array for choices to overcome *undefined error*
  const [options, setOptions] = useState({
    customer_name: { choices: [] },
    activity_type: { choices: [] },
    status_type: { choices: [] },
    priority_type: { choices: [] },
    visibility_type: { choices: [] },
    organization_type: { choices: [] },
    assigned_to: { choices: [] },
  });
  const [eventDetails, , handleOnChange] = useFormData(event);
  const [editing, setEditing] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  let history = useNavigate();
  const toast = useContext(ToastContext);

  const getOptions = () => {
    eventService.getEventOptions().then((data) => {
      setOptions(data.options);
    });
  };

  useEffect(() => {
    getOptions();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const updateEvent = (e) => {
    eventService
      .updateEvent(event.id, eventDetails)
      .then((event) => history.push("/event/" + event.id))
      .catch((_) => toast.showWarning("There was an error fetching data"));

    setEditing(false);
    e.preventDefault();
  };
  const eventEditHeader = (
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

  const updateEventForm = (
    <>
      <div className="p-fluid formgrid grid">
        <div className="field col">
          <label htmlFor="customer_name">Customer Name*</label>
          <Dropdown
            id="customer_name"
            name="customer_name"
            value={eventDetails.customer_name}
            onChange={handleOnChange}
            options={options.customer_name.choices}
            optionLabel="display_name"
            optionValue="value"
            className={
              !eventDetails.customer_name && submitted ? "p-invalid" : ""
            }
            required
          />
        </div>

        <div className="field col">
          <label htmlFor="contact_name">Contact Name*</label>
          <InputText
            id="contact_name"
            name="contact_name"
            value={eventDetails.contact_name}
            onChange={handleOnChange}
            type="text"
          />
        </div>
      </div>

      <div className="p-fluid formgrid grid">
        <div className="field col">
          <label htmlFor="start_date">Start Date*</label>
          <InputText
            id="start_date"
            name="start_date"
            value={eventDetails.start_date}
            onChange={handleOnChange}
            type="date"
            min={new Date().toISOString().split("T")[0]}
            required
          />
        </div>

        <div className="field col">
          <label htmlFor="end_date">End Date*</label>
          <InputText
            id="end_date"
            name="end_date"
            value={eventDetails.end_date}
            onChange={handleOnChange}
            type="date"
            min={new Date().toISOString().split("T")[0]}
            required
          />
        </div>
      </div>

      <div className="p-fluid formgrid grid">
        <div className="field col">
          <label htmlFor="activity_type">Activity Type*</label>
          <Dropdown
            id="activity_type"
            name="activity_type"
            value={eventDetails.activity_type}
            onChange={handleOnChange}
            options={options.activity_type.choices}
            optionLabel="display_name"
            optionValue="value"
            className={
              !eventDetails.activity_type && submitted ? "p-invalid" : ""
            }
            required
            disabled={!editing}
          />
        </div>

        <div className="field col">
          <label htmlFor="status_type">Status Type*</label>
          <Dropdown
            id="status_type"
            name="status_type"
            value={eventDetails.status_type}
            onChange={handleOnChange}
            options={options.status_type.choices}
            optionLabel="display_name"
            optionValue="value"
            className={
              !eventDetails.status_type && submitted ? "p-invalid" : ""
            }
            placeholder="Select a Status Type"
            required
            disabled={!editing}
          />
        </div>
      </div>

      <div className="p-fluid formgrid grid">
        <div className="field col">
          <label htmlFor="priority_type">Priority Type*</label>
          <Dropdown
            id="priority_type"
            name="priority_type"
            value={eventDetails.priority_type}
            onChange={handleOnChange}
            options={options.priority_type.choices}
            optionLabel="display_name"
            optionValue="value"
            className={
              !eventDetails.priority_type && submitted ? "p-invalid" : ""
            }
            placeholder="Select a Priority Type"
            required
            disabled={!editing}
          />
        </div>

        <div className="field col">
          <label htmlFor="visibility_type">Visibility Type*</label>
          <Dropdown
            id="visibility_type"
            name="visibility_type"
            value={eventDetails.visibility_type}
            onChange={handleOnChange}
            options={options.visibility_type.choices}
            optionLabel="display_name"
            optionValue="value"
            className={
              !eventDetails.visibility_type && submitted ? "p-invalid" : ""
            }
            placeholder="Select a Visibility Type"
            required
            disabled={!editing}
          />
        </div>
      </div>

      <div className="p-fluid formgrid grid">
        <div className="field col-12">
          <label htmlFor="organization_type">Organization Type*</label>
          <Dropdown
            id="organization_type"
            name="organization_type"
            value={eventDetails.organization_type}
            onChange={handleOnChange}
            options={options.organization_type.choices}
            optionLabel="display_name"
            optionValue="value"
            className={
              !eventDetails.organization_type && submitted ? "p-invalid" : ""
            }
            placeholder="Select a Organization Type"
            required
            disabled={!editing}
          />
        </div>
      </div>

      <div className="p-fluid formgrid grid">
        <div className="field col">
          <label htmlFor="assigned_to">Assigned To*</label>
          <Dropdown
            id="assigned_to"
            name="assigned_to"
            value={eventDetails.assigned_to}
            onChange={handleOnChange}
            options={options.assigned_to.choices}
            optionLabel="display_name"
            optionValue="value"
            className={
              !eventDetails.assigned_to && submitted ? "p-invalid" : ""
            }
            required
            disabled={!editing}
          />
        </div>

        <div className="field col">
          <label htmlFor="location">Location *</label>
          <InputText
            id="location"
            name="location"
            value={eventDetails.location}
            onChange={handleOnChange}
            type="text"
            required
            disabled={!editing}
          />
        </div>
      </div>
      <div className="p-fluid formgrid grid">
        <div className="field col">
          <label htmlFor="subject">Subject *</label>
          <InputTextarea
            id="subject"
            name="subject"
            value={eventDetails.subject}
            onChange={handleOnChange}
            type="text"
            required
            disabled={!editing}
          />
        </div>
      </div>

      <div className="p-fluid formgrid grid">
        <div className="field col">
          <label htmlFor="start_time">Start Time *</label>
          <InputText
            id="start_time"
            name="start_time"
            value={eventDetails.start_time}
            onChange={handleOnChange}
            type="time"
            required
            disabled={!editing}
          />
        </div>

        <div className="field col">
          <label htmlFor="end_time">End Time *</label>
          <InputText
            id="end_time"
            name="end_time"
            value={eventDetails.end_time}
            onChange={handleOnChange}
            type="time"
            required
            disabled={!editing}
          />
        </div>
      </div>
    </>
  );

  return (
    <div>
      <form onSubmit={updateEvent} onInvalid={() => setSubmitted(true)}>
        {eventEditHeader}
        <Divider />
        {updateEventForm}
      </form>
    </div>
  );
}
