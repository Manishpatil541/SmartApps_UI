import React, { useState, useEffect, useContext } from "react";
import { Toast } from "primereact/toast";
import { ToastContext } from "../../providers/ToastProvider";
import PropTypes, { func } from "prop-types";
import Intime from "./intime";
import Outtime from "./Outtime";
import InOuttime from "./Inout";
import ODD from "./Odd";
import ForgotSwipeSevice from "./ForgotSwipeSevice";
import { Card, Box, Typography, Tab, Tabs, Grid } from "@mui/material";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import MForgotSwipe from "../ManagerForgotswipe/M-forgotswipe";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import HighlightOffIcon from '@mui/icons-material/HighlightOff';
const ForgotSwipeSevices = new ForgotSwipeSevice();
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

  const postManagercomment = id => {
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
                onClick={() => postManagercomment(id)}
              >
                <HighlightOffIcon color="warning" />
              </IconButton>
            </Tooltip>
          );
        }
        if (status === "Approved") {
          return <p>Approved</p>;
        }
        if (status === "Rejected") {
          return <p>Rejected</p>;
        } else {
          return <p>Cancelled</p>;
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
          top: "60px",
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
        sx={{ height: 400, width: "100%", position: "relative", top: "180px" }}
      >
        <DataGrid
          rows={data}
          columns={columns}
          pageSize={4}
          rowsPerPageOptions={[1]}
          components={{ Toolbar: GridToolbar }}
        />
      </Box>
    </div>
  );
}
