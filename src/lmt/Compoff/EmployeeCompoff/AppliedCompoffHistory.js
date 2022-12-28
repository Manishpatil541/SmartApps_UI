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

  const data = compOffDetails.map((compOffDetail,i) => {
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
      id:i+1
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
      headerName: "SL_NO",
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
      headerClassName: "super-app-theme--header",
    },
    {
      field: "leave_type",
      headerName: "Leave Type",
      width: 150,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
    },
    {
      field: "total_leaves",
      headerName: "Total Leaves",
      width: 160,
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
      width: 180,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderCell: cellvalues => {
        const status_leave1 = cellvalues.row.level1_compoffc_status;
        const status_leave2 = cellvalues.row.level2_compoffc_status;
        if(status_leave2==="Approved")
        {
          return <p style={{position:"relative",top:"10px"}}>Approved</p>;
           
        }
      else   if(status_leave1==="Approved")
        {
          return <p style={{position:"relative",top:"10px"}}>Pending</p>;
        }
       
      }
    },
    {
      field: "date_of_expiry",
      headerName: "Date of Expiry",
      width: 180,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
    },
    {
      field: "leave_collapsed",
      headerName: "Leave Collapsed",
      width: 180,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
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
      headerName: "Comments",
      width: 150,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
    },

    {
      field: "Action",
      headerName: "Action",
      width: 120,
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
      <Box
        sx={{
          height: 560,
          width: "100%",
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

export default connect(mapStateToProps)(Applycompoffhistory);
