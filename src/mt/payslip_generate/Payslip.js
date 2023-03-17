import * as React from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Tab from "@mui/material/Tab";
import TabContext from "@mui/lab/TabContext";
import TabList from "@mui/lab/TabList";
import TabPanel from "@mui/lab/TabPanel";
import PayslipGenerate from "./GeneratePayslip";
import PayslipLastyear from "./Payslip_Lastyear";
import PayslipSecondlastyear from "./Payslip_SecondLast";
import { connect } from "react-redux";
import { useNavigate } from "react-router";
import { Grid } from "@mui/material";

function PaySlip({ data, user }) {
  const [value, setValue] = React.useState("1");
  const navigate = useNavigate();

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  let userRole = user.role;

  return (
    <Box
      sx={{
        width: "100%",
        typography: "body1",
        position: "relative",
        top: "20px",
      }}
    >
      {userRole === "CEO" || userRole === "HR Admin" || userRole === "Admin" ? (
        <div>
          <Grid
            container
            direction="row"
            justifyContent="flex-end"
            alignItems="center"
          >
            <Button
              variant="contained"
              sx={{ position: "fixed", top: 90, zIndex: 2000 }}
              onClick={(_) => {
                navigate(`/mt/import`);
              }}
            >
              Payslip Template
            </Button>
          </Grid>
        </div>
      ) : (
        ""
      )}
      <TabContext value={value}>
        <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
          <TabList onChange={handleChange} aria-label="Pay slip" centered>
            <Tab label={new Date().getFullYear()} value="1" />
            <Tab label={new Date().getFullYear() - 1} value="2" />
            <Tab label={new Date().getFullYear() - 2} value="3" />
          </TabList>
        </Box>
        <TabPanel value="1">
          <PayslipGenerate />
        </TabPanel>
        <TabPanel value="2">
          <PayslipLastyear />
        </TabPanel>
        <TabPanel value="3">
          <PayslipSecondlastyear />
        </TabPanel>
      </TabContext>
    </Box>
  );
}

const mapStateToProps = (state) => {
  return {
    user: state.user,
  };
};
export default connect(mapStateToProps)(PaySlip);
