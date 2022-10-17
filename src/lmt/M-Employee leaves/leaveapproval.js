import * as React from "react";
import PropTypes from "prop-types";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Leavereports from "./leavereports";
import Leavebalance from "./leavebalance";
import Button from "@mui/material/Button";
import { styled } from "@mui/material/styles";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import Chip from "@mui/material/Chip";
import {
  Container,
  TableContainer,
  TableHead,
  FormControl
} from "@mui/material";
import { InputLabel } from "@mui/material";
import Stack from "@mui/material/Stack";
import Approvalleave from "./approvalleave";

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

export default function Leaveapproval() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Box
      sx={{
        width: "100%",
        // marginLeft:"220px",
<<<<<<< HEAD
        top: "50px",
        position: "relative"
=======
        top:"50px",
        position: "relative",
    
>>>>>>> 834b441c2624f6282e0dfa3f43538ba410cf4429
      }}
    >
      <Box
        sx={{
          borderBottom: 1,
          borderColor: "divider",
          display: "flex",
          justifyContent: "center",
          alignItems: "center"
        }}
        className="tab"
      >
        <Tabs
          sx={{
            flexWrap: " "
          }}
          value={value}
          onChange={handleChange}
          aria-label="basic tabs example"
        >
          <Tab
            label="Employee Leaves Approvals"
            {...a11yProps(0)}
            className="jv"
          />
          <Tab
            label="Employee Leave Reports"
            {...a11yProps(1)}
            className="jv"
          />
          <Tab
            label="Employee Leaves Balance"
            {...a11yProps(2)}
            className="jv"
          />
        </Tabs>
      </Box>
      <TabPanel value={value} index={0}>
        <Approvalleave />
      </TabPanel>
      <TabPanel value={value} index={1}>
        <Leavereports />
      </TabPanel>
      <TabPanel value={value} index={2}>
        <Leavebalance />
      </TabPanel>
    </Box>
  );
}
