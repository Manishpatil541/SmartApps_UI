import React, { useEffect, useState, useContext } from "react";
import LeaveService from "../leaveservice";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import ClearIcon from "@mui/icons-material/Clear";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import { DataGrid, GridToolbar, GridToolbarContainer } from "@mui/x-data-grid";
import Fullday from "./Fullday";
import HalfDay from "./Halfday";
import { LeaveContext } from "./LeaveProvider";
import { ToastContext } from "../../../providers/ToastProvider";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import { Chip } from "@mui/material";
import { alpha, styled } from "@mui/material/styles";
import { gridClasses } from "@mui/x-data-grid";
import classes from "../../home/Home.module.css"
import { connect } from "react-redux";



const leaveService = new LeaveService();
function Appliedcompoffhistory({ user }) {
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
  const data = leaveHistory.map((values,index) => {

    return {
      ...values,
      SL_NO:index+1,
    }
  })

  const columns = [
    {
      field: "SL_NO",
      width: 170,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{"SL.NO"}</strong>
      ),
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
      field: "from_date",
      width: 200,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{"From Date"}</strong>
      ),
    },
    {
      field: "to_date",
      width: 230,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{"To Date"}</strong>
      ),
    },
    {
      field: "leave_type_name",
      width: 230,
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
      field: "leave_status",
      width: 210,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{"Leave Status"}</strong>
      ),
    },

    {
      field: "comment",
      width: 210,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{"Comment"}</strong>
      ),
    },

    {
      field: "Action",
      width: 216,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead} >{"Action"}</strong>
      ),
      renderCell: (cellvalues) => {
        const a = cellvalues.row.leave_status;
        const id = cellvalues.row.id;
        if (a === "Requested") {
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
        } else {
          return (
            <Chip
              label="Cancelled"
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
      <div style={{ position: "relative", left: "180px", bottom: "37px" }}>
        <HalfDay refresh={getList} />
      </div>
      <Box
        sx={{
          height: 500,
          width: "100%",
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
          rowsPerPageOptions={[10]}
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

export default connect(mapStateToProps)(Appliedcompoffhistory);
