import { React, useContext, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "../../../axiosInstance";
import { ToastContext } from "../../../providers/ToastProvider";

export default function ConfirmCustomerPO() {

  const { customerPoId } = useParams();
  const history = useNavigate();

  const toast = useContext(ToastContext);

  useEffect(() => {
    axios
      .get(`api/customer_po/confirm-po-addition/${customerPoId}`)
      .then((_) => history.push(`/customerpo/${customerPoId}`))
      .catch((_) => toast.showWarning("There was an error"));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return <></>;
}
