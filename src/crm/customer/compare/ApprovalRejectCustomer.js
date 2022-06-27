import { Button } from "primereact/button";
import { useNavigate } from "react-router";

export function ApproveRejectCustomerButton({ customer }) {
  const navigate = useNavigate();

  return (
    <>
      {customer && !customer.confirmed_addition ? (
        <>
          {" "}
          <Button
            type="button"
            className="p-button-primary mr-2 mb-2 p-button-sm"
            onClick={(_) => {
              navigate(`/crm/customer/compare-prospect/${customer.id}`);
            }}
          >
            Compare
          </Button>
          <Button
            type="button"
            onClick={(_) =>
              navigate(`/crm/customer/confirm-prospect-addition/${customer.id}`)
            }
            disabled={customer.confirmed_addition}
            className="p-button-success mr-2 mb-2 p-button-sm"
          >
            Approve
          </Button>{" "}
        </>
      ) : null}
      <Button
        type="button"
        onClick={(_) =>
          navigate(`/crm/customer/reject-prospect-addition/${customer.id}`)
        }
        disabled={customer.outcome === "Rejected"}
        className="p-button-danger mr-2 mb-2 p-button-sm"
      >
        Reject
      </Button>{" "}
    </>
  );
}
