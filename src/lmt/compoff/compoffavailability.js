import React, { useState, useEffect } from "react";
import LeaveService from "../lmtservices";
import Box from "@mui/material/Box";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import Chip from "@mui/material/Chip";
import CompoffService from "./compoffservice";
import Availcompoff from "./availcompoff";
import { auto } from "@popperjs/core";
const compoffservice = new CompoffService();
let total_leaves=0;
export default function Compoffavailability({ refreshCompoffavailability }) {
  const [compOffDetails, setCompoffDetails] = useState([]);
  const [compoffAvalids, setCompoffAvalied] = useState([]);

  useEffect(() => {
    getList();
  }, []);

  function getList() {
    compoffservice
      .getCompoffavailabelDetails()
      .then(res => setCompoffDetails(res))
      .catch(err => console.error(err));
  }

  function getListAvalid() {
    compoffservice
      .getCompoffavaliedlDetails()
      .then(res => setCompoffAvalied(res))
      .catch(err => console.error(err));
  }
  useEffect(() => {
    getListAvalid();
  }, []);

 
  compoffAvalids.map(compoffAvalid => {
    const date = new Date(compoffAvalid.from_date);
    const date1 = new Date(compoffAvalid.to_date);
    const totalseconds = Math.abs(date1 - date) / 1000;
    total_leaves = Math.floor(totalseconds / (60 * 60 * 24)) + 1;
    
    const days = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday"
    ];
    const fromDateDay = days[date.getDay()];
    const toDateDay = days[date1.getDay()];
    if (fromDateDay === "Friday" && toDateDay === "Monday") {
      total_leaves = total_leaves - 2;
      
    }
  });
  
  const data = compOffDetails.map(compOffDetail => {
    const leavesavailable =
      compOffDetail.available_compoff - total_leaves;

    
    return {
      ...compOffDetail,
      leavetype: "Compoff",
      available_compoff: leavesavailable,
      requested_compoff: total_leaves
    };
  });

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
