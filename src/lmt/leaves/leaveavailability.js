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
import { LeaveContext } from "./LeaveProvider";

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

  // optionalRequestedLeaves:0,
  // optionalRequestedLeaves:0,
  const { approvedLeaves,requestedLeaves,CasualRequestedLeaves,
    CasualApprovedLeaves,optionalRequestedLeaves,optionalApprovedLeaves} = React.useContext(LeaveContext);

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

  requstedLeave = requestedLeaves;
  availedLeave = approvedLeaves;
  console.log("window.name1", requstedLeave);

  casualrequstedLeave = CasualRequestedLeaves;
  casualapprovedleave = CasualApprovedLeaves;

  optionalRequestedLeave = optionalRequestedLeaves;
  optionalApprovedLeave = optionalApprovedLeaves;

 

  const data = Leavedetails.map((Leavedetail) => {
    // {Leavedetails.map((Leavedetail) => {
 
    let totalleaves;
    let available;
 
    if (Leavedetail.leave_type_leave === "Earned leave") {
      totalleaves = 16;
      available = Leavedetail.available_leaves - approvedLeaves - requestedLeaves;
      requstedLeave = requestedLeaves;
      availedLeave = approvedLeaves;
      
      Leavedetails1.map((Leavedetail1) => {
        if (
          Leavedetail1.leave === "Halfday_Leave" &&
          Leavedetail1.leave_status === "Requested" &&
          Leavedetail1.leave_type === "Earned leave"
        ) {
          requstedLeave = requestedLeaves - 0.5;
        }
    
        if (
          Leavedetail1.leave === "Halfday_Leave" &&
          Leavedetail1.leave_status === "Approved" &&
          Leavedetail1.leave_type === "Earned leave"
        ) {
          availedLeave = approvedLeaves - 0.5;
        }
        if (Leavedetail1.leave_status === "Rejected" &&Leavedetail1.leave_type === "Earned leave" &&
                Leavedetail1.leave === "Halfday_Leave") {
                available = Leavedetail.available_leaves + requstedLeave;
              }
              if (Leavedetail1.leave_status === "Rejected" &&Leavedetail1.leave_type === "Earned leave" &&
                Leavedetail1.leave === "Fullday_Leave") {
                available = Leavedetail.available_leaves + availedLeave;
              }
      });
      // console.log("requstedLeave",requstedLeave)
      // {
      //   Leavedetails1.map((Leavedetail1) => {
      //     if (
      //       Leavedetail1.leave_status === "Rejected" &&Leavedetail1.leave_type === "Earned leave" &&
      //       Leavedetail1.leave === "Halfday_Leave"
      //     ) {
      //       available = Leavedetail.available_leaves + requstedLeave;
      //     }
      //   });
      // }
    }
    if (Leavedetail.leave_type_leave === "Casual leave") {
      totalleaves = 5;
      available =Leavedetail.available_leaves -CasualApprovedLeaves -CasualRequestedLeaves;
      availedLeave = CasualApprovedLeaves;
      requstedLeave = CasualRequestedLeaves;
      {
        Leavedetails1.map((Leavedetail1) => {
          if (
            Leavedetail1.leave === "Halfday_Leave" &&
            Leavedetail1.leave_status === "Requested" &&
            Leavedetail1.leave_type === "Casual leave"
          ) {
           requstedLeave = CasualRequestedLeaves - 0.5;
            available =Leavedetail.available_leaves -availedLeave -requstedLeave;
          }
          if (
            Leavedetail1.leave === "Halfday_Leave" &&
            Leavedetail1.leave_status === "Approved" &&
            Leavedetail1.leave_type === "Casual leave"
          ) {
            availedLeave = CasualApprovedLeaves - 0.5;
            available =Leavedetail.available_leaves -CasualRequestedLeaves -availedLeave;
          }

          if (
            Leavedetail1.leave_status === "Rejected" &&
            Leavedetail1.leave_type === "Casual leave" &&
            Leavedetail1.leave === "Halfday_Leave"
          ) {
            available =Leavedetail.available_leaves + CasualRequestedLeaves;
          }
          if (
            Leavedetail1.leave_status === "Rejected" &&
            Leavedetail1.leave_type === "Casual leave" &&
            Leavedetail1.leave === "Fullday_Leave"
          ) {
            available = Leavedetail.available_leaves + CasualApprovedLeaves;
          }
        });
      }


    }
    if (Leavedetail.leave_type_leave === "optional leave") {
      totalleaves = 2;
      available =Leavedetail.available_leaves -optionalApprovedLeaves -optionalRequestedLeaves;
      availedLeave = optionalApprovedLeaves;
      requstedLeave = optionalRequestedLeaves;

      {
        Leavedetails1.map((Leavedetail1) => {
          if (
            Leavedetail1.leave === "Halfday_Leave" &&
            Leavedetail1.leave_status === "Requested" &&
            Leavedetail1.leave_type === "optional leave"
          ) {
            requstedLeave =optionalRequestedLeaves - 0.5;
            available =Leavedetail.available_leaves -optionalApprovedLeaves -requstedLeave;
          }
          if (
            Leavedetail1.leave === "Halfday_Leave" &&
            Leavedetail1.leave_status === "Approved" &&
            Leavedetail1.leave_type === "optional leave"
          ) {
            availedLeave = optionalApprovedLeaves- 0.5;
            available =Leavedetail.available_leaves -optionalRequestedLeaves -availedLeave;
          }
          if (
            Leavedetail1.leave_status === "Rejected" &&
            Leavedetail1.leave_type === "optional leave" &&
            Leavedetail1.leave === "Halfday_Leave"
          ) {
            available =Leavedetail.available_leaves + optionalRequestedLeaves;
          }
          if (
            Leavedetail1.leave_status === "Rejected" &&
            Leavedetail1.leave_type === "optional leave" &&
            Leavedetail1.leave === "Fullday_Leave"
          ) {
            available =Leavedetail.available_leaves + optionalApprovedLeaves;
          }
        });
      }
    }

    return {
      ...Leavedetail,
      totalleaves,
      availedLeave,
      available,
      requstedLeave,
    };
  });

  // console.log(data)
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
    field: "available",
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
