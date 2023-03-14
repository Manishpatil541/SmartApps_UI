import React, { useState, useEffect } from "react";
import CompoffService from "../CompoffService";
import Availcompoff from "./AvailCompoff";
import { Box, Chip, Grid } from "@mui/material";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import { connect } from "react-redux";

const compoffservice = new CompoffService();

function Compoffavailability({ refreshCompoffavailability, user }) {
  const [compOffDetails, setCompoffDetails] = useState([]);

  useEffect(() => {
    getList();
  }, []);

  function getList() {
    user &&
      compoffservice
        .getCompoffavailabelDetails(
          `api/comp_off/compoff_availability/?employee=${user.id}`
        )
        .then((res) => setCompoffDetails(res))
        .catch((err) => console.error(err));
  }

  const data = compOffDetails.map((compOffDetail) => {
    return {
      ...compOffDetail,
      leavetype: "Compoff",
    };
  });
  const columns = [
    {
      field: "leavetype",
      width: 300,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => <strong>{"Leave Type"}</strong>,
    },
    {
      field: "availed_compoff",
      width: 300,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => <strong>{"Availed Compoffs"}</strong>,
    },
    {
      field: "available_compoff",
      width: 300,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => <strong>{"Available Compoffs"}</strong>,
    },
    {
      field: "requested_compoff",
      width: 300,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => <strong>{"Requested Compoffs"}</strong>,
    },
    {
      field: "collapsed_compoff",
      width: 352,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => <strong>{"Collapsed Compoffs"}</strong>,
    },
  ];

  return (
    <>
      <Grid
        container
        direction="row"
        justifyContent="center"
        alignItems="center"
      >
        <Box
          sx={{
            height: 400,
            width: "83%",
            position: "relative",
            top: "78px",
            "& .super-app-theme--header": {
              backgroundColor: "#20ad96",
            },
          }}
        >
          <DataGrid
            rows={data}
            columns={columns}
            components={{ Toolbar: GridToolbar }}
            rowsPerPageOptions={[]}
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

export default connect(mapStateToProps)(Compoffavailability);
