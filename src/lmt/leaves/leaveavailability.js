import * as React from "react";
import LeaveService from "./leaveservice";
import { DataGrid, GridToolbar, GridToolbarContainer } from "@mui/x-data-grid";
import Box from "@mui/material/Box";
import { LeaveContext } from "./LeaveProvider";
import classes from '../home/Home.module.css'

const leaveService = new LeaveService();
let requstedLeave,
  availedLeave,
  casualrequstedLeave,
  casualapprovedleave,
  optionalRequestedLeave,
  optionalApprovedLeave;

export default function LeaveAvailability() {
  const [Leavedetails, setLeaveDetails] = React.useState([]);
  const [Leavedetails1, setLeaveDetails1] = React.useState([]);

  const { approvedLeaves, requestedLeaves, CasualRequestedLeaves,
    CasualApprovedLeaves, optionalRequestedLeaves, optionalApprovedLeaves } = React.useContext(LeaveContext);

  React.useEffect(() => {
    leaveService
      .getLeaveDetails("api/leave_application/leave-availability/")
      .then((res) => setLeaveDetails(res))
      .catch((err) => console.error(err));
  }, []);

  React.useEffect(() => {
    leaveService
      .getLeaveDetails("api/leave_application/leave-history/")
      .then((res) => setLeaveDetails1(res))
      .catch((err) => console.error(err));
  }, []);


  const data = Leavedetails.map((Leavedetail) => {
    return {
      ...Leavedetail,
    };
  });

  return (
    <>

      <Box
        sx={{
          height: 400,
          width: "100%",
          position: "relative",
          top: "50px",
          "& .super-app-theme--header": {
            backgroundColor: "#20ad96",
          },
        }}
      >
        <DataGrid
          rows={data}
          columns={columns}
          pageSize={10}
          rowsPerPageOptions={[5]}
          components={{ Toolbar: GridToolbar }}
        />
      </Box>
    </>
  );
}

const columns = [
  {
    field: "id",
    width: 120,
    headerAlign: "center",
    align: "center",
    headerClassName: "super-app-theme--header",
    renderHeader: (params) => (
      <strong className={classes.tablehead}>
        {'ID '}
      </strong>
    ),
  },
  {
    field: "leave_type_leave",
    // headerName: "Leave Type",
    width: 240,
    headerAlign: "center",
    align: "center",
    headerClassName: "super-app-theme--header",
    renderHeader: (params) => (
      <strong className={classes.tablehead}>
        {'Leave Type '}
      </strong>
    ),
  },
  {
    field: "financial_year_year",
    // headerName: "Leave Duration",
    width: 280,
    headerAlign: "center",
    align: "center",
    headerClassName: "super-app-theme--header",
    renderHeader: (params) => (
      <strong className={classes.tablehead}>
        {'Leave Duration'}
      </strong>
    ),
  },
  {
    field: "totalleaves",
    width: 240,
    headerAlign: "center",
    align: "center",
    headerClassName: "super-app-theme--header",
    renderHeader: (params) => (
      <strong className={classes.tablehead}>
        {'Total Leaves'}
      </strong>
    ),
  },
  {
    field: "carry_forwarded_leaves",
    width: 240,
    headerAlign: "center",
    align: "center",
    headerClassName: "super-app-theme--header",
    renderHeader: (params) => (
      <strong className={classes.tablehead}>
        {'Carry forwarded leaves'}
      </strong>
    ),
  },
  {
    field: "availed_leaves",
    width: 190,
    headerAlign: "center",
    align: "center",
    headerClassName: "super-app-theme--header",
    renderHeader: (params) => (
      <strong className={classes.tablehead}>
        {'Availed Leaves'}
      </strong>
    ),
  },
  {
    field: "available_leaves",
    width: 240,
    headerAlign: "center",
    align: "center",
    headerClassName: "super-app-theme--header",
    renderHeader: (params) => (
      <strong className={classes.tablehead}>
        {'Available Leaves'}
      </strong>
    ),
  },

  {
    field: "requested_leaves",
    width: 240,
    headerAlign: "center",
    align: "center",
    headerClassName: "super-app-theme--header",
    renderHeader: (params) => (
      <strong className={classes.tablehead}>
        {'Requested Leaves'}
      </strong>
    ),
  },
];
