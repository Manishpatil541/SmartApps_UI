import React, { useState, useEffect } from "react";
import LeaveService from "../leaveservice";
import { DataGrid, GridToolbar, GridToolbarContainer } from "@mui/x-data-grid";
import Box from "@mui/material/Box";
import { LeaveContext } from "./LeaveProvider";
import classes from '../../home/Home.module.css'
import { connect } from "react-redux";
import moment from "moment";

const leaveService = new LeaveService();

function LeaveAvailability({ user }) {
  const [Leavedetails, setLeaveDetails] = useState([]);

  const date = new Date(user && user.date_of_joining);
  const date_of_joining = moment(date).format("YYYY-MM-DD");
  const today = new Date();
  const newDates = moment(today).format("YYYY-MM-DD");

  let total = (new Date(newDates) - new Date(date_of_joining)) / (3600 * 24 * 1000) + 1;
  
  useEffect(() => {
    if (total < 90) {
      user && leaveService
      .getLeaveDetails("")
      .then((res) => setLeaveDetails(res))
      .catch((err) => console.error(err));
    }
    if(total>=90)
    {
      user && leaveService
      .getLeaveDetails(`api/leave_application/leave-availability/?employee_name=${user.id}`)
      .then((res) => setLeaveDetails(res))
      .catch((err) => console.error(err));
    }
     }, []);

  const columns = [

    {
      field: "leave_type_leave",
      width: 220,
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
      width: 300,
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
      field: "total_leaves_for_year",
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
      width: 280,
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
      width: 240,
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
      width: 360,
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

const mapStateToProps = (state) => {
  return {
    user: state.user,
  };
};

export default connect(mapStateToProps)(LeaveAvailability);