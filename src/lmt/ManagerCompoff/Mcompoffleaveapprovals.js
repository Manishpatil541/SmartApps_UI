import React, { useState, useEffect, useContext } from "react";
import PropTypes from "prop-types";
import moment from "moment";
import dayjs from "dayjs";
import { ToastContext } from "../../providers/ToastProvider";
import CompoffService from "../compoff/compoffservice";
import Mangercompofftable from "./Mangercompofftable";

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
<<<<<<< HEAD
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
=======
      <Mangercompofftable />
>>>>>>> f8be94c1d2d7c4188f5c947d664ea6a5341ec048
    </div>
  );
}
