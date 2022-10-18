import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import MforgotSwipehistory from "./Swipehistory";
import moment from "moment";
import dayjs from "dayjs";
import { ToastContext } from "../../providers/ToastProvider";
import ForgotSwipeSevice from "../Forgotswipe/ForgotSwipeSevice";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import { TextField, Box, Chip, makeStyles, Select } from "@mui/material";
import { MenuItem, InputLabel, FormControl, Button } from "@mui/material";
import { Typography, Tooltip, IconButton, Link } from "@mui/material";
import { display, Stack } from "@mui/system";

const ForgotSwipeSevices = new ForgotSwipeSevice();
function MForgotSwipe() {
  const [filteredData, setfilteredData] = useState([]);
  const [Fromdate, setFromdate] = useState(null);
  const [Todate, setTodate] = useState(null);
  const [enable, setEnable] = useState(false);
  const [mforgotswipe, setMforgotswipe] = useState([]);
  const [SelectType, setSelectType] = useState("");
  const [SelectEmp, setSelectEmp] = useState("");
  const [Selectstatus, setStatus] = useState("");
  const [manager_comment, setcomment] = useState("");
  const [name, setName] = useState(null);
  const [Approved, setApproved] = useState("Approved");
  const [Rejeted, setRejected] = useState("Rejected");
  const toast = useContext(ToastContext);
  const [options, setOptions] = useState({
    swipe_type: { choices: [] },
    status: { choices: [] },
    employee_name: { choices: [] }
  });

  let newDate = moment(Fromdate).format("YYYY-MM-DD");
  let newDate1 = moment(Todate).format("YYYY-MM-DD");
  console.log("");
  const handleChange1 = newValue => {
    setFromdate(newValue);
  };
  const handleChange2 = newValue => {
    setTodate(newValue);
  };

  const getOptions = () => {
    ForgotSwipeSevices.getMforgotswipe()
      .then(data => {
        setOptions(data.options);
      })
      .catch(_ => "There was an error fetching data");
  };

  useEffect(() => {
    getOptions();
  }, []);

  function getList() {
    ForgotSwipeSevices.getfotgotswipe()
      .then(res => setMforgotswipe(res))
      .catch(err => console.error(err));
  }

  useEffect(() => {
    getList();
  }, []);

  const postManagercomment = id => {
    const data = {
      manager_comment: manager_comment,
      status: Approved
    };

    console.log(data);
    ForgotSwipeSevices.patchManagercomment(id, data).then(_ => {
      setcomment("");
    });
    toast.showSuccess("Approved Succssfull");
  };
  const postManagercomment1 = id => {
    const data = {
      manager_comment: manager_comment,
      status: Rejeted
    };

    console.log(data);
    ForgotSwipeSevices.patchManagercomment(id, data).then(_ => {
      setcomment("");
    });
    toast.showError("Rejected Succssfull");
  };

  return (
    <div>
      <Chip
        
        label=" Employee Swipe Data"
        variant="outlined"
        style={{
          position: "relative",
          width: "240px",
          bottom: "40px",
          left:"500px",
          fontSize: "20px",
          fontWeight: "600",
          fontFamily: "sans-serif",
          display:"flex",
          justifyContent:"center",
          alignItems:"center"
           
        }}
      />

      <div>
        <MforgotSwipehistory  />
      </div>
    </div>
  );
}

export default MForgotSwipe;
