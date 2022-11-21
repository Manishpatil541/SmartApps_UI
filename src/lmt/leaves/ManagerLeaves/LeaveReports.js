import React, { useState, useEffect, useContext } from "react";
import { TextField, Box, Button, Select, InputLabel } from "@mui/material";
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
import FormControl from '@mui/material/FormControl';
import MenuItem from '@mui/material/MenuItem';
import { connect } from "react-redux";
const initialValues =
{
  leaveType: '',

};
const leaveService = new LeaveService();
  function Leavereports({user}) {
  const [mleavedetails, setMLeavedetails] = useState([]);
  const [Approved, setApproved] = useState("Approved");
  const [Rejeted, setRejected] = useState("Rejected");
  const toast = useContext(ToastContext);
  const [searchField, setSearchField] = useState("");
  const [manager_comment, setcomment] = useState("");
  const [Leavedetails, setLeaveDetails] = useState([]);
  const [formValues, setFormValues] = useState(initialValues);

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

  function getList() {
    leaveService
      .getmanagerleaves(`api/leave_application/leave-history/?employee_name__reports_to=${user}`)
      .then((res) => setMLeavedetails(res))
      .catch((err) => console.error(err));
  }

  useEffect(() => {
    getList();
  }, []);

  useEffect(() => {
    leaveService
      .getLeaveDetails(`api/leave_application/leave-availability/?employee_name__reports_to=${user}`)
      .then((res) => setLeaveDetails(res))
      .catch((err) => console.error(err));
  }, []);

 
  //const result = mleavedetails.filter((data) => data.leave_status.startsWith(formValues.leaveType) && data.employee_name_id.startsWith(searchField))

  const leaveDetailsData = mleavedetails.map((d) => {
    let total =
      (new Date(d.to_date) - new Date(d.from_date)) / (3600 * 24 * 1000) + 1;
    return {
      ...d,
      total: total,
      leavess: leavess,

    };
  });

  const handleFormValues = (e) => {
    setFormValues({
      ...formValues,
      [e.target.name]: e.target.value
    })
  }
  const columns = [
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
      field: "to_date",
      headerName: "To Date",
      width: 220,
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
      width: 280,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{" Leave Requested By"}</strong>
      ),
    },
    {
      field: "employee_name_id",
      headerName: "Employee Id",
      width: 210,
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
      headerName: "Total Leaves",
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
      width: 190,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{"User Comment"}</strong>
      ),
    },
    {
      field: "leavess",
      headerName: " Leave Avail",
      width: 220,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{"Leave Avail"}</strong>
      ),

      renderCell: (params) => {

        const leave = params.row.leave_type;

        if (leave === "Earned leave") {
          Leavedetails.filter((leaves) => {
            if (leaves.leave_type_leave === leave) {
              leavess = leaves.available_leaves;
            }
          })
          return leavess;
        }
        if (leave === "Casual leave") {
          Leavedetails.filter((leaves) => {
            if (leaves.leave_type_leave === leave) {
              leavess = leaves.available_leaves;
            }
          })
          return leavess;
        }
        if (leave === "optional leave") {
          Leavedetails.filter((leaves) => {
            if (leaves.leave_type_leave === leave) {
              leavess = leaves.available_leaves;
            }
          })
          return leavess;
        }
      }
    },

  ];

  return (
    <div>
      <TextField
        value={searchField}
        onChange={(e) => setSearchField(e.target.value)}
        placeholder="Enter employee Id/Name" />

      <FormControl sx={{ m: 1, minWidth: 170, }} size="small" >
        <InputLabel>Status</InputLabel>
        <Select name="leaveType" value={formValues.leaveType} onChange={handleFormValues} sx={{ height: "50px", bottom: "4px" }}>
          {options.leave_status.choices.map((name) => (
            <MenuItem key={name.value} value={name.display_name}>
              {name.display_name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      <Box
        sx={{
          height: 500,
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
          components={{ Toolbar: GridToolbar }}
        // checkboxSelection
        />
      </Box>
    </div>
  );
}
const mapStateToProps = (state) => {
  return {
    user: state.user.id,
  };
};

export default connect(mapStateToProps)(Leavereports);