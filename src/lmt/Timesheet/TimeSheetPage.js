import * as React from "react";
import PropTypes from "prop-types";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Table from "./Table";
import TimeSheetTable from "./TimeSheetTable";
// import LeaveService from "../lmtservices";
import { connect } from "react-redux";
import ColorBox from "./ColorBox";

// const leaveService = new LeaveService();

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

const mapStateToProps = (state) => {
  return {
    user: state.user || { user: { username: "" } },
  };
};
const Timesheet = ({ user }) => {
  const [value, setValue] = React.useState(0);

  var name = "'s data";

  return (
    <>
      <Box sx={{ width: "100%", position: "relative"  }}>
        <Box sx={{ paddingBottom:"8px" }}>
          {/* <Tabs
            value={value}
            aria-label="basic tabs example"
          >
            <Tab
              label={user.username + name}
            />
          </Tabs> */}
       <ColorBox/>
        </Box>
      
          <TimeSheetTable />
        
      </Box>
    </>
  );
};

export default connect(mapStateToProps)(Timesheet);
