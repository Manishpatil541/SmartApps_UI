import React from "react";
import { useState } from "react";
import { styled } from "@mui/material/styles";
import Paper from "@mui/material/Paper";
import Box from "@mui/material/Box";
import LeaveService from "../leaves/leaveservice";
import {
  DataGrid,
  GridToolbar,
  GridToolbarContainer,
  GridToolbarQuickFilter,
} from "@mui/x-data-grid";
import classes from '../home/Home.module.css'

const leaveService = new LeaveService();
export default function Leavereports() {
  const [mleavedetails, setMLeavedetails] = React.useState([]);
  const [options, setOptions] = useState({
    leave_status: { choices: [] },
    leave_type: { choices: [] },
  });

  const getOptions = () => {
    leaveService
      .getLeaveOptions()
      .then((data) => {
        setOptions(data.options);
      })
      .catch((_) => "There was an error fetching data");
  };

  React.useEffect(() => {
    getOptions();
  }, []);

  function getList() {
    leaveService
      .getmanagerleaves("api/leave_application/leave-history/")
      .then((res) => setMLeavedetails(res))
      .catch((err) => console.error(err));
  }

  React.useEffect(() => {
    getList();
  }, []);
  const leaveDetailsData = React.useMemo(() => {
    return mleavedetails.map((d) => {
      let total =
        (new Date(d.to_date) - new Date(d.from_date)) / (3600 * 24 * 1000) + 1;

      if (d.leave === "Halfday_Leave") {
        total = 0.5;
      }
      return {
        ...d,
        total: total,
      };
    });
  }, [mleavedetails]);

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
          "& .super-app-theme--header": {
            backgroundColor: "#20ad96",
          },
        }}
      >
        <DataGrid
          rows={leaveDetailsData}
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
    headerClassName: "super-app-theme--header",
    renderHeader: (params) => (
      <strong className={classes.tablehead}>{"From Date"}</strong>
    ),
  },
  {
    field: "to_date",
    headerName: "To Date",
    width: 190,
    headerAlign: "center",
    align: "center",
    headerClassName: "super-app-theme--header",
    renderHeader: (params) => (
      <strong className={classes.tablehead}>{"To Date"}</strong>
    ),
  },

  {
    field: "employee_name",
    headerName: " Leave Requested By",
    width: 230,
    headerAlign: "center",
    align: "center",
    headerClassName: "super-app-theme--header",
    renderHeader: (params) => (
      <strong className={classes.tablehead}>{"Leave Requested By"}</strong>
    ),
  },
  {
    field: "id",
    headerName: "Employee Id",
    width: 220,
    headerAlign: "center",
    align: "center",
    headerClassName: "super-app-theme--header",
    renderHeader: (params) => (
      <strong className={classes.tablehead}>{"Employee Id"}</strong>
    ),
  },
  {
    field: "leave_type",
    headerName: " Leave Type",
    width: 190,
    headerAlign: "center",
    align: "center",
    headerClassName: "super-app-theme--header",
    renderHeader: (params) => (
      <strong className={classes.tablehead}>{"Leave Type"}</strong>
    ),
  },

  {
    field: "leave_status",
    headerName: " Leave Status",
    width: 190,
    headerAlign: "center",
    align: "center",
    headerClassName: "super-app-theme--header",
    renderHeader: (params) => (
      <strong className={classes.tablehead}>{"Leave Status"}</strong>
    ),
  },
  {
    field: "total",
    headerName: "Total",
    width: 190,
    headerAlign: "center",
    align: "center",
    headerClassName: "super-app-theme--header",
    renderHeader: (params) => (
      <strong className={classes.tablehead}>{"Total"}</strong>
    ),
  },
  {
    field: "comment",
    headerName: "user Comment",
    width: 230,
    headerAlign: "center",
    align: "center",
    headerClassName: "super-app-theme--header",
    renderHeader: (params) => (
      <strong className={classes.tablehead}>{"user Comment"}</strong>
    ),
  },
  {
    field: "3",
    headerName: " Leave Avail",
    width: 250,
    headerAlign: "center",
    align: "center",
    headerClassName: "super-app-theme--header",
    renderHeader: (params) => (
      <strong className={classes.tablehead}>{"Leave Avail"}</strong>
    ),
  },
];

{
  /* <Button  variant="outlined"  style={{borderColor:"green",position:"relative",top:"100px ",left:"340px"}}>Approve Selected</Button>
    <Button  variant="outlined" style={{borderColor:"blue",position:"relative",top:" 100px",left:"360px"}}   >Reject Selected</Button>
    <Button  variant="outlined" style={{borderColor:"red",position:"relative",top:" 100px",left:"380px"}  } >Select All</Button> */
}
