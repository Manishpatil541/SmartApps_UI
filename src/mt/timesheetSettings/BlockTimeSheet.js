import "bootstrap/dist/css/bootstrap.min.css";
import React, { useState, useContext } from "react";
import Select from "@mui/material/Select";
import Box from "@mui/material/Box";
import InputLabel from "@mui/material/InputLabel";
import FormControl from "@mui/material/FormControl";
import TextField from "@mui/material/TextField";
import ServicePage from "./TS-SettingServicePage";
 
import Paper from "@mui/material/Paper";
import Button from "@mui/material/Button";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import { ToastContext } from "../../providers/ToastProvider";

const timesheetService = new ServicePage();

function BlockApp() {
  const [blockTimeSheetData, setBlockTimeSheetData] = React.useState([]);
  const toast = useContext(ToastContext);

  const getTimesheetData = () => {
    timesheetService
      .getBlockTimesheet()
      .then((data) => setBlockTimeSheetData(data));
  };
  console.log(blockTimeSheetData[0]?.block_enblock);

  React.useEffect(() => {
    getTimesheetData();
  }, []);

  const handleSubmit = () => {
    let data = {
      block_enblock: true,
    };
    timesheetService
      .postBlockTimesheet(data)
      .then((res) => {
        toast.showSuccess(" Blocked Succssfully !!!!");
      })
      .catch((err) => {
        console.error(err);
      });
  };

  const handleSubmitUnBlock = () => {
    let data = {
      block_enblock: false,
    };
    timesheetService
      .postBlockTimesheet(data)
      .then((res) => {
        toast.showSuccess(" UnBlocked Succssfully !!!!");
      })
      .catch((err) => {
        console.error(err);
      });
  };

  return (
    <div>
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center ",
        }}
      >
        <InputLabel sx={{ fontWeight: "bold" }} id="demo-simple-select-label">
          Block/ Unblock TimeSheet For All Employees:
        </InputLabel>

        <Button
          sx={{ marginLeft: "1%" }}
          variant="contained"
          color="error"
          onClick={() => handleSubmit()}
        >
          Block
        </Button>
        <Button
          sx={{ marginLeft: "3%" }}
          variant="contained"
          color="success"
          onClick={() => handleSubmitUnBlock(true)}
        >
          Unblock
        </Button>

       
      </div>
    </div>
  );
}

export default BlockApp;
