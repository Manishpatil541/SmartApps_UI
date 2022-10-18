import React, { useState, useEffect, useContext } from "react";
import { Toast } from "primereact/toast";
import { ToastContext } from "../../providers/ToastProvider";
import PropTypes, { func } from "prop-types";
import Intime from "./intime";
import Outtime from "./Outtime";
import InOuttime from "./Inout";
import ODD from "./Odd";
import ForgotSwipeSevice from "./ForgotSwipeSevice";
import { Card, Box, Typography, Tab, Tabs, Grid, Chip } from "@mui/material";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import MForgotSwipe from "../ManagerForgotswipe/M-forgotswipe";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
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

export default function Swipe() {
  const [value, setValue] = useState(0);
  const [forgotSwipe, setForgotswipe] = useState([]);
  const toast = useContext(ToastContext);
  let outime, outdate, intime, indate;
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  useEffect(() => {
    getList();
  }, []);
  function getList() {
    ForgotSwipeSevices.getfotgotswipe()
      .then(res => setForgotswipe(res))
      .catch(err => console.error(err));
  }

  const data = forgotSwipe.map(forgotswipe => {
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

  const ForgotSwipeCancel = id => {
    ForgotSwipeSevices.patchCancelForgotSwipe(id, "cancel_missed_swipe").then(
      _ => {
        toast.showError("Cancelled");
        getList();
      }
    );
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
      field: "swipe_type",
      headerName: "Swipe Type",
      width: 140,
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
      width: 140,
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
      width: 140,
      headerAlign: "center",
      align: "center"
    },
    {
      field: "Action",
      headerName: " Action",
      width: 140,
      headerAlign: "center",
      align: "center",

      renderCell: cellvalues => {
        const status = cellvalues.row.status;
        const id = cellvalues.row.id;

        if (status === "Requested") {
          return (
            <Tooltip title="Cancel">
              <IconButton
                aria-label="Cancel"
                onClick={() => ForgotSwipeCancel(id)}
              >
                <HighlightOffIcon color="error" />
              </IconButton>
            </Tooltip>
          );
        }
        if (status === "Approved") {
          return (
            <Chip
              label="Approved "
              variant="outlined"
              sx={{ border: "1px solid green", color: "green" }}
            />
          );
        }
        if (status === "Rejected") {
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

  return (
    <div>
      <Grid
        container
        spacing={1}
        sx={{
          position: "relative",
         
          bottom: "60px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center"
        }}
      >
        <Grid className="forgotswipe" item xs={12} sm={12} md={1} lg={2} xl={0}>
          <Intime refresh={getList} />
        </Grid>
        <Grid className="forgotswipe" item xs={12} sm={12} md={1} lg={2} xl={0}>
          <Outtime refresh={getList} />
        </Grid>
        <Grid className="forgotswipe" item xs={12} sm={12} md={1} lg={2} xl={0}>
          <InOuttime refresh={getList} />
        </Grid>
        <Grid className="forgotswipe" item xs={12} sm={12} md={1} lg={2} xl={0}>
          <ODD refresh={getList} />
        </Grid>
      </Grid>

      <Box
        sx={{
          height: 600,
          width: "107%",
          position: "relative",
          top: "20px",
          right: "70px",
          
        }}
      >
        <StripedDataGrid
          rows={data}
          columns={columns}
          pageSize={8}
          rowsPerPageOptions={[1]}
          components={{ Toolbar: GridToolbar }}
          getRowClassName={params =>
            params.indexRelativeToCurrentPage % 2 != 0 ? "even" : "odd"
          }
        />
      </Box>
    </div>
  );
}
