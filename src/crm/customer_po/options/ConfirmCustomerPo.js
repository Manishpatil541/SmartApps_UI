import { React, useContext, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "../../../axiosInstance";
import { ToastContext } from "../../../providers/ToastProvider";
import { ProgressSpinner } from 'primereact/progressspinner';

export default function ConfirmCustomerPO() {

  const { customerPoId } = useParams();
  const navigate = useNavigate();

  const toast = useContext(ToastContext);

  useEffect(() => {
    axios
      .get(`api/customer_po/confirm-po-addition/${customerPoId}`)
      .then((_) => navigate("/crm/customerpo?activeTab=1"))
      .catch((_) => toast.showWarning("There was an error"));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return <>
      <ProgressSpinner  style={{width: '200px', height: '200px', aligncontent: "center" }} />
  </>;
}
