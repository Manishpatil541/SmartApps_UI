import React, { useState, useEffect, useContext } from "react";
import PropTypes from "prop-types";
import Mcompoffleaveapprovals from "../ManagerCompoff/Mcompoffleaveapprovals";
import CompoffService from "../CompoffService/CompoffService";
import Mangercompofftable from "../ManagerCompoff/Mangercompofftable";
import moment from "moment";
import dayjs from "dayjs";
import { Tabs, Typography,Box,Tab } from "@mui/material";
import styles from "./ManagerCompoff.module.css";
import { ToastContext } from "../../../providers/ToastProvider";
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
  const [enable, setEnable] = useState(false);
  const [manager_comment, setcomment] = useState("");
  const [Selectstatus, setStatus] = useState("");
  const [value, setValue] = useState(0);
  const [Fromdate, setFormdate] = useState(null);
  const [Todate, setTodate] = useState(null);
  const [compoffDetails, setCompoffDetails] = useState([]);
  const [projectDetailsData, setProjectDetailsData] = useState([]);
  const [filteredData, setfilteredData] = useState([]);
  const [query, setQuery] = useState("");
  const [searchField, setSearchField] = useState("");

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
    compoffservice.getmanagercompoff().then(data => {
      setOptions(data.options);
    });
  };
  useEffect(() => {
    getOptions();
  }, []);

  useEffect(() => {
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
    <Box sx={{ width: "100%"}}>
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
        <Mangercompofftable />
      </TabPanel>

      <TabPanel
        value={value}
        index={1}
        style={{ position: "relative", right: "40px" }}
      >
        <Mcompoffleaveapprovals />
        
      </TabPanel>
    </Box>
  );
}
