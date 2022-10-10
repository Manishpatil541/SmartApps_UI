import * as React from "react";
import PropTypes from "prop-types";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Card from "@mui/material/Card";
import { useState } from "react";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { TextareaAutosize } from "@mui/material";
import Chip from "@mui/material/Chip";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import TableCell from "@mui/material/TableCell";
import Table from "@mui/material/Table";
import TableRow from "@mui/material/TableRow";
import TableBody from "@mui/material/TableBody";
import {
  Container,
  Typography,
  TableContainer,
  TableHead,
  Button,
  FormControl
} from "@mui/material";
import { InputLabel, MenuItem, Select, TextField } from "@mui/material";
import Checkbox from "@mui/material/Checkbox";
import LeaveService from "../lmtservices";
import moment from "moment";
import dayjs from "dayjs";
import { ToastContext } from "../../providers/ToastProvider";
import { useContext } from "react";
import CompoffService from "../compoff/compoffservice";
import Mangercompofftable from "./Mangercompofftable";

const compoffservice = new CompoffService();
export default function Mcompoffleaveapprovals() {
  const [Selectstatus, setStatus] = React.useState("");
  const [filteredData, setfilteredData] = React.useState([]);
  const [manager_comment, setcomment] = React.useState("");
  const [enable, setEnable] = React.useState(false);

  const [value, setValue] = React.useState(0);
  const [Fromdate, setFormdate] = useState(null);
  const [Todate, setTodate] = useState(null);
  const [Compoffdetails, setCompoffDetails] = React.useState([]);
  const [Approved, setApproved] = useState("Approved");
  const [Rejeted, setRejected] = useState("Rejeted");
  const toast = useContext(ToastContext);
  const [options, setOptions] = React.useState({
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

  React.useEffect(() => {
    getOptions();
  }, []);

  React.useEffect(() => {
    compoffservice

      .getManagerLeaveApprovalDetails()
      .then(res => setCompoffDetails(res))
      .catch(err => console.error(err));
  }, []);

  console.log(Compoffdetails);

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
      <Grid className=" " container spacing={2}>
        <Grid item xs={12} sm={12} md={1} lg={2} xl={0}>
          <Typography>Search Employee</Typography>
          <TextField
            sx={{ fullWidth: true }}
            variant="outlined"
            size="small"
            name="Search Employee 1"
            label="First Namessss"
            // value={SelectType}
            // onChange={(e) => setSelectType(e.target.value)}
            required
          />
        </Grid>
        <Grid item xs={12} sm={12} md={1} lg={2} xl={0}>
          <Typography>From Date</Typography>
          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <DesktopDatePicker
              sx={{ fullWidth: true }}
              variant="outlined"
              size="small"
              label="From Date"
              value={Fromdate}
              // onChange={(e) => setTodate(e.target.value)}
              onChange={handleChange1}
              renderInput={params => (
                <TextField
                  size="small"
                  style={{ width: "180px", top: " " }}
                  {...params}
                />
              )}
              required
            />
          </LocalizationProvider>
        </Grid>
        <Grid item xs={12} sm={12} md={1} lg={2} xl={0}>
          <Typography>To Date</Typography>
          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <DesktopDatePicker
              sx={{ fullWidth: true }}
              variant="outlined"
              size="small"
              label="TO Date"
              value={Todate}
              // onChange={(e) => setTodate(e.target.value)}
              onChange={handleChange2}
              renderInput={params => (
                <TextField
                  size="small"
                  style={{ width: "180px", top: " " }}
                  {...params}
                />
              )}
              required
            />
          </LocalizationProvider>
        </Grid>
        <Grid item xs={12} sm={12} md={1} lg={2} xl={0}>
          <FormControl
            sx={{ m: 1, minWidth: 200 }}
            style={{ marginTop: "20px" }}
          >
            <InputLabel id="demo-simple-select-helper-label">
              Swipe Status
            </InputLabel>
            <Select
              labelId="demo-simple-select-helper-label"
              id="demo-simple-select-helper"
              value={Selectstatus}
              label="Project Name"
              size="small"
              onChange={e => setStatus(e.target.value)}
            >
              {/* {options.level1_compoffc_status.choices.map(name => (
                <MenuItem key={name.value} value={name.value}>
                  {name.display_name}
                </MenuItem>
              ))} */}
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} sm={12} md={1} lg={2} xl={0}>
          <Button
            onClick={() => setEnable(!enable)}
            style={{
              position: "relative",
              top: "20px",
              left: "40px",
              backgroundColor: "#20ad96",
              color: "white"
            }}
          >
            Search
          </Button>
        </Grid>
        
      </Grid>
      {enable === true ? (
        <div>
             <Mangercompofftable />
        </div>
      ) : (
        ""
      )}
    </div>
  );
}
