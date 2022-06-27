import { useContext, useState } from "react";
import { SelectButton } from "primereact/selectbutton";
import { InputText } from "primereact/inputtext";
import { InputTextarea } from "primereact/inputtextarea";
import { Button } from "primereact/button";

import { CustomerRefreshContext } from "../context";
import CustomerService from "../service";
import { ToastContext } from "../../../providers/ToastProvider";

const customerService = new CustomerService();
export default function CustomerOutcome() {
  const { getCustomer, customer } = useContext(CustomerRefreshContext);
  const toast = useContext(ToastContext);
  const [selectedOutcome, setSelectedOutcome] = useState(
    customer.outcome || ""
  );
  const [outcomeDate, setOutcomeDate] = useState(customer.outcome_date || "");
  const [remarks, setRemarks] = useState(customer.remarks || "");

  const outcomeOptions = [
    { name: "Drop", value: "Drop" },
    { name: "Loss", value: "Loss" },
    { name: "Won", value: "Won" },
    { name: "Prospect", value: "Prospect" },
  ];

  const handleSubmit = (e) => {
    let data = {
      outcome: selectedOutcome,
      outcome_date: outcomeDate,
      remarks: remarks,
    };
    customerService.updateOutcome(customer.id, data).then((_) => {
      toast.showSuccess("saved");
      getCustomer();
    });
    e.preventDefault();
  };

  return (
    <>
      <p>Current Outcome: {customer.outcome}</p>

      <form onSubmit={handleSubmit}>
        <div className="field">
          <SelectButton
            value={selectedOutcome}
            options={outcomeOptions}
            optionLabel="name"
            onChange={(e) => setSelectedOutcome(e.value)}
          />
        </div>
        <div className="p-fluid formgrid grid">
          <div className="field">
            <InputText
              type="date"
              value={outcomeDate}
              // min={new Date().toISOString().split("T")[0]}
              onChange={(e) => setOutcomeDate(e.target.value)}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="remarks">Remarks</label>
            <InputTextarea
              id="remarks"
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
            />
          </div>

          <Button
            label="Save"
            icon="pi pi-check"
            type="submit"
            className="primary"
          />
        </div>
      </form>
    </>
  );
}
