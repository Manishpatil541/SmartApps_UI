import React, { useState, useEffect, useContext } from "react";
import { TextField, Box, Button } from "@mui/material";
import LeaveService from "../leaveservice";
import { ToastContext } from "../../../providers/ToastProvider";
import {
  DataGrid,
  GridToolbar,
  GridToolbarContainer,
  GridToolbarQuickFilter,
} from "@mui/x-data-grid";
import { availablecontext } from "../EmployeeLeaves/LeaveAvailability";
import classes from '../../home/Home.module.css';
import { connect } from "react-redux";


const leaveService = new LeaveService();
function Leavebalance({ user }) {
  const [mleavedetails, setMLeavedetails] = useState([]);
  const [Approved, setApproved] = useState("Approved");
  const [Rejeted, setRejected] = useState("Rejected");
  const toast = useContext(ToastContext);
  const [searchField, setSearchField] = useState("");
  const [manager_comment, setcomment] = useState("");
  let leavess;
  const [options, setOptions] = useState({
    leave_status: { choices: [] },
  });

  const getOptions = () => {
    leaveService
      .getLeaveOptions()
      .then((data) => {
        setOptions(data.options);
      })
      .catch((_) => "There was an error fetching data");
  };

  useEffect(() => {
    getOptions();
  }, []);
  useEffect(() => {
    user && leaveService
      .getLeaveDetails(`api/leave_application/leave-availability/?employee_name__reports_to=${user.id}`)
      .then((res) => setMLeavedetails(res))
      .catch((err) => console.error(err));
  }, []);

  let result = "0";
  result = mleavedetails.filter((data) => data.employee_name_user.startsWith(searchField) || data.employee_name == searchField)

  const leaveDetailsData = result.map((d) => {
    let total =
      (new Date(d.to_date) - new Date(d.from_date)) / (3600 * 24 * 1000) + 1;

    let from_date = " ", todate = " ";

    console.log(from_date)
    if (d.leave_type_leave === "Earned leave" || d.leave_type_leave === "Casual leave") {
       from_date = d.financial_year_year;
      from_date = from_date.substr(0, 10)
      todate = d.financial_year_year;
      todate = todate.substr(13, 20)
    }
    if (d.leave_type_leave === "optional leave") {
      from_date = d.financial_year_year;
      from_date = from_date.substr(0, 10)
      todate = d.financial_year_year;
      todate = todate.substr(13, 20)
    }

    return {
      ...d,
      total: total,
      leavess: leavess,
      from_date: from_date,
      todate: todate,

    };
  });

  const columns = [

    {
      field: "employee_name",
      width: 280,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{" Employee ID"}</strong>
      ),
    },
    {
      field: "employee_name_user",
      width: 300,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{"Employee Name"}</strong>
      ),
    },
    {
      field: "from_date",
      width: 280,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{"From Date"}</strong>
      ),
    },
    {
      field: "todate",
      width: 220,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{"To Date"}</strong>
      ),
    },

    {
      field: "leave_type_leave",
      width: 290,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{"Leave Type"}</strong>
      ),
    },

    {
      field: "available_leaves",
      width: 180,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{"Leaves Available"}</strong>
      ),
    },
  ];

  return (
    <div>
      <TextField autoFocus={true} sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}
        value={searchField}
        onChange={(e) => setSearchField(e.target.value)}
        placeholder="Enter employee Id/Name" />
      <Box
        sx={{
          height: 460,
          width: "100%",
          position: "relative",
          top: "20px",
          "& .super-app-theme--header": {
            backgroundColor: "#20ad96",
          },
        }}
      >
        <DataGrid
          rows={leaveDetailsData}
          columns={columns}
          pageSize={10}
          rowsPerPageOptions={[10]}
          components={{ Toolbar: GridToolbar }}
        // checkboxSelection
        disableDensitySelector
        />
      </Box>
    </div>
  );
}
const mapStateToProps = (state) => {
  return {
    user: state.user,
  };
};

export default connect(mapStateToProps)(Leavebalance);