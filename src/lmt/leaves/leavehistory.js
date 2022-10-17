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
import { Chip } from "@mui/material";
import { alpha, styled } from "@mui/material/styles";
import { gridClasses } from "@mui/x-data-grid";

const leaveService = new LeaveService();

const ODD_OPACITY = 0.2;

const StripedDataGrid = styled(DataGrid)(({ theme }) => ({
  [`& .${gridClasses.row}.even`]: {
    backgroundColor: theme.palette.grey[200],
    "&:hover, &.Mui-hovered": {
      backgroundColor: alpha(theme.palette.primary.main, ODD_OPACITY),
      "@media (hover: none)": {
        backgroundColor: "transparent",
      },
    },
    "&.Mui-selected": {
      backgroundColor: alpha(
        theme.palette.primary.main,
        ODD_OPACITY + theme.palette.action.selectedOpacity
      ),
      "&:hover, &.Mui-hovered": {
        backgroundColor: alpha(
          theme.palette.primary.main,
          ODD_OPACITY +
            theme.palette.action.selectedOpacity +
            theme.palette.action.hoverOpacity
        ),
        // Reset on touch devices, it doesn't add specificity
        "@media (hover: none)": {
          backgroundColor: alpha(
            theme.palette.primary.main,
            ODD_OPACITY + theme.palette.action.selectedOpacity
          ),
        },
      },
    },
  },
}));

export default function Appliedcompoffhistory() {
  const toast = useContext(ToastContext);
  const { leaveDetailsData } = React.useContext(LeaveContext);

  const cancelLeaveStatus = (id) => {
    leaveService.CancelLeavesHistory(id, "cancel_leave").then((_) => {
      toast.showError("Cancelled");
    });
  };

  const columns = [
    {
      field: "id",
      width: 120,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params: GridColumnHeaderParams) => (
        <strong style={{ fontSize: "17px" }}>{"ID"}</strong>
      ),
    },
    {
      field: "leave",
      width: 170,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params: GridColumnHeaderParams) => (
        <strong style={{ fontSize: "17px" }}>{"Leave"}</strong>
      ),
    },
    {
      field: "from_date",
      width: 170,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params: GridColumnHeaderParams) => (
        <strong style={{ fontSize: "17px" }}>{"From date"}</strong>
      ),
    },
    {
      field: "to_date",
      width: 170,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params: GridColumnHeaderParams) => (
        <strong style={{ fontSize: "17px" }}>{"To date"}</strong>
      ),
    },
    {
      field: "leave_type",
      width: 170,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params: GridColumnHeaderParams) => (
        <strong style={{ fontSize: "17px" }}>{"Leave type"}</strong>
      ),
    },
    {
      field: "total",
      width: 170,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params: GridColumnHeaderParams) => (
        <strong style={{ fontSize: "17px" }}>{"Total leaves"}</strong>
      ),
    },

    {
      field: "leave_status",
      width: 170,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params: GridColumnHeaderParams) => (
        <strong style={{ fontSize: "17px" }}>{"Leave status"}</strong>
      ),
    },

    {
      field: "comment",
      width: 170,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params: GridColumnHeaderParams) => (
        <strong style={{ fontSize: "17px" }}>{"Comment"}</strong>
      ),
    },

    {
      field: "Action",
      width: 216,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params: GridColumnHeaderParams) => (
        <strong style={{ fontSize: "17px" }}>{"Action"}</strong>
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
      <Fullday />
      <div style={{ position: "relative", left: "180px", bottom: "37px" }}>
        <HalfDay />
      </div>
      <Box
        sx={{
          height: 400,
          width: "100%",
          position: "relative",
          top: "60px",
          "& .super-app-theme--header": {
            backgroundColor: "#20ad96",
          },
        }}
      >
        <StripedDataGrid
          rows={leaveDetailsData}
          columns={columns}
          pageSize={4}
          rowsPerPageOptions={[5]}
          components={{ Toolbar: GridToolbar }}
          getRowClassName={(params) =>
            params.indexRelativeToCurrentPage % 2 !== 0 ? "even" : "odd"
          }
        />
      </Box>
    </>
  );
}
