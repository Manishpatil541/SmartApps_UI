import { useContext } from "react";
import { Button } from "primereact/button";
import { Message } from "primereact/message";

import CustomerService from "../service";
import { CustomerRefreshContext } from "../context";

import { ToastContext } from "../../../providers/ToastProvider";

const customerService = new CustomerService();
export default function AcceptStageButton({
  stageNumber,
  stageId,
  accepted,
  acceptedDate,
  acceptable = false,
}) {
  const { getCustomer } = useContext(CustomerRefreshContext);
  const toast = useContext(ToastContext);

  const acceptStage = () => {
    customerService
      .acceptStage(stageNumber, stageId)
      .then((_) => {
        getCustomer();
        toast.showSuccess("Stage Accepted");
      })
      .catch((_) => toast.showWarning("Error"));
  };
  if (!stageId && !acceptable) {
    return null;
  }

  return (
    <>
      {accepted ? (
        <Message
          severity="info"
          text={`This stage have been accepted on ${new Date(
            Date.parse(acceptedDate)
          ).toDateString()}`}
        />
      ) : (
        <Button
          label="Accept Stage"
          type="button"
          className="p-button-success"
          onClick={acceptStage}
        />
      )}
    </>
  );
}
