import React, { useState, useEffect, useContext } from "react";
import PropTypes from "prop-types";
import moment from "moment";
import dayjs from "dayjs";
import { ToastContext } from "../../../providers/ToastProvider";
import CompoffService from "../CompoffService/CompoffService";
import Mangercompofftable from "./Mangercompofftable";
import ManagerLeaveApproval from "./LeaveApprovaltable";

const compoffservice = new CompoffService();
export default function Mcompoffleaveapprovals() {
  const [Selectstatus, setStatus] = useState("");
  const [filteredData, setfilteredData] = useState([]);
  const [manager_comment, setcomment] = useState("");
  const [enable, setEnable] = useState(false);

  const [value, setValue] = useState(0);
  const [Fromdate, setFormdate] = useState(null);
  const [Todate, setTodate] = useState(null);
  const [Compoffdetails, setCompoffDetails] = useState([]);
  const [Approved, setApproved] = useState("Approved");
  const [Rejeted, setRejected] = useState("Rejeted");
  const toast = useContext(ToastContext);
  const [options, setOptions] = useState({
    level1_compoffc_status: { choices: [] }
  });
  let newDate = moment(Fromdate).format("YYYY-MM-DD");
  let newDate1 = moment(Todate).format("YYYY-MM-DD");

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const handleChange1 = newValue => {
    setFormdate(newValue);
  };

  const handleChange2 = newValue => {
    setTodate(newValue);
  };
  const getOptions = () => {
    compoffservice
      .getmanagercompoff()
      .then(data => {
        setOptions(data.options);
      })
      .catch(_ => "There was an error fetching data");
  };

  useEffect(() => {
    getOptions();
  }, []);

  useEffect(() => {
    compoffservice

      .getManagerLeaveApprovalDetails()
      .then(res => setCompoffDetails(res))
      .catch(err => console.error(err));
  }, []);

  const postManagercompoffcomment = id => {
    const data = {
      // manager_comment: manager_comment,
      level1_compoffc_status: Approved
    };

    console.log(data);
    compoffservice.patchManagerLeaveApproval(id, data).then(_ => {
      setcomment("");
    });
    toast.showSuccess("Approved Succssfull");
  };

  const postManagercompoffcomment1 = id => {
    const data = {
      // manager_comment: manager_comment,
      level1_compoffc_status: Rejeted
    };

    console.log(data);
    compoffservice.patchManagerLeaveApproval(id, data).then(_ => {
      setcomment("");
    });
    toast.showError("Rejected Succssfull");
  };

  return (
    <div>
      <ManagerLeaveApproval />
    </div>
  );
}
