import { React, useContext, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "../../../axiosInstance";
import { ToastContext } from "../../../providers/ToastProvider";

export default function ConfirmProspectAddition() {
  const { customerId } = useParams();
  const navigate = useNavigate();

  const toast = useContext(ToastContext);

  useEffect(() => {
    axios
      .get(`api/confirm-prospect-addition/${customerId}`)
      .then((_) => navigate(`/crm/customer/${customerId}`))
      .catch((_) => toast.showWarning("There was an error"));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return <></>;
}
