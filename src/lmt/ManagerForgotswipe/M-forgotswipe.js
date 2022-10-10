import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Link from "@mui/material/Link";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import {
  TextField,
  Box,
  Chip,
  makeStyles,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  Button,
  Typography,
  Tooltip,
  IconButton
} from "@mui/material";
import { display, Stack } from "@mui/system";
import MforgotSwipehistory from "./Swipehistory";
import axios from "../../axiosInstance";
import Paper from "@mui/material/Paper";
import moment from "moment";
import dayjs from "dayjs";

import { ToastContext } from "../../providers/ToastProvider";
import { useContext } from "react";
import ForgotSwipeSevice from "../Forgotswipe/ForgotSwipeSevice";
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
    ForgotSwipeSevices
      .getMforgotswipe()
      .then(data => {
        setOptions(data.options);
      })
      .catch(_ => "There was an error fetching data");
  };

  useEffect(() => {
    getOptions();
  }, []);

  function getList() {
    ForgotSwipeSevices
      .getfotgotswipe()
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
        className="reschip"
        label=" FORGOT SWIPE"
        variant="outlined"
        style={{
          position: "relative",
          width: "240px",
          top: "56px",
          fontSize: "20px",
          fontWeight: "600",
          fontFamily: "sans-serif"
        }}
      />

      <Box
        className="mforgot"
        style={{ width: "100%", position: "relative", top: "60px" }}
        component="form"
        sx={{
          "& > :not(style)": { m: 1, width: "25ch" }
        }}
        noValidate
        autoComplete="off"
      >
        <FormControl sx={{ m: 1, minWidth: 180 }}>
          <InputLabel size="small">Select Type</InputLabel>
          <Select
            sx={{ fullWidth: true }}
            variant="outlined"
            size="small"
            name="Select Type"
            label="Select Type"
            value={SelectType}
            onChange={e => setSelectType(e.target.value)}
            required
          >
            {options.swipe_type.choices.map(name => (
              <MenuItem key={name.value} value={name.value}>
                {name.display_name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl sx={{ m: 1, minWidth: 180 }}>
          <InputLabel size="small">Select Employee</InputLabel>

          <Select
            labelId="demo-simple-select-helper-label"
            id="demo-simple-select-helper"
            value={SelectEmp}
            label="Project Name"
            size="small"
            onChange={e => setSelectEmp(e.target.value)}
          ></Select>
        </FormControl>

        <LocalizationProvider dateAdapter={AdapterDateFns}>
          <DesktopDatePicker
            variant="outlined"
            size="small"
            label="From Date"
            value={Fromdate}
            onChange={handleChange1}
            renderInput={params => <TextField size="small" {...params} />}
            required
          />
        </LocalizationProvider>

        <LocalizationProvider dateAdapter={AdapterDateFns}>
          <DesktopDatePicker
            variant="outlined"
            size="small"
            label="To Date"
            value={Todate}
            onChange={handleChange2}
            renderInput={params => <TextField size="small" {...params} />}
            required
          />
        </LocalizationProvider>

        <FormControl sx={{ minWidth: 180 }}>
          <InputLabel size="small">Swipe Status</InputLabel>

          <Select
            labelId="demo-simple-select-helper-label"
            id="demo-simple-select-helper"
            value={Selectstatus}
            label="Project Name"
            size="small"
            onChange={e => setStatus(e.target.value)}
          >
            {options.status.choices.map(name => (
              <MenuItem key={name.value} value={name.value}>
                {name.display_name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <Button
          onClick={() => setEnable(!enable)}
          style={{ color: "white", backgroundColor: "#20ad96" }}
        >
          Submit
        </Button>
      </Box>
      {enable === true ? (
        <div>
          <MforgotSwipehistory />
        </div>
      ) : (
        ""
      )}
    </div>
  );
}

export default MForgotSwipe;
