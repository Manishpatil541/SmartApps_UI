import { useState, useEffect, useContext } from "react";
import CustomerService from "../service";

import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import { Dropdown } from "primereact/dropdown";
import { InputTextarea } from "primereact/inputtextarea";

import AcceptStageButton from "./AcceptStageButton";
import { useFormData } from "../../../common/field";
import { CustomerRefreshContext } from "../context";

import { ToastContext } from "../../../providers/ToastProvider";

const customerService = new CustomerService();
const stageNumber = 2;
export default function StageP2({ customer }) {
  const toast = useContext(ToastContext);
  const { getCustomer } = useContext(CustomerRefreshContext);

  const [stageId, setStateId] = useState(customer.stagep2);
  const [options, setOptions] = useState({ category: { choices: [] } });
  const [stageDetails, setStageDetails, handleOnChange] = useFormData({
    customer: customer.id,
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setStateId(customer.stagep2);
    customerService
      .getStageOptions(stageNumber)
      .then((data) => setOptions(data))
      .catch((_) => toast.showWarning("Error ocurred"));
    if (stageId) {
      customerService
        .getStageDetail(stageNumber, stageId)
        .then((data) => setStageDetails(data))
        .catch((_) => toast.showWarning("Error ocurred"));
    }
  }, [customer]); // eslint-disable-line react-hooks/exhaustive-deps

  const submitForm = (e) => {
    if (stageId) {
      customerService
        .updateStage(stageNumber, stageId, stageDetails)
        .then((data) => {
          toast.showSuccess("Saved");
          setStageDetails(data);
          getCustomer();
        })
        .catch((_) => toast.showWarning("Error ocurred"));
    } else {
      customerService
        .addStage(stageNumber, stageDetails)
        .then((data) => {
          toast.showSuccess("Saved");
          setStageDetails(data);
          getCustomer();
        })
        .catch((_) => toast.showWarning("Error ocurred"));
    }

    e.preventDefault();
  };

  const stageForm = (
    <div className="p-fluid formgrid grid">
      <div className="field col-12">
        <label htmlFor="requirement">Customer Requirement *</label>
        <InputTextarea
          id="requirement"
          name="requirement"
          value={stageDetails.requirement || ""}
          onChange={handleOnChange}
          type="text"
          required
        />
      </div>

      <h6>Technical Decision Maker</h6>
      <div className="field col-12">
        <label htmlFor="td_name">Name</label>
        <InputText
          id="td_name"
          name="td_name"
          value={stageDetails.td_name || ""}
          onChange={handleOnChange}
          type="text"
        />
      </div>

      <div className="field col-12">
        <label htmlFor="td_phone">Phone</label>
        <InputText
          id="td_phone"
          name="td_phone"
          value={stageDetails.td_phone || ""}
          onChange={handleOnChange}
          type="text"
        />
      </div>

      <div className="field col-12">
        <label htmlFor="td_email">Email</label>
        <InputText
          id="td_email"
          name="td_email"
          value={stageDetails.td_email || ""}
          onChange={handleOnChange}
          type="text"
        />
      </div>

      <h6>Financial Decision Maker</h6>
      <div className="field col-12">
        <label htmlFor="fd_name">Name</label>
        <InputText
          id="fd_name"
          name="fd_name"
          value={stageDetails.fd_name || ""}
          onChange={handleOnChange}
          type="text"
        />
      </div>

      <div className="field col-12 md:col-6">
        <label htmlFor="fd_phone">Phone</label>
        <InputText
          id="fd_phone"
          name="fd_phone"
          value={stageDetails.fd_phone || ""}
          onChange={handleOnChange}
          type="text"
        />
      </div>

      <div className="field col-12 md:col-6">
        <label htmlFor="fd_email">Email</label>
        <InputText
          id="fd_email"
          name="fd_email"
          value={stageDetails.fd_email || ""}
          onChange={handleOnChange}
          type="text"
        />
      </div>

      <div className="field col-12">
        <label htmlFor="project_brief">Project brief *</label>
        <InputTextarea
          id="project_brief"
          name="project_brief"
          value={stageDetails.project_brief || ""}
          onChange={handleOnChange}
          type="text"
          required
        />
      </div>

      <div className="field col-12 md:col-6">
        <label htmlFor="expected_next_stage_date">
          Expected next stage date
        </label>
        <InputText
          type="date"
          id="expected_next_stage_date"
          name="expected_next_stage_date"
          value={stageDetails.expected_next_stage_date || ""}
          // min={new Date().toISOString().split("T")[0]}
          onChange={handleOnChange}
        />
      </div>

      <div className="field col-12 md:col-6">
        <label htmlFor="category">Category *</label>
        <Dropdown
          id="category"
          name="category"
          value={stageDetails.category || ""}
          onChange={handleOnChange}
          options={options.category.choices}
          optionLabel="display_name"
          optionValue="value"
          filter
          showClear
          filterBy="display_name"
          className={!stageDetails.category && submitted ? "p-invalid" : ""}
          placeholder="Select an category"
          required
        />
      </div>
    </div>
  );

  return (
    <>
      <form onSubmit={submitForm} onInvalid={() => setSubmitted(true)}>
        {stageForm}
        <br></br>
        <Button
          label="Save"
          icon="pi pi-check"
          className="mr-2"
          type="submit"
        />
        <AcceptStageButton
          stageNumber={stageNumber}
          stageId={stageId}
          accepted={stageDetails.stage_accepted}
          acceptedDate={stageDetails.stage_accepted_date}
        />
      </form>
    </>
  );
}
