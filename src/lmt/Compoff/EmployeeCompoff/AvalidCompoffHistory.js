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
const compoffservice = new CompoffService();
let toast = "";


function Availedcompoffhistory({ refreshTableData, user }) {
  const [compOffDetails, setCompoffDetails] = useState([]);
  toast = useContext(ToastContext);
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
      total_leaves: total_leaves
    };
  });

  const AvaliedCmpoffcancel = id => {
    compoffservice
      .patchCancelcompoffAvail(id, "cancel_availed_compoff")
      .then(_ => {
        toast.ShowError("Cancelled!!!!");
        getList();
      });
  };

  const columns = [
    {
      field: "id",
      headerName: "ID",
      width: 100,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
    },
    {
      field: "from_date",
      headerName: "From Date",
      width: 140,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
    },
    {
      field: "to_date",
      headerName: "To Date",
      width: 140,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
    },
    {
      field: "leave_type",
      headerName: "Leave Type",
      width: 160,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
    },
    {
      field: "total_leaves",
      headerName: "Total Leaves",
      width: 200,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
    },
    {
      field: "level1_approve_or_reject_by",
      headerName: "Approve/Rejected By",
      width: 210,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
    },
    {
      field: "level1_compoffc_status",
      headerName: "Compoff Status",
      width: 200,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
    },

    {
      field: "comment",
      headerName: "Comments",
      width: 200,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
    },
    {
      field: "Action",
      headerName: "Action",
      width: 200,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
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
          <Box sx={{
            height: 500, width: "100%", "& .super-app-theme--header": {
              backgroundColor: "#20ad96",
            },
          }}>
            <DataGrid
              rows={data}
              columns={columns}
              pageSize={8}
              rowsPerPageOptions={[5]}
              components={{ Toolbar: GridToolbar }}

            />
          </Box>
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