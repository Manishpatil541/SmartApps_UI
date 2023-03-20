import React, { useState, useEffect, useContext } from "react";
import { ToastContext } from "../../../providers/ToastProvider";
import CompoffService from "../CompoffService";
import Availcompoff from "./AvailCompoff";
import { Box, IconButton, Tooltip, Chip } from "@mui/material/";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import { alpha, styled } from "@mui/material/styles";
import { gridClasses } from "@mui/x-data-grid";
import { connect } from "react-redux";
import moment from "moment";
import { Grid } from "@mui/material";
const compoffservice = new CompoffService();



function Availedcompoffhistory({ refreshTableData, user }) {
  const [compOffDetails, setCompoffDetails] = useState([]);
  const toast = useContext(ToastContext);
  function getList() {
    user && compoffservice
      .getCompoffavaliedlDetails(`api/comp_off/availed_compff_history/?employee_name=${user.id}`)
      .then(res => setCompoffDetails(res))
      .catch(err => console.error(err));
  }
  useEffect(() => {
    getList();
  }, []);



  const data = compOffDetails.map(compOffDetail => {
    const fromDate = moment(compOffDetail.from_date).format("YYYY/MM/DD")
    const toDate = moment(compOffDetail.from_date).format("YYYY/MM/DD")
    let d = new Date(compOffDetail.from_date);
    d.setMonth(d.getMonth() + 3);
    let cc = JSON.stringify(d);
    const date_of_expiry = cc.substr(1, 10);
    const date = new Date(compOffDetail.from_date);
    const date1 = new Date(compOffDetail.to_date);
    const totalseconds = Math.abs(date1 - date) / 1000;
    let total_leaves = Math.floor(totalseconds / (60 * 60 * 24)) + 1;
    return {
      ...compOffDetail,
      total_leaves: total_leaves,
      date: fromDate.concat(" " + "to" + " " + toDate)
    };
  });

  const AvaliedCmpoffcancel = id => {
    compoffservice
      .patchCancelcompoffAvail(id, "cancel_availed_compoff")
      .then(_ => {
        toast.showError("Cancelled!!!!");
        getList();
      });
  };

  const columns = [

    {
      field: "date",
      width: 240,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong>{"Date"}</strong>
      ),
    },
    {
      field: "leave_type",
      width: 240,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong>{"Leave Type"}</strong>
      ),
    },
    {
      field: "total_leaves",
      width: 240,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong>{"Total Leaves"}</strong>
      ),
    },
    {
      field: "level1_approve_or_reject_by",
      width: 250,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong>{"Approved/Rejcted By"}</strong>
      ),
    },
    {
      field: "level1_compoffc_status",
      width: 250,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong>{"Compoff Status"}</strong>
      ),
    },

    {
      field: "comment",
      width: 240,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong>{"Comment"}</strong>
      ),
    },
    {
      field: "Action",
      width: 250,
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
                onClick={() => AvaliedCmpoffcancel(id)}
              >
                <HighlightOffIcon color="error" />
              </IconButton>
            </Tooltip>
          );
        }
        if (compoffc_status === "Approved") {
          return (
            <Chip
              label="Approved "
              variant="outlined"
              sx={{ border: "1px solid green", color: "green" }}
            />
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
      <Availcompoff refreshTableData={getList} />
      
      <div style={{ position: "relative", top: "80px" }}>
        <>
        <Grid
          sx={{ mt: 4 }}
          container
          direction="row"
          justifyContent="center"
          alignItems="center"
        >
          <Box sx={{
            height: 500, width: "91%", position: "relative",
            bottom: "60px", "& .super-app-theme--header": {
              backgroundColor: "#20ad96",
            },
          }}>
            <DataGrid
              rows={data}
              columns={columns}
              pageSize={8}
              rowsPerPageOptions={[5]}
              components={{ Toolbar: GridToolbar }}
              disableDensitySelector

            />
          </Box>
          </Grid>
        </>
      </div>
    </>
  );
}
const mapStateToProps = (state) => {
  return {
    user: state.user,
  };
};

export default connect(mapStateToProps)(Availedcompoffhistory);