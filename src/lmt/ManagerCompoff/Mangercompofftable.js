import React, { useState, useEffect, useContext } from "react";
import { ToastContext } from "../../providers/ToastProvider";
import styles from "./ManagerCompoff.module.css";
import {
  DataGrid,
  GridToolbar,
  GridToolbarContainer,
  GridToolbarFilterButton,
  GridToolbarQuickFilter
} from "@mui/x-data-grid";
import CompoffService from "../compoff/compoffservice";
import { TextField, Box, Button } from "@mui/material";
import moment from "moment";

const compoffservice = new CompoffService();
let date, date1, fromDateConvertred, toDateConvertred;
function Mangercompofftable() {
  const [compoffDetails, setCompoffDetails] = useState([]);
  const [manager_comments, setcomment] = useState();
  const toast = useContext(ToastContext);
  useEffect(() => {
    getList();
  }, []);

  function getList() {
    compoffservice
      .getCompoffDetails()
      .then(res => setCompoffDetails(res))
      .catch(err => console.error(err));
  }

  const data = compoffDetails.map(compoffDetail => {
    date = new Date(compoffDetail.from_date);
    date1 = new Date(compoffDetail.to_date);
    const totalseconds = Math.abs(date1 - date) / 1000;
    const total_leaves = Math.floor(totalseconds / (60 * 60 * 24)) + 1;

    return {
      ...compoffDetail,
      Total_Leavs: total_leaves
    };
  });

  console.log(compoffDetails);
  const postManagercompoffcommentApprove = id => {
    const data = {
      manager_comment: manager_comments
    };
    compoffservice
      .patchManagercompoffcomment(id, data, "approve_compoff")
      .then(_ => {
        toast.showSuccess("Approved Succssfull");
        getList();
      });
  };

  const postManagercompoffcommentReject = id => {
    const data = {
      manager_comment: manager_comments
    };
    console.log(data);
    compoffservice
      .patchManagercompoffcomment(id, data, "reject_compoff")
      .then(_ => {
        setcomment("");
      });
    toast.showError("Rejeted Succssfull");
    getList();
  };
  const columns = [
    {
      field: "id",
      headerName: "Employee Id",
      width: 160,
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
      headerName: " To Date",
      width: 140,
      headerAlign: "center",
      align: "center"
    },
    {
      field: "employee_name_compoff",
      headerName: "Compoff Requested By",
      width: 220,
      headerAlign: "center",
      align: "center"
    },
    {
      field: "level1_compoffc_status",
      headerName: "CompOff Status",
      width: 200,
      headerAlign: "center",
      align: "center"
    },
    {
      field: "Total_Leavs",
      headerName: "Total Leaves",
      width: 160,
      headerAlign: "center",
      align: "center"
    },
    {
      field: "comment",
      headerName: "User Comment",
      width: 180,
      headerAlign: "center",
      align: "center"
    },

    {
      field: "manager_comment",
      headerName: " Manager Comment",
      width: 200,
      headerAlign: "center",
      align: "center",
      renderCell: cellvalues => {
        const value = cellvalues.row.level1_compoffc_status;

        if (value === "Requested") {
          return (
            <TextField
              sx={{
                "& legend": { display: "none" },
                "& fieldset": { top: 0 }
              }}
              size="small"
              onChange={e => setcomment(e.target.value)}
            />
          );
        }
      }
    },
    {
      field: "Action",
      headerName: " Action",
      width: 140,
      headerAlign: "center",
      align: "center",
      renderCell: cellvalues => {
        const value = cellvalues.row.level1_compoffc_status;
        const id = cellvalues.row.id;
        if (value === "Requested") {
          return (
            <>
              <Button
                variant="contained"
                color="success"
                size="small"
                onClick={() => postManagercompoffcommentApprove(id)}
                sx={{ right: "4px" }}
                className={styles.button}
              >
                Approve
              </Button>
              <Button
                variant="contained"
                color="error"
                size="small"
                onClick={() => postManagercompoffcommentReject(id)}
                className={styles.button}
              >
                Reject
              </Button>
            </>
          );
        }

        if (value === "Approved") {
          return <p>Approved</p>;
        }

        if (value === "Rejected") {
          return <p>Rejected</p>;
        }
        if (value === "Canceled") {
          return <p>Canceled</p>;
        }
      }
    }
  ];

  function CustomToolbar() {
    return (
      <GridToolbarContainer>
        <GridToolbarQuickFilter
          placeholder="Search"
          className={styles.border}
        />
        <GridToolbar style={{ position: "relative", right: "220px" }} />
      </GridToolbarContainer>
    );
  }

  return (
    <div>
      <Box
        sx={{ height: 400, width: "100%", position: "relative", top: "78px" }}
      >
        <DataGrid
          components={{
            Toolbar: CustomToolbar
          }}
          sx={{
            '.MuiDataGrid-columnSeparator': {
              display: 'none',
            },
            '&.MuiDataGrid-root': {
              border: 'none',
            },
            borderColor: 'primary.light',
            boxShadow: 10,
            border: 20,
          }}
          rows={data}
          columns={columns}
          pageSize={4}
          rowsPerPageOptions={[1]}
        />
      </Box>
    </div>
  );
}

export default Mangercompofftable;
