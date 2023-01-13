import React, { useState, useEffect, useContext } from "react";
import { TextField, Box, Button, Select, InputLabel, Grid } from "@mui/material";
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
import { DesktopDatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import moment from "moment";
import styles from "../../Compoff/ManagerCompoff.module.css";
const initialValues =
{
  leaveType: '',
  fromDate: null,
  toDate: null,
  searchField: "",
  employee: ""

};
const leaveService = new LeaveService();
function Leavereports({ user }) {
  const [mleavedetails, setMLeavedetails] = useState([]);
  const [Approved, setApproved] = useState("Approved");
  const [Rejeted, setRejected] = useState("Rejected");
  const toast = useContext(ToastContext);
  const [manager_comment, setcomment] = useState("");
  const [leavesAvailable, setLeavesAvailable] = useState([]);
  const [formValues, setFormValues] = useState(initialValues);
  const [profileDetails, setProfileDetails] = useState([]);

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

  let fromDateConvert = moment(formValues.fromDate).format("YYYY-MM-DD")
  let toDateConvert = moment(formValues.toDate).format("YYYY-MM-DD")

  if (formValues.fromDate === null) {
    fromDateConvert = ""
  }
  if (formValues.toDate === null) {
    toDateConvert = ""
  }

  useEffect(() => {
    if (user.role === "HR Admin" || user.role === "CEO") {
      user && leaveService
        .getProfileDetails(`api/profile/`)
        .then((res) => setProfileDetails(res))
        .catch((err) => console.error(err));

    }
    else {
      user && leaveService
        .getProfileDetails(`api/profile/?reports_to=${user.id}`)
        .then((res) => setProfileDetails(res))
        .catch((err) => console.error(err));

    }

  }, [])
  const a = profileDetails.filter((d) => d.username === formValues.employee)

  const id = a.map((d) => {
    return d.id
  })

  function getList() {
    if (user.role === "HR Admin" || user.role === "CEO") {
      user && leaveService
        .getmanagerleaves(`api/leave_application/leave-history/?leave_status=${formValues.leaveType}&from_date__gte=${fromDateConvert}&to_date__lte=${toDateConvert}&employee_name=${id}`)
        .then((res) => setMLeavedetails(res))
        .catch((err) => console.error(err));
    }
    else {
      user && leaveService
        .getmanagerleaves(`api/leave_application/leave-history/?leave_status=${formValues.leaveType}&from_date__gte=${fromDateConvert}&to_date__lte=${toDateConvert}&employee_name__reports_to=${user.id}&employee_name=${id}`)
        .then((res) => setMLeavedetails(res))
        .catch((err) => console.error(err));
    }
  }

  useEffect(() => {
    getList();
  }, [formValues]);

  useEffect(() => {
    user && leaveService
      .getLeaveDetails(`api/leave_application/leave-availability/?leave_status=${formValues.leaveType}&from_date__gte=${fromDateConvert}&to_date__lte=${toDateConvert}&employee_name__reports_to=${user.id}&employee_name=${id}`)
      .then((res) => setLeavesAvailable(res))
      .catch((err) => console.error(err));
  }, [formValues]);

  const leaveDetailsData = mleavedetails.map((d) => {
    return {
      ...d,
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
      field: "employee_name",
      headerName: "Employee Name",
      width: 210,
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
      field: "leave_type_name",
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
      field: "total_leaves",
      headerName: "Total Leaves",
      width: 190,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{"Total Leaves"}</strong>
      ),
    },
    {
      field: "comment",
      headerName: "User Comment",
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
        <strong className={classes.tablehead}>{"Leaves Availlable"}</strong>
      ),

      renderCell: (params) => {

        const leave = params.row.leave_type_name;
        if (leave === "Earned leave") {
          leavesAvailable.filter((leaves) => {
            if (leaves.leave_type_leave === leave) {
              leavess = leaves.available_leaves;
            }
          })
          return leavess;
        }
        if (leave === "Casual leave") {
          leavesAvailable.filter((leaves) => {
            if (leaves.leave_type_leave === leave) {
              leavess = leaves.available_leaves;
            }
          })
          return leavess;
        }
        if (leave === "optional leave") {
          leavesAvailable.filter((leaves) => {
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
      {/* <div className={styles.boxShadow}> */}
      <Grid container direction="row" justifyContent="center" alignItems="center" >
        <Grid item xs={6} xl={1.5}>
          <FormControl sx={{ m: 0.5, minWidth: 170, }}   >
            <InputLabel>Select Employee</InputLabel>
            <Select name="employee" value={formValues.employee} onChange={handleFormValues} label="Select Employee" sx={{ height: "56px", bottom: "4px" }}>
              {profileDetails.map((name) => (
                <MenuItem key={name.id} value={name.username}>
                  {name.username}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={6} xl={1.5}>
          <FormControl sx={{ ml: 1.6, minWidth: 170, }}   >
            <InputLabel>Status</InputLabel>
            <Select name="leaveType" value={formValues.leaveType} onChange={handleFormValues} label="Status" sx={{ height: "56px", position: "relative", bottom: "4px", }}>
              {options.leave_status.choices.map((name) => (
                <MenuItem key={name.value} value={name.display_name}>
                  {name.display_name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={6} xl={1.5}>
          <FormControl sx={{ mt: 1, ml: 2, minWidth: 170, }}   >
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DesktopDatePicker
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                label="From Date"
                value={formValues.fromDate}
                onChange={value =>
                  handleFormValues({
                    target: { name: "fromDate", value: value }
                  })
                }
                renderInput={params => <TextField style={{ position: "relative", bottom: "8px", left: "6px" }} {...params} />}
              />

            </LocalizationProvider>
          </FormControl>
        </Grid>
        <Grid item xs={6} xl={1.5}>
          <FormControl sx={{ mt: 1, ml: 3, minWidth: 170, }}   >
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DesktopDatePicker
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                label="To Date"
                value={formValues.toDate}
                onChange={value =>
                  handleFormValues({
                    target: { name: "toDate", value: value }
                  })
                }
                renderInput={params => <TextField style={{ position: "relative", bottom: "8px", left: "6px" }}{...params} />}
              />

            </LocalizationProvider>
          </FormControl>
        </Grid>
      </Grid>

      {/* </div> */}
      < Box
        sx={{
          height: 500,
          width: "100%",
          position: "relative",
          top: "20px",
          "& .super-app-theme--header": {
            backgroundColor: "#20ad96",
          },
        }
        }
      >
        <DataGrid
          rows={leaveDetailsData}
          columns={columns}
          pageSize={10}
          rowsPerPageOptions={[5]}
          components={{ Toolbar: GridToolbar }}
          // checkboxSelection
          disableDensitySelector
        />
      </Box >
    </div >
  );
}
const mapStateToProps = (state) => {
  return {
    user: state.user,
  };
};

export default connect(mapStateToProps)(Leavereports);