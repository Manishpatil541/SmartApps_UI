import React, { useState, useEffect, useContext } from "react";
import { ToastContext } from "../../../providers/ToastProvider";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import Box from "@mui/material/Box";
import { DataGrid, GridToolbar, GridToolbarContainer, GridToolbarExport, GridToolbarColumnsButton, GridToolbarFilterButton } from "@mui/x-data-grid";
import Applycompoff from "./ApplyCompoff"
import CompoffService from "../CompoffService/CompoffService";
import moment from "moment";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import { alpha, styled } from "@mui/material/styles";
import { gridClasses } from "@mui/x-data-grid";
import { Chip, Grid } from "@mui/material";

const compoffService = new CompoffService();

const ODD_OPACITY = 0.2;

const StripedDataGrid = styled(DataGrid)(({ theme }) => ({
  [`& .${gridClasses.row}.even`]: {
    backgroundColor: theme.palette.grey[200],
    "&:hover, &.Mui-hovered": {
      backgroundColor: alpha(theme.palette.primary.main, ODD_OPACITY),
      "@media (hover: none)": {
        backgroundColor: "transparent"
      }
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
          )
        }
      }
    }
  }
}));

export default function Applycompoffhistory() {
  const [compOffDetails, setCompoffDetails] = useState([]);
  const toast = useContext(ToastContext);
  function getList() {
    compoffService
      .getCompoffDetails()
      .then(data => setCompoffDetails(data))
      .catch(err => console.error(err));
  }

  useEffect(() => {
    getList();
  }, []);

  const data = compOffDetails.map(compOffDetail => {
    const days = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday"
    ];

    let d = new Date(compOffDetail.from_date);
    d.setMonth(d.getMonth() + 3);
    let cc = JSON.stringify(d);
    const date_of_expiry = cc.substr(1, 10);
    const date = new Date(compOffDetail.from_date);
    const date1 = new Date(compOffDetail.to_date);
    const fromdateDay = days[date.getDay()];
    const todateDay = days[date1.getDay()];

    const totalseconds = Math.abs(date1 - date) / 1000;
    const total_leaves = Math.floor(totalseconds / (60 * 60 * 24)) + 1;

    return {
      ...compOffDetail,
      date_of_expiry: date_of_expiry,
      total_leaves: total_leaves
    };
  });
  const ApplyCompoffCancel = id => {
    compoffService.patchCancelcompoff(id, "cancel_compoff").then(_ => {
      toast.showError("Cancelled");
      getList();
    });
  };

  const columns = [
    {
      field: "id",
      headerName: "ID",
      width: 100,
      headerAlign: "center",
      align: "center"
    },
    {
      field: "from_date",
      headerName: "From Date",
      width: 140,
      headerAlign: "center",
      align: "center"
    },
    {
      field: "to_date",
      headerName: "To Date",
      width: 140
    },
    {
      field: "leave_type",
      headerName: "Leave Type",
      width: 150,
      headerAlign: "center",
      align: "center"
    },
    {
      field: "total_leaves",
      headerName: "Total Leaves",
      width: 160,
      headerAlign: "center",
      align: "center"
    },
    {
      field: "level1_approve_or_reject_by",
      headerName: "Approve/Rejected By",
      width: 210,
      headerAlign: "center",
      align: "center"
    },
    {
      field: "level1_compoffc_status",
      headerName: "Compoff Status",
      width: 180,
      headerAlign: "center",
      align: "center"
    },
    {
      field: "date_of_expiry",
      headerName: "Date of Expiry",
      width: 180,
      headerAlign: "center",
      align: "center"
    },
    {
      field: "leave_collapsed",
      headerName: "Leave Collapsed",
      width: 180,
      headerAlign: "center",
      align: "center",
      renderCell: cellvalues => {
        const from_date = cellvalues.row.from_date;

        const date = new Date(from_date);
        date.setMonth(date.getMonth() + 3);
        var newDate = moment(date).format("YYYY-MM-DD");

        const today = new Date();
        var newDate1 = moment(today).format("YYYY-MM-DD");

        if (newDate1 === newDate) {
          return <p>Leave Collapsed</p>;
        }
      }
    },

    {
      field: "comment",
      headerName: "Comments",
      width: 150,

      headerAlign: "center",
      align: "center"
    },

    {
      field: "Action",
      headerName: "Action",
      width: 120,
      headerAlign: "center",
      align: "center",
      renderCell: cellvalues => {
        const compoffc_status = cellvalues.row.level1_compoffc_status;
        const id = cellvalues.row.id;

        if (compoffc_status === "Requested") {
          return (
            <Tooltip title="Cancel">
              <IconButton
                aria-label="Cancel"
                onClick={() => ApplyCompoffCancel(id)}
              >
                <HighlightOffIcon color="error" />
              </IconButton>
            </Tooltip>
          );
        }
        if (compoffc_status === "Approved") {
          return (
            <>
              <Chip
                label="Approved "
                variant="outlined"
                sx={{ border: "1px solid green", color: "green" }}
              />
            </>
          );
        }
        if (compoffc_status === "Rejected") {
          return (
            <Chip
              label="Rejected"
              variant="outlined"
              sx={{ border: "1px solid red", color: "red" }}
            />
          );
        } else {
          return (
            <Chip
              label="Cancelled"
              variant="outlined"
              sx={{ border: "1px solid red", color: "red" }}
            />
          );
        }
      }
    }
  ];

  function CustomToolbar() {
    return (
      <GridToolbarContainer>

        <GridToolbarColumnsButton style={{   backgroundColor: "#6366f1", color: "white" }} />
        <GridToolbarFilterButton style={{ position: "relative", left: "10px ",backgroundColor: "#6366f1", color: "white" }} />
        <GridToolbarExport style={{ position: "relative", left: "1270px", backgroundColor: "#6366f1", color: "white" }} />
      </GridToolbarContainer>
    );
  }
  return (
    <>
      <Applycompoff
        compOffDetails={compOffDetails}
        refreshTableData={getList}
      />
      <Box
        sx={{
          height: 460,
          width: "100%",
          position: "relative",
          top: "40px",
        
        }}
      >
        <StripedDataGrid
          rows={data}
          columns={columns}
          pageSize={6}
          rowsPerPageOptions={[1]}
          components={{ Toolbar: CustomToolbar }}
          getRowClassName={params =>
            params.indexRelativeToCurrentPage % 2 !== 0 ? "even" : "odd"
          }
        />
      </Box>
    </>
  );
}
