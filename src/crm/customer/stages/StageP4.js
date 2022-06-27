import { useState, useEffect, useContext } from "react";
import CustomerService from "../service";

import { Button } from "primereact/button";
import { Checkbox } from "primereact/checkbox";
import { InputText } from "primereact/inputtext";

import AcceptStageButton from "./AcceptStageButton";
import { useFormData } from "../../../common/field";
import { CustomerRefreshContext } from "../context";

import { ToastContext } from "../../../providers/ToastProvider";

const customerService = new CustomerService();
const stageNumber = 4;
export default function StageP4({ customer }) {
  const toast = useContext(ToastContext);
  const { getCustomer } = useContext(CustomerRefreshContext);

  const [stageId, setStateId] = useState(customer.stagep4);
  const [stageDetails, setStageDetails, handleOnChange] = useFormData({
    customer: customer.id,
  });

  useEffect(() => {
    setStateId(customer.stagep4);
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
      <div className="field-checkbox col-12">
        <Checkbox
          name="is_technical_proposal_accepted"
          inputId="is_technical_proposal_accepted"
          value={true}
          onChange={handleOnChange}
          checked={stageDetails.is_technical_proposal_accepted}
        />
        <label htmlFor="is_technical_proposal_accepted">
          Is tech proposal accepted
        </label>
      </div>

      <div className="field col-12">
        <label htmlFor="type_of_service">Type of service</label>
        <InputText
          id="type_of_service"
          name="type_of_service"
          value={stageDetails.type_of_service || ""}
          onChange={handleOnChange}
          type="text"
        />
      </div>

      <div className="field col-12">
        <label htmlFor="confidence_level">Confidence level *</label>
        <InputText
          id="confidence_level"
          name="confidence_level"
          value={stageDetails.confidence_level || ""}
          onChange={handleOnChange}
          type="number"
          required
        />
      </div>

      <div className="field col-12">
        <label htmlFor="approx_profit_margin">Approx profit margin *</label>
        <InputText
          id="approx_profit_margin"
          name="approx_profit_margin"
          value={stageDetails.approx_profit_margin || ""}
          onChange={handleOnChange}
          type="number"
          required
        />
      </div>

      <div className="field-checkbox col-12">
        <Checkbox
          name="identified_onsite_offshore"
          inputId="identified_onsite_offshore"
          value={true}
          onChange={handleOnChange}
          checked={stageDetails.identified_onsite_offshore}
        />
        <label
          htmlFor="identified_onsite_offshore"
          className="p-checkbox-label"
        >
          Identified onsite/offshore
        </label>
      </div>
    </div>
  );

  return (
    <>
      <form onSubmit={submitForm}>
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
