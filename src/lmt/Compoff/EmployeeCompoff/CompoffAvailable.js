import React, { useState, useEffect } from "react";
import CompoffService from "../CompoffService";
import Availcompoff from "./AvailCompoff";
import { Box, Chip } from "@mui/material";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import { connect } from "react-redux";

const compoffservice = new CompoffService();

function Compoffavailability({ refreshCompoffavailability, user }) {
  const [compOffDetails, setCompoffDetails] = useState([]);

  useEffect(() => {
    getList();
  }, []);

  function getList() {
    user && compoffservice
      .getCompoffavailabelDetails(`api/comp_off/compoff_availability/?employee=${user.id}`)
      .then(res => setCompoffDetails(res))
      .catch(err => console.error(err));
  }

  const data = compOffDetails.map(compOffDetail => {
    return {
      ...compOffDetail,
      leavetype: "Compoff"
    };
  });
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
      field: "leavetype",
      headerName: "Leave Type",
      width: 300,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
    },
    {
      field: "availed_compoff",
      headerName: "Availed Compoffs",
      width: 300,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
    },
    {
      field: "available_compoff",
      headerName: "Available Compoffs",
      width: 300,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
    },
    {
      field: "requested_compoff",
      headerName: "Requested Compoffs",
      width: 300,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
    },
    {
      field: "collapsed_compoff",
      headerName: "Collapsed Compoffs",
      width: 250,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
    }
  ];

  return (
    <div>
      <Chip
        label=" Compoff Availability"
        variant="outlined"
        style={{
          marginLeft: "40%",
          width: "270px",
          marginBottom: "10px",
          fontSize: "20px",
          fontWeight: "600"
        }}
      />
      <>
        <Box
          sx={{
            height: 400, width: "100%", position: "relative", top: "78px",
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
          />
        </Box>
      </>
    </div>
  );
}
const mapStateToProps = (state) => {
  return {
    user: state.user,
  };
};

export default connect(mapStateToProps)(Compoffavailability);
