import { Dropdown } from "primereact/dropdown";
import { useContext, useState } from "react";
import { ToastContext } from "../../../providers/ToastProvider";
import { CustomerOptionsContext } from "../context";
import CustomerService from "../service";

const customerService = new CustomerService();
export function ChangeAssignedTo({ customer }) {
  const [assignedTo, setAssignedTo] = useState(customer.assigned_to);
  const customerOptionsContext = useContext(CustomerOptionsContext);
  const toast = useContext(ToastContext);

  if (!customerOptionsContext.options) return;

  const changeAssignedTo = (e) => {
    let newAssignedTo = e.target.value;

    customerService
      .patchCustomer(customer.id, { assigned_to: newAssignedTo })
      .then((d) => {
        toast.showSuccess("Success");
        setAssignedTo(newAssignedTo);
      })
      .catch((d) => {
        toast.showWarning("Failed");
      });
  };

  return (
    <Dropdown
      optionLabel="display_name"
      optionValue="value"
      value={assignedTo}
      onChange={changeAssignedTo}
      options={customerOptionsContext.options.assigned_to.choices}
    />
  );
}
