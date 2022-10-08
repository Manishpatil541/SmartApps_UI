import * as React from "react";
import PropTypes from "prop-types";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import { useState } from "react";
import MenuItem from "@mui/material/MenuItem";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { Select, TextareaAutosize, TextField } from "@mui/material";
import Mcompoffleaveapprovals from "./Mcompoffleaveapprovals";
import CompoffService from "../compoff/compoffservice";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import {
  Container,
  Typography,
  Button,
  FormControl,
  InputLabel,
  Grid,
  Chip,
  Card,
  Box
} from "@mui/material";
import moment from "moment";
import dayjs from "dayjs";

import { ToastContext } from "../../providers/ToastProvider";
import { useContext } from "react";
import Mangercompofftable from "./Mangercompofftable";
function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          <Typography>{children}</Typography>
        </Box>
      )}
    </div>
  );
}

TabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired
};

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`
  };
}

const compoffservice = new CompoffService();
export default function Manangercompoff() {
  const [enable, setEnable] = React.useState(false);
  const [manager_comment, setcomment] = React.useState("");
  const [Selectstatus, setStatus] = React.useState("");
  const [value, setValue] = React.useState(0);
  const [Fromdate, setFormdate] = useState(null);
  const [Todate, setTodate] = useState(null);
  const [Compoffdetails, setCompoffDetails] = React.useState([]);
  const [projectDetailsData, setProjectDetailsData] = React.useState([]);
  const [filteredData, setfilteredData] = React.useState([]);
  const [query, setQuery] = React.useState("");
  const [searchField, setSearchField] = useState("");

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
    compoffservice.getmanagercompoff().then(data => {
      setOptions(data.options);
    });
  };
  React.useEffect(() => {
    getOptions();
  }, []);

  React.useEffect(() => {
    compoffservice
      .getCompoffDetails()
      .then(res => setCompoffDetails(res))
      .catch(err => console.error(err));
  }, []);

  const handleChanges = () => {
    setfilteredData(projectDetailsData);
  };
  const search = e => {
    setSearchField(e.target.value);
  };

  return (
    <Box sx={{ width: "100%", position: "relative", top: "40px" }}>
      <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
        <Tabs
          sx={{ marginLeft: "35%" }}
          className="Ecompofftab"
          value={value}
          onChange={handleChange}
          aria-label="basic tabs example"
        >
          <Tab
            sx={{ marginRight: "10px", borderRadius: "15px" }}
            label="Compoff Approvals"
            {...a11yProps(0)}
          />
          <Tab
            sx={{ marginRight: "10px", borderRadius: "15px" }}
            label="Compoff Leave Approvals"
            {...a11yProps(1)}
          />
        </Tabs>
      </Box>

      <TabPanel
        value={value}
        index={0}
        style={{ position: "relative", right: "40px" }}
      >
        <Grid className=" " container spacing={2}>
          <Grid item xs={12} sm={12} md={1} lg={2} xl={0}>
            <Typography>Search Employee</Typography>
            <TextField
              sx={{ fullWidth: true }}
              variant="outlined"
              size="small"
              name="Search Employee"
              label="First Name"
              onChange={search}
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
      </TabPanel>

      <TabPanel
        value={value}
        index={1}
        style={{ position: "relative", top: " ", right: "40px" }}
      >
        <Mcompoffleaveapprovals />
      </TabPanel>
    </Box>
  );
}
