import React, { useState, useEffect } from "react";
import LeaveService from '../lmtservices'
import Box from '@mui/material/Box';
import { DataGrid, GridToolbar, } from '@mui/x-data-grid';
import Chip from '@mui/material/Chip';
import CompoffService from "./compoffservice";
import Availcompoff from "./availcompoff";
const compoffservice = new CompoffService();
export default function Compoffavailability({ refreshCompoffavailability }) {
  const [compOffDetails, setCompoffDetails] = useState([]);
  const leavetype = "Compoff";

  useEffect(() => {
    getList();
  }, []);

  function getList() {
    compoffservice
      .getCompoffavailabelDetails()
      .then((res) => setCompoffDetails(res))
      .catch((err) => console.error(err));

  }

  const data = compOffDetails.map((compOffDetail) => {
    let d = new Date(compOffDetail.from_date);
    d.setMonth(d.getMonth() + 3);
    let cc = JSON.stringify(d);
    const date_of_expiry = cc.substr(1, 10);
    const date = new Date(compOffDetail.from_date);
    const date1 = new Date(compOffDetail.to_date);
    const totalseconds = Math.abs(date1 - date) / 1000;
    const total_leaves = Math.floor(totalseconds / (60 * 60 * 24)) + 1;
    const leavesavailable = compOffDetail.available_compoff - compOffDetail.requested_compoff

    return {

      ...compOffDetail,
      leavetype: leavetype,
      available_compoff: leavesavailable

    }
  });

  return (
    <div>

      <Chip label=" Compoff Availability" variant="outlined" style={{
        marginLeft: "40%", width: "270px",
        marginBottom: "10px", fontSize: "20px", fontWeight: "600"
      }} />
      <>
        < Box sx={{ height: 400, width: '100%', position: "relative", top: "78px" }}>

          <DataGrid
            rows={data}
            columns={columns}
            pageSize={10}
            rowsPerPageOptions={[5]}
            components={{ Toolbar: GridToolbar }}

          />

        </Box>
      </>

    </div>
  );
}
const columns = [
  {
    field: 'id',
    headerName: 'ID',
    width: 100,
    headerAlign: 'center',
    align: 'center',

  },

  {
    field: 'leavetype',
    headerName: 'Leave Type',
    width: 220,
    headerAlign: 'center',
    align: 'center',

  },
  {
    field: 'availed_compoff',
    headerName: 'Availed Compoffs',
    width: 220,
    headerAlign: 'center',
    align: 'center',

  },
  {
    field: 'available_compoff',
    headerName: 'Available Compoffs',
    width: 220,
    headerAlign: 'center',
    align: 'center',

  },
  {
    field: 'requested_compoff',
    headerName: 'Requested Compoffs',
    width: 220,
    headerAlign: 'center',
    align: 'center',

  },
  {
    field: 'collapsed_compoff',
    headerName: 'Collapsed Compoffs',
    width: 220,
    headerAlign: 'center',
    align: 'center',
  },
];
