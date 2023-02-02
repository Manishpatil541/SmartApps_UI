import React, { useState, useEffect, useContext } from "react";
import { ToastContext } from "../../../providers/ToastProvider";
import Applycompoff from "./ApplyCompoff"
import CompoffService from "../CompoffService";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import Box from "@mui/material/Box";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import moment from "moment";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import { Chip, Grid } from "@mui/material";
import { connect } from "react-redux";

const compoffService = new CompoffService();
function Applycompoffhistory({ user }) {
  const [compOffDetails, setCompoffDetails] = useState([]);
  const toast = useContext(ToastContext);
  function getList() {
    user && compoffService
      .getCompoffDetails(`api/comp_off/applied_compoff_history/?employee_name=${user.id}`)
      .then(data => setCompoffDetails(data))
      .catch(err => console.error(err));
  }

  useEffect(() => {
    getList();
  }, []);

  const data = compOffDetails.map((compOffDetail, i) => {
    const fromDate = moment(compOffDetail.from_date).format("YYYY/MM/DD")
    const toDate = moment(compOffDetail.from_date).format("YYYY/MM/DD")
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
      total_leaves: total_leaves,
      date: fromDate.concat(" " + "to" + " " + toDate)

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
      field: "date",
      headerName: "Date",
      width: 220,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong>{"Date"}</strong>
      ),
    },

    {
      field: "leave_type",
      width: 180,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong>{"Leave Type"}</strong>
      ),
    },
    {
      field: "total_leaves",
      width: 190,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong>{"Total Leaves"}</strong>
      ),
    },
    {
      field: "level1_approve_or_reject_by",
      width: 230,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong>{"Approve/Rejected By"}</strong>
      ),
    },
    {
      field: "level1_compoffc_status",
      width: 200,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong>{"Compoff Status"}</strong>
      ),
      renderCell: cellvalues => {
        const status_leave1 = cellvalues.row.level1_compoffc_status;
        const status_leave2 = cellvalues.row.level2_compoffc_status;
        if (status_leave2 === "Approved") {
          return <p style={{ position: "relative", top: "10px" }}>Approved</p>;

        }
        else if (status_leave1 === "Approved") {
          return <p style={{ position: "relative", top: "10px" }}>Pending</p>;
        }

      }
    },
    {
      field: "date_of_expiry",
      width: 190,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong>{"Date of Expiry"}</strong>
      ),
    },
    {
      field: "leave_collapsed",
      width: 190,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong>{"Leave Collapsed"}</strong>
      ),
      renderCell: cellvalues => {
        const from_date = cellvalues.row.from_date;

        const date = new Date(from_date);
        date.setMonth(date.getMonth() + 3);
        var newDate = moment(date).format("YYYY-MM-DD");

        const today = new Date();
        var newDate1 = moment(today).format("YYYY-MM-DD");

        if (newDate1 === newDate) {
          return <p>Leave Collapsed</p>;
        };
      }
    },

    {
      field: "comment",
      width: 190,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong>{"Comments"}</strong>
      ),
    },

    {
      field: "Action",
      width: 190,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong>{"Action"}</strong>
      ),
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
    },

  ];

  return (
    <>
      <Applycompoff
        compOffDetails={compOffDetails}
        refreshTableData={getList}
      />
      <Grid
          container
          direction="row"
          justifyContent="center"
          alignItems="center"
        >
      <Box
        sx={{
          height: 560,
          width: "95%",
          position: "relative",
          top: "40px",
          "& .super-app-theme--header": {
            backgroundColor: "#20ad96",
          },

        }}
      >
        <DataGrid
          rows={data}
          columns={columns}
          pageSize={8}
          rowsPerPageOptions={[1]}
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

export default connect(mapStateToProps)(Applycompoffhistory);
