import { useState, useEffect, useContext } from "react";
import CustomerService from "../service";

import { Button } from "primereact/button";
import { Checkbox } from "primereact/checkbox";

import AcceptStageButton from "./AcceptStageButton";
import { useFormData } from "../../../common/field";
import { CustomerRefreshContext } from "../context";

import { ToastContext } from "../../../providers/ToastProvider";

const customerService = new CustomerService();
const stageNumber = 3;
export default function StageP3({ customer }) {
  const toast = useContext(ToastContext);
  const { getCustomer } = useContext(CustomerRefreshContext);

  const [stageId, setStateId] = useState(customer.stagep3);
  const [stageDetails, setStageDetails, handleOnChange] = useFormData({
    customer: customer.id,
  });

  useEffect(() => {
    setStateId(customer.stagep3);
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
          name="is_nda_completed"
          inputId="is_nda_completed"
          value={true}
          onChange={handleOnChange}
          checked={stageDetails.is_nda_completed}
        />
        <label htmlFor="is_nda_completed" className="p-checkbox-label">
          Is NDA Completed
        </label>
      </div>

      <div className="field-checkbox col-12">
        <Checkbox
          name="is_inquiry_rfq_created"
          inputId="is_inquiry_rfq_created"
          value={true}
          onChange={handleOnChange}
          checked={stageDetails.is_inquiry_rfq_created}
        />
        <label htmlFor="is_inquiry_rfq_created" className="p-checkbox-label">
          Is Inquiry RFQ Created
        </label>
      </div>

      <div className="field-checkbox col-12">
        <Checkbox
          name="is_pilots_completed"
          inputId="is_pilots_completed"
          value={true}
          onChange={handleOnChange}
          checked={stageDetails.is_pilots_completed}
        />
        <label htmlFor="is_pilots_completed" className="p-checkbox-label">
          Is Pilots Completed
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
