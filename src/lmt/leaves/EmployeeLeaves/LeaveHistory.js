import React, { useEffect, useState, useContext } from "react";
import LeaveService from "../leaveservice";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import Box from "@mui/material/Box";
import { DataGrid, GridToolbar, } from "@mui/x-data-grid";
import Fullday from "./Fullday";
import HalfDay from "./Halfday";
import { LeaveContext } from "./LeaveProvider";
import { ToastContext } from "../../../providers/ToastProvider";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import { Chip, Grid } from "@mui/material";
import classes from "../../home/Home.module.css"
import { connect } from "react-redux";
import moment from "moment";

const leaveService = new LeaveService();
function LeaveHistory({ user }) {
  const toast = useContext(ToastContext);
  // const { leaveDetailsData } = React.useContext(LeaveContext);
  const [leaveHistory, setLeaveHistory] = useState([])

  function getList() {
    user && leaveService
      .getLeaveDetails(`api/leave_application/leave-history/?employee_name=${user.id}`)
      .then(res => setLeaveHistory(res))
      .catch(err => console.log(err))
  }
  useEffect(() => {
    getList();
  }, [])

  const cancelLeaveStatus = (id) => {
    leaveService.CancelLeavesHistory(id, "cancel_leave").then((_) => {
      toast.showError("Cancelled");
      getList();
    });
  };
  const data = leaveHistory.map(values => {
    const fromDate = moment(values.from_date).format("YYYY/MM/DD")
    const toDate = moment(values.to_date).format("YYYY/MM/DD")
    return {
      ...values,
      date: fromDate.concat(" " + "to" + " " + toDate)

    }
  })

  const columns = [
    {
      field: "date",
      width: 240,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{"Date"}</strong>
      ),

      renderCell: (params) => {
        const leaveType = params.row.leave;
        let dates = "";
        dates = params.row.from_date;
        const time = params.row.from_time;
        if (leaveType === "Halfday_Leave") {
          dates = dates.concat('(', time, ')')
          return(
            <p style={{position:"relative",top:"10px"}}>{dates}</p>
          )
        }
          
      },
    },
    {
      field: "leave",
      width: 210,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{"Leave"}</strong>
      ),
    },
    {
      field: "leave_type_name",
      width: 210,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{"Leave Type"}</strong>
      ),
    },
    {
      field: "total_leaves",
      width: 200,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{"Total Leaves"}</strong>
      ),
    },
    {
      field: "approve_or_reject_by",
      width: 240,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{"Approved/Rejected By"}</strong>
      ),
    },
    {
      field: "leave_status",
      width: 220,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{"Leave Status"}</strong>
      ),
    },

    {
      field: "comment",
      width: 240,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{"Comment"}</strong>
      ),
    },

    {
      field: "Action",
      width: 240,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead} >{"Action"}</strong>
      ),
      renderCell: (cellvalues) => {
        const a = cellvalues.row.leave_status;
        const id = cellvalues.row.id;

        let fromdates = cellvalues.row.from_date;
        fromdates = moment(fromdates).format("MM")
        const date = new Date()
        let month = date.getMonth() + 1;

        if (a === "Requested" && month == fromdates) {
          return (
            <Tooltip title="Cancel">
              <IconButton
                aria-label="Cancel"
                onClick={() => cancelLeaveStatus(id)}
              >
                <HighlightOffIcon color="error" />
              </IconButton>
            </Tooltip>
          );
        }
        if (a === "Approved") {
          return (
            <>
              <Chip
                label="Approved"
                variant="outlined"
                size="small"
                sx={{ border: "1px solid green", color: "green" }}
              />
            </>
          );
        }

        if (a === "Rejected") {
          return (
            <Chip
              label="Rejected"
              variant="outlined"
              size="small"
              sx={{ border: "1px solid red", color: "red" }}
            />
          );
        } else if (a === "Cancelled") {
          return (
            <Chip
              label="Cancelled"
              variant="outlined"
              size="small"
              sx={{ border: "1px solid red", color: "red" }}
            />
          );
        }
        else {
          return (
            <Chip
              label="Cannot cancel leave"
              variant="outlined"
              size="small"
              sx={{ border: "1px solid red", color: "red" }}
            />
          );
        }
      },
    },
  ];

  return (
    <>
      <Fullday refresh={getList} />
      <div style={{ position: "relative", left: "190px", bottom: "37px ", display: "inline-block" }}>
        <HalfDay refresh={getList} />
      </div>
      <Grid
        container
        direction="row"
        justifyContent="center"
        alignItems="center"
      >
        <Box
          sx={{
            height: 500,
            width: "97%",
            position: "relative",
            top: "60px",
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
            disableDensitySelector
          />
        </Box>
      </Grid>
    </>
  );
}


const mapStateToProps = (state) => {
  return {
    user: state.user,
  };
};

export default connect(mapStateToProps)(LeaveHistory);
