import React, { useState, useEffect, useContext } from "react";
import ForgotSwipeSevice from "../Forgotswipe/ForgotSwipeSevice";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import { GridToolbarQuickFilter, GridToolbarContainer } from "@mui/x-data-grid";
import DeleteIcon from "@mui/icons-material/Delete";
import IconButton from "@mui/material/IconButton";
import ClearIcon from "@mui/icons-material/Clear";
import { TextField, Tooltip, Chip, Typography } from "@mui/material";
import { Box, Button } from "@mui/material";
import styles from "./ManagerForgotswipe.module.css";
import { ToastContext } from "../../providers/ToastProvider";
const ForgotSwipeSevices = new ForgotSwipeSevice();
export default function MforgotSwipehistory() {
  const [managerForgotswipe, setMangerforgotswipe] = useState([]);
  const [manager_comments, setcomment] = useState("");

  const toast = useContext(ToastContext);
  let outime, outdate, intime, indate;
  useEffect(() => {
    getList();
  }, []);
  function getList() {
    ForgotSwipeSevices.getfotgotswipe()
      .then(res => setMangerforgotswipe(res))
      .catch(err => console.error(err));
  }

  const data = managerForgotswipe.map(forgotswipe => {
    if (forgotswipe.intime === null) {
      intime = forgotswipe.intime;
    } else {
      indate = forgotswipe.intime.substr(0, 10);
      intime = forgotswipe.intime.substr(11, 8).split("+05:30");

      if (
        forgotswipe.swipe_type === "In Time" ||
        forgotswipe.swipe_type === "Out time"
      ) {
        outdate = "";
        outime = "";
      }
    }
    if (forgotswipe.outtime === null) {
      outime = forgotswipe.outtime;
    } else {
      outdate = forgotswipe.outtime.substr(0, 10);
      outime = forgotswipe.outtime.substr(11, 8).split("+05:30");
      if (
        forgotswipe.swipe_type === "In Time" ||
        forgotswipe.swipe_type === "Out time"
      ) {
        indate = "";
        intime = "";
      }
    }
    return {
      ...forgotswipe,
      intime: intime,
      indate: indate,
      outime: outime,
      outdate: outdate
    };
  });

  const postManagercomment = id => {
    const data = {
      status: "Canceled"
    };

    console.log(data);
    ForgotSwipeSevices.patchCancelForgotSwipe(id, data).then(_ => {
      return alert("Canceled");
    });
  };

  const postManageForgotSwipecommentApprove = id => {
    const data = {
      manager_comment: manager_comments
    };
    console.log(data);
    ForgotSwipeSevices.patchManagerForgotSwipeApprove(
      id,
      data,
      "approve_missed_swipe"
    ).then(_ => {
      toast.showSuccess("Approved Succssfull");
    });
  };

  const postManageForgotSwipecommentReject = id => {
    const data = {
      manager_comment: manager_comments
    };
    console.log(data);
    ForgotSwipeSevices.patchManagerForgotSwipeApprove(
      id,
      data,
      "reject_missed_swipe"
    ).then(_ => {
      toast.showSuccess("Approved Succssfull");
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
      field: "employee_name_user",
      headerName: "Employee name",
      width: 200,
      headerAlign: "center",
      align: "center"
    },
    {
      field: "swipe_type",
      headerName: "Swipe Type",
      width: 160,
      headerAlign: "center",
      align: "center"
    },

    {
      field: "indate",
      headerName: "In Date",
      width: 140,
      headerAlign: "center",
      align: "center"
    },
    {
      field: "intime",
      headerName: "In Time",
      width: 140,
      headerAlign: "center",
      align: "center"
    },
    {
      field: "outdate",
      headerName: "Out Date",
      width: 140,
      headerAlign: "center",
      align: "center"
    },
    {
      field: "outime",
      headerName: "Out Time",
      width: 140,
      headerAlign: "center",
      align: "center"
    },
    {
      field: "user_comment",
      headerName: "User Comment",
      width: 180,
      headerAlign: "center",
      align: "center"
    },
    {
      field: "status",
      headerName: "Status",
      width: 140,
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
        const status = cellvalues.row.status;

        if (status === "Requested") {
          return (
            <TextField
              label=" comment here "
              onChange={e => setcomment(e.target.value)}
            />
          );
        }

        if (status === "Approved") {
          return <p>{manager_comments}</p>;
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
        const value = cellvalues.row.status;
        const id = cellvalues.row.id;
        if (value === "Requested") {
          return (
            <>
              <button
                style={{
                  width: "80px",
                  position: "relative",
                  right: "10px",
                  backgroundColor: "black",
                  color: "white"
                }}
                onClick={() => postManageForgotSwipecommentApprove(id)}
              >
                Approve
              </button>
              <button
                style={{
                  position: "relative",
                  width: "80px",
                  backgroundColor: "black",
                  color: "white"
                }}
                onClick={() => postManageForgotSwipecommentReject(id)}
              >
                Reject
              </button>
            </>
          );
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
        sx={{ height: 400, width: "100%", position: "relative", top: "200px" }}
      >
        <DataGrid
          components={{
            Toolbar: CustomToolbar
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
