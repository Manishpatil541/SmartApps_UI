import React, { useState, useEffect, useContext } from "react";
import { TextField, Box, Button, InputLabel, Chip, Grid, Tooltip, Alert } from "@mui/material";
import LeaveService from "../leaveservice";
import { ToastContext } from "../../../providers/ToastProvider";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import classes from "../../home/Home.module.css";
import FormControl from "@mui/material/FormControl";
import MenuItem from "@mui/material/MenuItem";
import { Select } from "@mui/material";
import { connect } from "react-redux";
import { DesktopDatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import moment from "moment";
import CircularProgress from '@mui/material/CircularProgress';
import NotificationsIcon from '@mui/icons-material/Notifications';

const initialValues = {
  leaveType: "",
  fromDate: null,
  toDate: null,
  searchField: "",
  employee: "",
};
const leaveService = new LeaveService();
function Approvalleave({ user }) {
  const [mleavedetails, setMLeavedetails] = useState([]);
  const [Approved, setApproved] = useState("Approved");
  const [Rejeted, setRejected] = useState("Rejected");
  const toast = useContext(ToastContext);
  const [manager_comment, setcomment] = useState("");
  const [Leavedetails, setLeaveDetails] = useState([]);
  const [profileDetails, setProfileDetails] = useState([]);
  const [formValues, setFormValues] = useState(initialValues);
  const [loading, setLoading] = useState(true);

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

  let fromDateConvert = moment(formValues.fromDate).format("YYYY-MM-DD");
  let toDateConvert = moment(formValues.toDate).format("YYYY-MM-DD");

  if (formValues.fromDate === null) {
    fromDateConvert = "";
  }
  if (formValues.toDate === null) {
    toDateConvert = "";
  }

 
  let count = 0;
  const total = mleavedetails.map((d) => {
    if (d.leave_status === "Requested") {
      count++;
    }
  })
 
 
  function getList() {
    if (user.role === "HR Admin" || user.role === "CEO") {
      user &&
        leaveService
          .getmanagerleaves(
            `api/leave_application/leave-history/?leave_status=${formValues.leaveType}&from_date__gte=${fromDateConvert}&to_date__lte=${toDateConvert}&employee_name=${id}`
          )
          .then((res) => setMLeavedetails(res))
          .catch((err) => console.error(err));
    }
    else if(user.role === "Technical Manager" ) {
      user &&
        leaveService
          .getmanagerleaves(
            `api/leave_application/leave-history/?leave_status=${formValues.leaveType}&from_date__gte=${fromDateConvert}&to_date__lte=${toDateConvert}&employee_name__reports_to=${user.id}&employee_name=${id}`
          )
          .then((res) => setMLeavedetails(res))
          .catch((err) => console.error(err));
    }
  }
  useEffect(() => {
    if (user.role === "HR Admin" || user.role === "CEO") {
      user &&
        leaveService
          .getProfileDetails(`api/profile/`)
          .then((res) => setProfileDetails(res))
          .catch((err) => console.error(err));
    }
    else {
      user &&
        leaveService
          .getProfileDetails(`api/profile/?reports_to=${user.id}`)
          .then((res) => setProfileDetails(res))
          .catch((err) => console.error(err));
    }
  }, []);


  const a = profileDetails.filter((d) => d.username === formValues.employee);
  const id = a.map((d) => {
    return d.id;
  });

  useEffect(() => {
    getList();
  }, [formValues]);


  useEffect(() => {
    if (user.role === "CEO" || user.role === "HR Admin") {
      user &&
        leaveService
          .getLeaveDetails(
            `api/leave_application/leave-availability/?leave_status=${formValues.leaveType}&from_date__gte=${fromDateConvert}&to_date__lte=${toDateConvert}&employee_name=${id}`
          )
          .then((res) => setLeaveDetails(res))
          .catch((err) => console.error(err));
    }
    else {
      user &&
        leaveService
          .getLeaveDetails(
            `api/leave_application/leave-availability/?leave_status=${formValues.leaveType}&from_date__gte=${fromDateConvert}&to_date__lte=${toDateConvert}&employee_name__reports_to=${user.id}&employee_name=${id}`
          )
          .then((res) => setLeaveDetails(res))
          .catch((err) => console.error(err));
    }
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
      [e.target.name]: e.target.value,
    });
  };
  const patchLeaveApprovalApprove = (id) => {
    setLoading(false)

    if (!manager_comment) {
      toast.showError("Please Enter the comment")
      setLoading(true)
    }
    else {
      const data = {
        manager_comment: manager_comment,
      };

      leaveService
        .patchManagerLeavecomment(id, data, "approve_leave")
        .then((_) => {
          setLoading(true)
          setcomment("");
          getList();
          toast.showSuccess("Approved Successfull");
        });
    };
  };

  const patchLeaveApprovalRejecet = (id) => {
    setLoading(false)

    if (!manager_comment) {
      toast.showError("Please Enter the comment")
      setLoading(true)
    }
    else {
      const data = {
        manager_comment: manager_comment,
      };

      leaveService
        .patchManagerLeavecomment(id, data, "reject_leave")
        .then((_) => {
          setLoading(false)
          setcomment("");
          getList();
          toast.showError("Rejeted Succssfull");
        });
    };
  };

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
      field: "available_leaves",
      headerName: " Leave Avail",
      width: 220,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{"Leaves Available"}</strong>
      ),

      renderCell: (params) => {
        const leave = params.row.leave_type_name;
        if (leave === "Earned Leave") {
          Leavedetails.filter((leaves) => {
            if (leaves.leave_type_leave === leave) {
              leavess = leaves.available_leaves;
            }
          });
          return leavess;
        }
        if (leave === "Casual Leave") {
          Leavedetails.filter((leaves) => {
            if (leaves.leave_type_leave === leave) {
              leavess = leaves.available_leaves;
            }
          });
          return leavess;
        }
        if (leave === "optional Leave") {
          Leavedetails.filter((leaves) => {
            if (leaves.leave_type_leave === leave) {
              leavess = leaves.available_leaves;
            }
          });
          return leavess;
        }
      },
    },
    {
      field: "manager_comment",
      headerName: "Manager Comment",
      width: 220,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{"Manager Comment"}</strong>
      ),
      renderCell: (cellvalues) => {
        const status = cellvalues.row.leave_status;
        if (status === "Requested") {
          return (
            <TextField
              sx={{
                "& legend": { display: "none" },
                "& fieldset": { top: 0 },
              }}
              size="small"
              onChange={(e) => setcomment(e.target.value)}
              onKeyDown={e => e.stopPropagation()}
            />
          );
        }
      },
    },
    {
      field: "Action",
      headerName: " Action",
      width: 210,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{"Action"}</strong>
      ),
      renderCell: (cellvalues) => {
        const value = cellvalues.row.leave_status;
        const id = cellvalues.row.id;


        if (value === "Requested") {
          return (
            <>
              <Button
                onClick={() => patchLeaveApprovalApprove(id)}
                sx={{ position: "relative", right: "5px" }}
                value={Approved}
                variant="contained"
                color="success"
                size="small"
              >
                Approve
              </Button>
              <Button
                onClick={() => patchLeaveApprovalRejecet(id)}
                value={Rejeted}
                variant="contained"
                color="error"
                size="small"
              >
                Reject
              </Button>
            </>
          );
        }
        if (value === "Approved") {
          return (
            <Chip
              label="Approved "
              variant="outlined"
              sx={{ border: "1px solid green", color: "green" }}
            />
          );
        }

        if (value === "Rejected") {
          return (
            <Chip
              label="Rejected"
              variant="outlined"
              sx={{ border: "1px solid red", color: "red" }}
            />
          );
        }
        if (value === "Cancelled") {
          return (
            <Chip
              label="Cancelled"
              variant="outlined"
              sx={{ border: "1px solid red", color: "red" }}
            />
          );
        }
      },

    },

  ];
 
  return (
    <div style={{ position: "relative", top: "40px" }}>

      {count >=1  && <Alert severity="error"   sx={{width:"400px",fontSize:"18px"}}>{` Number of Leaves requested pending ${count}`}
      </Alert>
      }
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
        <Grid item xs={6} xl={2}>
          <FormControl sx={{ mt: 1, minWidth: 170 }}>
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DesktopDatePicker
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                label="From Date"
                value={formValues.fromDate}
                onChange={(value) =>
                  handleFormValues({
                    target: { name: "fromDate", value: value },
                  })
                }
                renderInput={(params) => (
                  <TextField
                    style={{ position: "relative", bottom: "8px", left: "6px" }}
                    {...params}
                  />
                )}
              />
            </LocalizationProvider>
          </FormControl>
        </Grid>
        <Grid item xs={6} xl={2}>
          <FormControl sx={{ mt: 1, ml: 1, minWidth: 170 }}>
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DesktopDatePicker
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                label="To Date"
                value={formValues.toDate}
                onChange={(value) =>
                  handleFormValues({
                    target: { name: "toDate", value: value },
                  })
                }
                renderInput={(params) => (
                  <TextField
                    style={{ position: "relative", bottom: "8px", left: "6px" }}
                    {...params}
                  />
                )}
              />
            </LocalizationProvider>
          </FormControl>
        </Grid>
      </Grid>
      {!loading && <> <CircularProgress disableShrink sx={{ position: "relative", left: "760px", top: "10px" }} /> <p style={{ position: "relative", left: "760px", top: "10px" }}>Loading ...</p>  </>}

      <Box
        sx={{
          height: "500px",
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
          rowsPerPageOptions={[5]}
          components={{ Toolbar: GridToolbar }}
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

export default connect(mapStateToProps)(Approvalleave);
