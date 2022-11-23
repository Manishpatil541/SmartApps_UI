import React, { useState, useEffect, useContext } from "react";
import ForgotSwipeSevice from "../ForgotSwipeSevice";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import { GridToolbarQuickFilter, GridToolbarContainer } from "@mui/x-data-grid";
import DeleteIcon from "@mui/icons-material/Delete";
import IconButton from "@mui/material/IconButton";
import ClearIcon from "@mui/icons-material/Clear";
import { TextField, Tooltip, Chip, Typography } from "@mui/material";
import { Box, Button } from "@mui/material";
// import styles from "./ManagerForgotswipe.module.css"
import { ToastContext } from "../../../providers/ToastProvider";
import { alpha, styled } from "@mui/material/styles";
import { gridClasses } from "@mui/x-data-grid";
const ForgotSwipeSevices = new ForgotSwipeSevice();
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
        const value = cellvalues.row.status;
        const id = cellvalues.row.id;
        if (value === "Requested") {
          return (
            <>
              <Button
                variant="contained"
                color="success"
                size="small"
                sx={{ right: "4px" }}
                onClick={() => postManageForgotSwipecommentApprove(id)}
              >
                Approve
              </Button>
              <Button
                variant="contained"
                color="error"
                size="small"
                onClick={() => postManageForgotSwipecommentReject(id)}
              >
                Reject
              </Button>
            </>
          );
        }

        if (value === "Rejected") {
          return (
            <Chip
              label="Rejected "
              variant="outlined"
              sx={{ border: "1px solid red", color: "red" }}
            />
          );
        }
        if (value === "Canceled") {
          return (
            <Chip
              label="Canceled "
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
        <GridToolbarQuickFilter
          placeholder="Search"
          style={{ position: "relative", bottom: "60px",left:"20px" }}
        />

        <GridToolbar style={{ position: "relative", right: "220px" }} />
      </GridToolbarContainer>
    );
  }
  return (
    <div>
      <Box
        sx={{ height: 400, width: "98%", position: "relative", top: "180px",left:"20px" }}
      >
        <StripedDataGrid
          components={{
            Toolbar: CustomToolbar
          }}
          rows={data}
          columns={columns}
          pageSize={4}
          rowsPerPageOptions={[1]}
          getRowClassName={params =>
            params.indexRelativeToCurrentPage % 2 != 0 ? "even" : "odd"
          }
        />
      </Box>
    </div>
  );
}
