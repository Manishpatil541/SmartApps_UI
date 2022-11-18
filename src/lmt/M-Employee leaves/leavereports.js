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
export default function Leavereports() {
  const [mleavedetails, setMLeavedetails] = useState([]);
  const [Approved, setApproved] = useState("Approved");
  const [Rejeted, setRejected] = useState("Rejected");
  const toast = useContext(ToastContext);
  const [searchField, setSearchField] = useState("");
  const [manager_comment, setcomment] = useState("");
  const [Leavedetails, setLeaveDetails] = useState([]);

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

  function getList() {
    leaveService
      .getmanagerleaves("api/leave_application/leave-history/")
      .then((res) => setMLeavedetails(res))
      .catch((err) => console.error(err));
  }

  useEffect(() => {
    getList();
  }, []);

  useEffect(() => {
    leaveService
      .getLeaveDetails("api/leave_application/leave-availability/")
      .then((res) => setLeaveDetails(res))
      .catch((err) => console.error(err));
  }, []);

  const result = mleavedetails.filter((data) => data.employee_name.startsWith(searchField) || data.id == searchField)
  console.log("result", result)
  const leaveDetailsData = result.map((d) => {
    let total =
      (new Date(d.to_date) - new Date(d.from_date)) / (3600 * 24 * 1000) + 1;
    return {
      ...d,
      total: total,
      leavess: leavess,

    };
  });

  const columns = [
    {
      field: "from_date",
      width: 280,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{"From Date"}</strong>
      ),
    },
    {
      field: "to_date",
      headerName: "To Date",
      width: 220,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{"To Date"}</strong>
      ),
    },
    {
      field: "employee_name",
      headerName: " Leave Requested By",
      width: 280,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{" Leave Requested By"}</strong>
      ),
    },
    {
      field: "id",
      headerName: "Employee Id",
      width: 210,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{"Employee Id"}</strong>
      ),
    },
    {
      field: "leave_type",
      headerName: " Leave Type",
      width: 190,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{"Leave Type"}</strong>
      ),
    },

    {
      field: "leave_status",
      headerName: " Leave Status",
      width: 190,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{"Leave Status"}</strong>
      ),
    },
    {
      field: "total",
      headerName: "Total Leaves",
      width: 190,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{"Total"}</strong>
      ),
    },
    {
      field: "comment",
      headerName: "user Comment",
      width: 190,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{"User Comment"}</strong>
      ),
    },
    {
      field: "leavess",
      headerName: " Leave Avail",
      width: 220,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{"Leave Avail"}</strong>
      ),

      renderCell: (params) => {

        const leave = params.row.leave_type;

        if (leave === "Earned leave") {
          Leavedetails.filter((leaves) => {
            if (leaves.leave_type_leave === leave) {
              leavess = leaves.available_leaves;
            }
          })
          return leavess;
        }
        if (leave === "Casual leave") {
          Leavedetails.filter((leaves) => {
            if (leaves.leave_type_leave === leave) {
              leavess = leaves.available_leaves;
            }
          })
          return leavess;
        }
        if (leave === "optional leave") {
          Leavedetails.filter((leaves) => {
            if (leaves.leave_type_leave === leave) {
              leavess = leaves.available_leaves;
            }
          })
          return leavess;
        }
      }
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
