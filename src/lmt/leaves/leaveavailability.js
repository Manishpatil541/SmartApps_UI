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

  const { approvedLeaves,requestedLeaves,CasualRequestedLeaves,
    CasualApprovedLeaves,optionalRequestedLeaves,optionalApprovedLeaves} = React.useContext(LeaveContext);

  React.useEffect(() => {
    leaveService
      .getLeaveDetails("api/leave_application/leave-availability/")
      .then((res) => setLeaveDetails(res))
      .catch((err) => console.error(err));
  }, []);

  console.log("Leavedetails",Leavedetails)

  React.useEffect(() => {
    leaveService
      .getLeaveDetails("api/leave_application/leave-history/")
      .then((res) => setLeaveDetails1(res))
      .catch((err) => console.error(err));
  }, []);

  requstedLeave = requestedLeaves;
  availedLeave = approvedLeaves;

  casualrequstedLeave = CasualRequestedLeaves;
  casualapprovedleave = CasualApprovedLeaves;

  optionalRequestedLeave = optionalRequestedLeaves;
  optionalApprovedLeave = optionalApprovedLeaves;

  
  const data = Leavedetails.map((Leavedetail) => {
    let totalleaves;
    let available;
 
    if (Leavedetail.leave_type_leave === "Earned leave") {
      totalleaves = 16;
  //     const date = new Date();
  //    date.setMonth(date.getMonth()+1)
  //    console.log("date",date)
    
      
  //  if(new Date())
  //  {
  //   available = Leavedetail.available_leaves+1;
  //   console.log("ssdd",date )
  //  }
      
     available = Leavedetail.available_leaves - approvedLeaves - requestedLeaves;
      requstedLeave = requestedLeaves;
      availedLeave = approvedLeaves;
      
      Leavedetails1.map((Leavedetail1) => {
        if (Leavedetail1.leave_status === "Rejected" &&Leavedetail1.leave_type === "Earned leave" &&
                Leavedetail1.leave === "Halfday_Leave") {
                available = Leavedetail.available_leaves + requstedLeave;
              }
              if (Leavedetail1.leave_status === "Rejected" &&Leavedetail1.leave_type === "Earned leave" &&
                Leavedetail1.leave === "Fullday_Leave") {
                available = Leavedetail.available_leaves + availedLeave;
              }
      });
    }
    if (Leavedetail.leave_type_leave === "Casual leave") {
      totalleaves = 5;
      available =Leavedetail.available_leaves -CasualApprovedLeaves -CasualRequestedLeaves;
      availedLeave = CasualApprovedLeaves;
      requstedLeave = CasualRequestedLeaves;
      {
        Leavedetails1.map((Leavedetail1) => {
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
    if (Leavedetail.leave_type_leave === "Optional leave") {
      totalleaves = 2;
      available =Leavedetail.available_leaves -optionalApprovedLeaves -optionalRequestedLeaves;
      availedLeave = optionalApprovedLeaves;
      requstedLeave = optionalRequestedLeaves;

      {
        Leavedetails1.map((Leavedetail1) => {
          if (
            Leavedetail1.leave_status === "Rejected" &&
            Leavedetail1.leave_type === "Optional leave" &&
            Leavedetail1.leave === "Halfday_Leave"
          ) {
            available =Leavedetail.available_leaves + optionalRequestedLeaves;
          }
          if (
            Leavedetail1.leave_status === "Rejected" &&
            Leavedetail1.leave_type === "Optional leave" &&
            Leavedetail1.leave === "Fullday_Leave"
          ) {
            available =Leavedetail.available_leaves + optionalApprovedLeaves;
          }
        });
      }
    }
  // window.name=available;
  
    return {
    ...Leavedetail,
      totalleaves,
      availedLeave,
      available,
      requstedLeave,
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
    field: "availedLeave",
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
    field: "available",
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
    field: "requstedLeave",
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
