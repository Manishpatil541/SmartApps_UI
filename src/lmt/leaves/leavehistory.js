import * as React from "react";
import LeaveService from "./leaveservice";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import ClearIcon from "@mui/icons-material/Clear";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import { DataGrid, GridToolbar, GridToolbarContainer } from "@mui/x-data-grid";
import Fullday from "./fullday";
import HalfDay from "./halfday";
import { LeaveContext } from "./LeaveProvider";
import { ToastContext } from "../../providers/ToastProvider";
import { useContext } from "react";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
const leaveService = new LeaveService();

export default function Appliedcompoffhistory() {
  const toast = useContext(ToastContext);
  const { leaveDetailsData } = React.useContext(LeaveContext);
  // const [leaveDetails, setLeaveDetails] = React.useState([]);


  // React.useEffect(() => {
  //   getLeaveDetails();
  // }, []);

  // function getLeaveDetails() {
  //   leaveService
  //     .getLeaveDetails("api/leave_application/leave-history/")
  //     .then((res) => setLeaveDetails(res))
  //     .catch((err) => console.error(err));
  // }


  const cancelLeaveStatus = id => {
    leaveService.CancelLeavesHistory(id, "cancel_leave")
    .then(_ => {
      toast.showError("Cancelled");
      //  getLeaveDetails();
       
    });
  };

  
  const columns = [
    {
      field: "id",
      headerName: "Id",
      width: 120,
      headerAlign: "center",
      align: "center"
    },
    {
      field: "leave",
      headerName: "Leave",
      width: 170,
      headerAlign: "center",
      align: "center"
    },
    {
      field: "from_date",
      headerName: "From date",
      width: 170,
      headerAlign: "center",
      align: "center"
    },
    {
      field: "to_date",
      headerName: "To date",
      width: 170,
      headerAlign: "center",
      align: "center"
    },
    {
      field: "leave_type",
      headerName: "Leave type",
      width: 170,
      headerAlign: "center",
      align: "center"
    },
    {
      field: "total",
      headerName: "Total Leaves",
      width: 170,
      headerAlign: "center",
      align: "center"
    },

    {
      field: "leave_status",
      headerName: "Leave status",
      width: 170,
      headerAlign: "center",
      align: "center"
    },

    {
      field: "comment",
      headerName: "Comment",
      width: 170,
      headerAlign: "center",
      align: "center"
    },

    {
      field: "Action",
      headerName: "Action",
      renderCell: cellvalues => {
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
          return <p>Approved</p>;
        }
        if (a === "Rejected") {
          return <p>Rejected</p>;
        } else {
          return <p>Cancelled</p>;
        }
      }
    }
  ];

  return (
    <>
      <Fullday />
      <div style={{ position: "relative", left: "180px", bottom: "37px" }}>
        <HalfDay />
      </div>
      <Box
        sx={{
          height: 400,
          width: "100%",
          position: "relative",
          top: "60px"
        }}
      >
        <DataGrid
          rows={leaveDetailsData}
          columns={columns}
          pageSize={10}
          rowsPerPageOptions={[5]}
          components={{ Toolbar: GridToolbar }}
        />
      </Box>
    </>
  );
}
