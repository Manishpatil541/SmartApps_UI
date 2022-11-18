import React, { useState, useEffect, useContext } from "react";
import { TextField, Box, Button } from "@mui/material";
import LeaveService from "../leaves/leaveservice";
import { ToastContext } from "../../providers/ToastProvider";
import {
  DataGrid,
  GridToolbar,
  GridToolbarContainer,
  GridToolbarQuickFilter,
} from "@mui/x-data-grid";
import { availablecontext } from "../leaves/leaveavailability";
import classes from '../home/Home.module.css';

const leaveService = new LeaveService();
export default function Leavebalance() {
  const [mleavedetails, setMLeavedetails] = useState([]);
  const [Approved, setApproved] = useState("Approved");
  const [Rejeted, setRejected] = useState("Rejected");
  const toast = useContext(ToastContext);
  const [searchField, setSearchField] = useState("");
  const [manager_comment, setcomment] = useState("");
  let leavess;
  const [options, setOptions] = useState({
    leave_status: { choices: [] },
  });

  const getOptions = () => {
    leaveService
      .getLeaveOptions()
      .then((data) => {
        setOptions(data.options);
      })
      .catch((_) => "There was an error fetching data");
  };

  useEffect(() => {
    getOptions();
  }, []);
  useEffect(() => {
    leaveService
      .getLeaveDetails("api/leave_application/leave-availability/")
      .then((res) => setMLeavedetails(res))
      .catch((err) => console.error(err));
  }, []);

  const result = mleavedetails.filter((data) => data.employee_name_user.startsWith(searchField) || data.employee_name == searchField)
   
  const leaveDetailsData = result.map((d) => {
    let total =
      (new Date(d.to_date) - new Date(d.from_date)) / (3600 * 24 * 1000) + 1;

      const from_date = d.financial_year_year;

      console.log(from_date.slice(0,10))

    return {
      ...d,
      total: total,
      leavess: leavess,

    };
  });

  const columns = [
    {
      field: "financial_year_year",
      width: 280,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{"From Date"}</strong>
      ),
    },
    {
      field: "financial_year_year",
      width: 220,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{"To Date"}</strong>
      ),
    },
    {
      field: "employee_name_user",
      width: 280,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{" Employee Name"}</strong>
      ),
    },
    {
      field: "employee_name",
      width: 300,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{"Employee Id"}</strong>
      ),
    },
    {
      field: "leave_type_leave",
      width: 290,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{"Leave Type"}</strong>
      ),
    },

    {
      field: "available_leaves",
      width: 240,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{"Leaves Available"}</strong>
      ),
    },
  ];

  return (
    <div>
      <TextField sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}
        value={searchField}
        onChange={(e) => setSearchField(e.target.value)}
        placeholder="Enter employee Id/Name" />
      <Box
        sx={{
          height: 500,
          width: "100%",
          position: "relative",
          top: "90px",
          "& .super-app-theme--header": {
            backgroundColor: "#20ad96",
          },
        }}
      >
        {searchField && <DataGrid
          rows={leaveDetailsData}
          columns={columns}
          pageSize={10}
          rowsPerPageOptions={[5]}
          components={{ Toolbar: GridToolbar }}
        // checkboxSelection
        />}
      </Box>
    </div>
  );
}
