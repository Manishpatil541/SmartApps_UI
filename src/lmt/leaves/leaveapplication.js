import * as React from "react";
import PropTypes from "prop-types";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import LeaveAvailability from "./leaveavailability";
import LeaveHistory from "./leavehistory";
import { styled } from "@mui/material/styles";
import Paper from "@mui/material/Paper";
import LeaveProvider from "./LeaveProvider";

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: theme.palette.mode === "dark" ? "#1A2027" : "#fff",
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: "center",
  color: theme.palette.text.secondary,
}));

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
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

function CreateLeaves() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
<<<<<<< HEAD
   
  return (
   
    <Box sx={{ width: "100%", position: "relative", top: "50px" }}>
      <Box sx={{ borderBottom: 1, borderColor: "divider" }} className="app">
         <Tabs
=======
  return (
    <Box sx={{ width: "100%", position: "relative", top: "50px" }}>
      <Box sx={{ borderBottom: 1, borderColor: "divider" }} className="app">
        <Tabs
>>>>>>> 834b441c2624f6282e0dfa3f43538ba410cf4429
          sx={{ marginLeft: "40%" }}
          value={value}
          onChange={handleChange}
          aria-label="basic tabs example"
          textColor="secondary"
          indicatorColor="secondary"
        >
          <Tab
            className="lv"
            sx={{
              borderRadius: "15px", //#eceff1
              // marginRight: "10px",
              // fontWeight: "600px",
            }}
            label="Leave Application"
            {...a11yProps(0)}
          />
          <Tab
            className="lv"
            sx={{ borderRadius: "15px" }}
            label="Leave Availability"
            {...a11yProps(1)}
          />
        </Tabs>
        {/* </Grid>
        </Grid> */}
      </Box>
      <TabPanel value={value} index={0}>
        <div className="full">
          <div>{/* <Fullday /> */}</div>
          <div style={{ position: "relative", left: "180px", bottom: "37px" }}>
            {/* <HalfDay /> */}
          </div>
        </div>

        <div style={{ marginTop: 10 }}>
          <LeaveHistory />
        </div>
      </TabPanel>

      <TabPanel value={value} index={1}>
        <LeaveAvailability />
      </TabPanel>
    </Box>
  );
}

export default () => {
  return (
    <LeaveProvider>
      <CreateLeaves />
    </LeaveProvider>
  );
};
