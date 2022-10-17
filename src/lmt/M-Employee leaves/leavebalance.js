import React, { useState } from "react";
import Box from "@mui/material/Box";
import { styled } from "@mui/material/styles";
import Paper from "@mui/material/Paper";
import LeaveService from "../leaves/leaveservice";

import {
  DataGrid,
  GridToolbar,
  GridToolbarContainer,
  GridToolbarQuickFilter,
} from "@mui/x-data-grid";

const leaveService = new LeaveService();
export default function Leavebalance() {
  const [age, setAge] = React.useState("");
  const [Leavedetails, setLeaveDetails] = React.useState([]);
  const [enable, setEnable] = React.useState(false);

  React.useEffect(() => {
    leaveService
      .getLeaveDetails("api/leave_application/leave-history/")
      .then((res) => setLeaveDetails(res))
      .catch((err) => console.error(err));
  }, []);

  const handleChange1 = (event) => {
    setAge(event.target.value);
  };

  const Item = styled(Paper)(({ theme }) => ({
    backgroundColor: theme.palette.mode === "dark" ? "#1A2027" : "#fff",
    ...theme.typography.body2,
    padding: theme.spacing(1),
    textAlign: "center",
    color: theme.palette.text.secondary,
  }));

  function CustomToolbar() {
    return (
      <GridToolbarContainer>
        <GridToolbarQuickFilter
          placeholder="Search"
          style={{ position: "relative", bottom: "80px" }}
        />

        <GridToolbar style={{ position: "relative", right: "220px" }} />
      </GridToolbarContainer>
    );
  }
  return (
    <div>
      <Box
        sx={{
          height: 400,
          width: "100%",
          position: "relative",
          top: "90px",
        }}
      >
        <DataGrid
          rows={Leavedetails}
          columns={columns}
          pageSize={10}
          rowsPerPageOptions={[5]}
          components={{ Toolbar: CustomToolbar }}
        />
      </Box>
    </div>
  );
}
const columns = [
  {
    field: "from_date",
    headerName: "   From Date",
    width: 280,
    headerAlign: "center",
    align: "center",
  },
  {
    field: "to_date",
    headerName: "To Date",
    width: 190,
    headerAlign: "center",
    align: "center",
  },
  {
    field: "employee_name",
    headerName: " Leave Requested By",
    width: 190,
    headerAlign: "center",
    align: "center",
  },
  {
    field: "id",
    headerName: "Employee Id",
    width: 120,
    headerAlign: "center",
    align: "center",
  },
  {
    field: "leave_type",
    headerName: " Leave Type",
    width: 190,
    headerAlign: "center",
    align: "center",
  },
  {
    field: "3",
    headerName: " Leave Avail",
    width: 190,
    headerAlign: "center",
    align: "center",
  },
];
