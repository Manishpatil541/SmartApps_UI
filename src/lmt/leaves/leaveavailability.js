import * as React from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { Card, Typography } from "@mui/material";
import LeaveService from "../lmtservices";
import Chip from "@mui/material/Chip";
import Grid from "@mui/material/Grid";
import Approvalhistory from "../M-Employee leaves/approvalhistory";
import { DataGrid, GridToolbar, GridToolbarContainer } from "@mui/x-data-grid";
import Box from "@mui/material/Box";

const leaveService = new LeaveService();
let requstedLeave,
  availedLeave,
  casualrequstedLeave,
  casualapprovedleave,
  optionalRequestedLeave,
  optionalApprovedLeave;
export default function LeaveAvailability(props) {
  const [Leavedetails, setLeaveDetails] = React.useState([]);
  const [Leavedetails1, setLeaveDetails1] = React.useState([]);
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

  requstedLeave = window.name1;
  availedLeave = window.name;
  console.log("window.name1", requstedLeave);

  casualrequstedLeave = window.CasualRequestedLeaves;
  casualapprovedleave = window.CasualApprovedLeaves;

  optionalRequestedLeave = window.OptionalRequestedLeaves;
  optionalApprovedLeave = window.OptionalApprovedLeaves;


    Leavedetails1.map((Leavedetail1) => {
      if (
        Leavedetail1.leave === "Halfday_Leave" &&
        Leavedetail1.leave_status === "Requested" &&
        Leavedetail1.leave_type === "Earned leave"
      ) {
        requstedLeave = window.name1 - 0.5;
      }

      if (
        Leavedetail1.leave === "Halfday_Leave" &&
        Leavedetail1.leave_status === "Approved" &&
        Leavedetail1.leave_type === "Earned leave"
      ) {
        availedLeave = window.name - 0.5;
      }
    });
  

  
  const data = Leavedetails.map((Leavedetail) => {
    // {Leavedetails.map((Leavedetail) => {
    console.log("Leavedetails", Leavedetails);
    let totalleaves;
    let result;

    if (Leavedetail.leave_type_leave === "Earned leave") {
      totalleaves = 16;
      result = Leavedetail.available_leaves - availedLeave - requstedLeave;
      window.result = result;
      {
        Leavedetails1.map((Leavedetail1) => {
          if (
            Leavedetail1.leave_status === "Rejected" &&
            Leavedetail1.leave_type === "Earned leave" &&
            Leavedetail1.leave === "Halfday_Leave"
          ) {
            result = Leavedetail.available_leaves + window.name1;
          }
        });
      }
    }
    if (Leavedetail.leave_type_leave === "Casual leave") {
      totalleaves = 5;
      result =
        Leavedetail.available_leaves -
        window.CasualApprovedLeaves -
        window.CasualRequestedLeaves;
      availedLeave = window.CasualApprovedLeaves;
      requstedLeave = window.CasualRequestedLeaves;
      {
        Leavedetails1.map((Leavedetail1) => {
          if (
            Leavedetail1.leave === "Halfday_Leave" &&
            Leavedetail1.leave_status === "Requested" &&
            Leavedetail1.leave_type === "Casual leave"
          ) {
            requstedLeave = window.CasualRequestedLeaves - 0.5;
            result =
              Leavedetail.available_leaves -
              window.CasualApprovedLeaves -
              requstedLeave;
          }
          if (
            Leavedetail1.leave === "Halfday_Leave" &&
            Leavedetail1.leave_status === "Approved" &&
            Leavedetail1.leave_type === "Casual leave"
          ) {
            availedLeave = window.CasualApprovedLeaves - 0.5;
            result =
              Leavedetail.available_leaves -
              window.CasualRequestedLeaves -
              availedLeave;
          }

          if (
            Leavedetail1.leave_status === "Rejected" &&
            Leavedetail1.leave_type === "Casual leave" &&
            Leavedetail1.leave === "Halfday_Leave"
          ) {
            result =
              Leavedetail.available_leaves + window.CasualRequestedLeaves;
          }
          if (
            Leavedetail1.leave_status === "Rejected" &&
            Leavedetail1.leave_type === "Casual leave" &&
            Leavedetail1.leave === "Fullday_Leave"
          ) {
            result = Leavedetail.available_leaves + window.CasualApprovedLeaves;
          }
        });
      }
    }
    if (Leavedetail.leave_type_leave === "optional leave") {
      totalleaves = 2;
      result =
        Leavedetail.available_leaves -
        window.OptionalApprovedLeaves -
        window.OptionalRequestedLeaves;
      availedLeave = window.OptionalApprovedLeaves;
      requstedLeave = window.OptionalRequestedLeaves;

      {
        Leavedetails1.map((Leavedetail1) => {
          if (
            Leavedetail1.leave === "Halfday_Leave" &&
            Leavedetail1.leave_status === "Requested" &&
            Leavedetail1.leave_type === "optional leave"
          ) {
            requstedLeave = window.OptionalRequestedLeaves - 0.5;
            result =
              Leavedetail.available_leaves -
              window.OptionalApprovedLeaves -
              requstedLeave;
          }
          if (
            Leavedetail1.leave === "Halfday_Leave" &&
            Leavedetail1.leave_status === "Approved" &&
            Leavedetail1.leave_type === "optional leave"
          ) {
            availedLeave = window.OptionalApprovedLeaves - 0.5;
            result =
              Leavedetail.available_leaves -
              window.OptionalRequestedLeaves -
              availedLeave;
          }
          if (
            Leavedetail1.leave_status === "Rejected" &&
            Leavedetail1.leave_type === "optional leave" &&
            Leavedetail1.leave === "Halfday_Leave"
          ) {
            result =
              Leavedetail.available_leaves + window.OptionalRequestedLeaves;
          }
          if (
            Leavedetail1.leave_status === "Rejected" &&
            Leavedetail1.leave_type === "optional leave" &&
            Leavedetail1.leave === "Fullday_Leave"
          ) {
            result =
              Leavedetail.available_leaves + window.OptionalApprovedLeaves;
          }
        });
      }
    }

    return {
      ...Leavedetail,
      totalleaves,
      availedLeave,
      result,
      requstedLeave,
    };
  });
  // console.log("gggggggggg",data.result)
  // window.result=data.result;

  return (
    <>
      <Box
        sx={{
          height: 400,
          width: "88%",
          position: "relative",
          top: "50px",
          left: "100px",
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
    headerName: "Id",
    width: 120,
    headerAlign: "center",
    align: "center",
  },
  {
    field: "leave_type_leave",
    headerName: "Leave Type",
    width: 200,
    headerAlign: "center",
    align: "center",
  },
  {
    field: "financial_year_year",
    headerName: "Leave Duration",
    width: 280,
    headerAlign: "center",
    align: "center",
  },
  {
    field: "totalleaves",
    headerName: "Total Leaves",
    width: 190,
    headerAlign: "center",
    align: "center",
  },
  {
    field: "carry_forwarded_leaves",
    headerName: "Carry forward leaves",
    width: 190,
    headerAlign: "center",
    align: "center",
  },
  {
    field: "availedLeave",
    headerName: " Availed Leaves",
    width: 190,
    headerAlign: "center",
    align: "center",
  },
  {
    field: "result",
    headerName: "Available Leaves",
    width: 190,
    headerAlign: "center",
    align: "center",
  },

  {
    field: "requstedLeave",
    headerName: "Requested Leaves",
    width: 190,
    headerAlign: "center",
    align: "center",
  },
];
