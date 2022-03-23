import { useState, useEffect, useContext } from "react";
import CustomerService from "../service";

import { Checkbox } from "primereact/checkbox";
import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";

import AcceptStageButton from "./AcceptStageButton";
import { useFormData } from "../../../common/field";
import { CustomerRefreshContext } from "../context";

import { ToastContext } from "../../../providers/ToastProvider";

const customerService = new CustomerService();
const stageNumber = 5;
export default function StageP5({ customer }) {
  const toast = useContext(ToastContext);
  const { getCustomer } = useContext(CustomerRefreshContext);

  const [stageId, setStateId] = useState(customer.stagep5);
  const [stageDetails, setStageDetails, handleOnChange] = useFormData({
    customer: customer.id,
  });

  useEffect(() => {
    setStateId(customer.stagep5);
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
      <div className="field-checkbox col-12 md:col-6">
        <Checkbox
          name="is_commercial_negotiations_completed"
          inputId="is_commercial_negotiations_completed"
          value={true}
          onChange={handleOnChange}
          checked={stageDetails.is_commercial_negotiations_completed}
        />
        <label htmlFor="is_commercial_negotiations_completed">
          Is commercial negotiations completed
        </label>
      </div>

      <div className="field col-12 md:col-6">
        <label htmlFor="commercial_negotiations_acceptance_date">
          Commercial Negotiations acceptance date
        </label>
        <InputText
          type="date"
          // min={new Date().toISOString().split("T")[0]}
          id="commercial_negotiations_acceptance_date"
          name="commercial_negotiations_acceptance_date"
          value={stageDetails.commercial_negotiations_acceptance_date || ""}
          onChange={handleOnChange}
          disabled={!stageDetails.is_commercial_negotiations_completed}
        />
      </div>

      <div className="field-checkbox col-12 md:col-6">
        <Checkbox
          name="is_tech_commercial_proposals_submitted"
          inputId="is_tech_commercial_proposals_submitted"
          value={true}
          onChange={handleOnChange}
          checked={stageDetails.is_tech_commercial_proposals_submitted}
        />
        <label htmlFor="is_tech_commercial_proposals_submitted">
          Technical commercial proposals submitted
        </label>
      </div>

      <div className="field col-12 md:col-6">
        <label htmlFor="tech_commercial_proposals_submitted_date">
          Tech Commercial proposals submitted date
        </label>
        <InputText
          type="date"
          // min={new Date().toISOString().split("T")[0]}
          id="tech_commercial_proposals_submitted_date"
          name="tech_commercial_proposals_submitted_date"
          value={stageDetails.tech_commercial_proposals_submitted_date || ""}
          onChange={handleOnChange}
          disabled={!stageDetails.is_tech_commercial_proposals_submitted}
        />
      </div>

      <div className="field-checkbox col-12 md:col-6">
        <Checkbox
          name="is_drafted_contract_agreement"
          inputId="is_drafted_contract_agreement"
          value={true}
          onChange={handleOnChange}
          checked={stageDetails.is_drafted_contract_agreement}
        />
        <label htmlFor="is_drafted_contract_agreement">
          Draft of Contract/Agreement
        </label>
      </div>

      <div className="field col-12 md:col-6">
        <label htmlFor="contract_agreement_validated_date">
          Draft Contract validated date
        </label>
        <InputText
          type="date"
          // min={new Date().toISOString().split("T")[0]}
          id="contract_agreement_validated_date"
          name="contract_agreement_validated_date"
          value={stageDetails.contract_agreement_validated_date || ""}
          onChange={handleOnChange}
          disabled={!stageDetails.is_drafted_contract_agreement}
        />
      </div>

      <div className="field-checkbox col-12 md:col-6">
        <Checkbox
          name="is_waiting_for_po"
          inputId="is_waiting_for_po"
          value={true}
          onChange={handleOnChange}
          checked={stageDetails.is_waiting_for_po}
        />
        <label htmlFor="is_waiting_for_po">Waiting for PO</label>
      </div>

      <div className="field col-12 md:col-6">
        <label htmlFor="po_expected_date">PO expected date</label>
        <InputText
          type="date"
          // min={new Date().toISOString().split("T")[0]}
          id="po_expected_date"
          name="po_expected_date"
          value={stageDetails.po_expected_date || ""}
          onChange={handleOnChange}
          disabled={!stageDetails.is_waiting_for_po}
        />
      </div>

      <div className="field col-12">
        <label htmlFor="p5_confidence_level">Confidence level *</label>
        <InputText
          id="p5_confidence_level"
          name="confidence_level"
          value={stageDetails.confidence_level || ""}
          onChange={handleOnChange}
          type="number"
          required
        />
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
