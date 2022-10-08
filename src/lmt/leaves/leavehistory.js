import * as React from "react";
import LeaveService from "../lmtservices";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import ClearIcon from "@mui/icons-material/Clear";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import { DataGrid, GridToolbar, GridToolbarContainer } from "@mui/x-data-grid";
import Fullday from "./fullday";
import HalfDay from "./halfday";
import { LeaveContext } from "./LeaveProvider";

const leaveService = new LeaveService();

export default function Appliedcompoffhistory() {
  const { leaveDetailsData } = React.useContext(LeaveContext);

  return (
    <>
      <Fullday />
      <div style={{ position: "relative", left: "180px", bottom: "37px" }}>
        <HalfDay />
      </div>
      <Box
        sx={{
          height: 400,
          width: "90%",
          position: "relative",
          top: "60px",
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

const postManagercomment = (id) => {
  const data = {
    leave_status: "Cancelled",
  };

  console.log(data);
  leaveService.patchManagerLeavecomment(id, data) .then((_) => {
    return alert("Cancelled")
  })
};

const columns = [
  {
    field: "id",
    headerName: "Id",
    width: 120,
    headerAlign: "center",
    align: "center",
  },
  {
    field: "leave",
    headerName: "Leave",
    width: 170,
    headerAlign: "center",
    align: "center",
  },
  {
    field: "from_date",
    headerName: "From date",
    width: 170,
    headerAlign: "center",
    align: "center",
  },
  {
    field: "to_date",
    headerName: "To date",
    width: 170,
    headerAlign: "center",
    align: "center",
  },
  {
    field: "leave_type",
    headerName: "Leave type",
    width: 170,
    headerAlign: "center",
    align: "center",
  },
  {
    field: "total",
    headerName: "Total Leaves",
    width: 170,
    headerAlign: "center",
    align: "center",
  },

  {
    field: "leave_status",
    headerName: "Leave status",
    width: 170,
    headerAlign: "center",
    align: "center",
  },

  {
    field: "comment",
    headerName: "Comment",
    width: 170,
    headerAlign: "center",
    align: "center",
  },

  {
    field: "Action",
    headerName: "Action",
    renderCell: (cellvalues) => {
      const a = cellvalues.row.leave_status;
      const id = cellvalues.row.id;
      if (a === "Requested") {
        return (
          <Tooltip title="Cancel">
            <IconButton
              aria-label="Cancel"
              onClick={() => postManagercomment(id)}
            >
              <ClearIcon />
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
    },
  },
];
