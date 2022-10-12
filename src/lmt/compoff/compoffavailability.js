import React, { useState, useEffect } from "react";
import CompoffService from "./compoffservice";
import Availcompoff from "./availcompoff";
import {Box,Chip} from "@mui/material/";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";

const compoffservice = new CompoffService();
let total_leaves = 0;
export default function Compoffavailability({ refreshCompoffavailability }) {
  const [compOffDetails, setCompoffDetails] = useState([]);

  useEffect(() => {
    getList();
  }, []);

  function getList() {
    compoffservice
      .getCompoffavailabelDetails()
      .then(res => setCompoffDetails(res))
      .catch(err => console.error(err));
  }

  const data = compOffDetails.map(compOffDetail => {
    const leavesavailable =
      compOffDetail.available_compoff - compOffDetail.requested_compoff;

    return {
      ...compOffDetail,
      leavetype: "Compoff",
      available_compoff:leavesavailable
    };
  });
  const columns = [
    {
      field: "id",
      headerName: "ID",
      width: 100,
      headerAlign: "center",
      align: "center"
    },
  
    {
      field: "leavetype",
      headerName: "Leave Type",
      width: 220,
      headerAlign: "center",
      align: "center"
    },
    {
      field: "availed_compoff",
      headerName: "Availed Compoffs",
      width: 200,
      headerAlign: "center",
      align: "center"
    },
    {
      field: "available_compoff",
      headerName: "Available Compoffs",
      width: 200,
      headerAlign: "center",
      align: "center"
    },
    {
      field: "requested_compoff",
      headerName: "Requested Compoffs",
      width: 220,
      headerAlign: "center",
      align: "center"
    },
    {
      field: "collapsed_compoff",
      headerName: "Collapsed Compoffs",
      width: 220,
      headerAlign: "center",
      align: "center"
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
          sx={{ height: 400, width: "100%", position: "relative", top: "78px" }}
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
 