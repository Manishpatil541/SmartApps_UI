import React, { useState, useEffect, useContext } from "react";
import { Toast } from "primereact/toast";
import { ToastContext } from "../../../providers/ToastProvider";
import Intime from "./InTime";
import Outtime from "./OutTime";
import InOuttime from "./InOut";
import ODD from "./Odd";
import ForgotSwipeSevice from "../ForgotSwipeSevice";
import { Box, Grid, Chip } from "@mui/material";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import { connect } from "react-redux";
import moment from "moment";

const ForgotSwipeSevices = new ForgotSwipeSevice();

function Swipe({ user }) {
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
    user &&
      ForgotSwipeSevices.getfotgotswipe(
        `api/forget_swipe/Forget_swipe/?employee_name=${user.id}`
      )
        .then((res) => setForgotswipe(res))
        .catch((err) => console.error(err));
  }
  let indatess;
  indatess = forgotSwipe.map((d) => {
    return moment(d.intime).format("YYYY-MM-DD");
  });
  let outdatess;
  outdatess = forgotSwipe.map((d) => {
    return moment(d.outtime).format("YYYY-MM-DD");
  });

  const combineDates = indatess.concat(outdatess);
 
  const data = forgotSwipe.map((forgotswipe) => {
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
      outdate: outdate,
    };
  });

  const ForgotSwipeCancel = (id) => {
    ForgotSwipeSevices.patchCancelForgotSwipe(id, "cancel_missed_swipe").then(
      (_) => {
        toast.showError("Cancelled");
        getList();
      }
    );
  };

  const columns = [
    {
      field: "swipe_type",
      width: 180,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => <strong>{"Swipe Type"}</strong>,
    },

    {
      field: "indate",
      width: 190,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => <strong>{"In Date"}</strong>,
    },
    {
      field: "intime",
      width: 190,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => <strong>{"In Time"}</strong>,
    },
    {
      field: "outdate",
      width: 190,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => <strong>{"Out Date"}</strong>,
    },
    {
      field: "outime",
      width: 190,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => <strong>{"Out Time"}</strong>,
    },
    {
      field: "user_comment",
      width: 200,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => <strong>{"User Comment"}</strong>,
    },
    {
      field: "status",
      width: 200,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => <strong>{"Status"}</strong>,
    },
    {
      field: "manager_comment",
      width: 220,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => <strong>{"Manager Comment"}</strong>,
    },
    {
      field: "Action",
      width: 200,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => <strong>{"Action"}</strong>,

      renderCell: (cellvalues) => {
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
      },
    },
  ];

  return (
    <div>
      <Grid
        container
        
        style={{ position: "relative", top: "120px" }}
        direction="row"
        justifyContent="center"
        alignItems="center"
        
      >
        <Grid
          container
          direction="row"
          justifyContent="center"
          alignItems="center"
          className="forgotswipe1"
          item
          xs={12}
          sm={12}
          md={1}
          lg={2}
          xl={0}
        >
          <Intime refresh={getList} combineDates={combineDates}         />
        </Grid>
        <Grid
          container
          direction="row"
          justifyContent="center"
          alignItems="center"
          className="forgotswipe2"
          item
          xs={12}
          sm={12}
          md={1}
          lg={2}
          xl={0}
        >
          <Outtime refresh={getList} combineDates={combineDates}       />
        </Grid>
        <Grid
          container
          direction="row"
          justifyContent="center"
          alignItems="center"
          className="forgotswipe3"
    
          item
          xs={12}
          sm={12}
          md={1}
          lg={2}
          xl={0}
        >
          <InOuttime refresh={getList} combineDates={combineDates}  />
        </Grid>
        <Grid
          container
          direction="row"
          justifyContent="center"
          alignItems="center"
          className="forgotswipe4"
          item
          xs={12}
          sm={12}
          md={1}
          lg={2}
          xl={0}
        >
          <ODD refresh={getList} combineDates={combineDates}        />
        </Grid>
      </Grid>

      <Grid
        container
        direction="row"
        justifyContent="center"
        alignItems="center"
      >
        <Box
          sx={{
            height: 540,
            width: "90%",
            position: "relative",
            top: "160px",
            "& .super-app-theme--header": {
              backgroundColor: "#20ad96",
            },
          }}
        >
          <DataGrid
            rows={data}
            columns={columns}
            pageSize={6}
            rowsPerPageOptions={[1]}
            components={{ Toolbar: GridToolbar }}
            disableDensitySelector
          />
        </Box>
      </Grid>
    </div>
  );
}

const mapStateToProps = (state) => {
  return {
    user: state.user,
  };
};

export default connect(mapStateToProps)(Swipe);
