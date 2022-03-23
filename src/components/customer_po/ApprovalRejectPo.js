import { Button } from "primereact/button";
import { useNavigate } from "react-router-dom";

export function ApproveRejectPoButton({ customerPo }) {
    const history = useNavigate();
    // console.log(customerPo.id)
    //    console.log()
    return (
        <>
            <Button
                type="button"
                onClick={(_) =>
                    history.push(`/customerpo/confirm-po-addition/${customerPo.id}`)
                }
                className="p-button-success mr-2 mb-2 p-button-sm"
            >
                Approve
            </Button>

            <Button
                type="button"
                onClick={(_) =>
                    history.push(`/customerpo/reject-po-addition/${customerPo.id}`)
                }
                className="p-button-danger mr-2 mb-2 p-button-sm"
            >
                Reject
            </Button>
        </>
    );
}
