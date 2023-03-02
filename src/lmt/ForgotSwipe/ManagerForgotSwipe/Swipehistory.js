import React, { useState, useEffect, useContext } from "react";
import ForgotSwipeSevice from "../ForgotSwipeSevice";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import { TextField, Chip, FormControl, InputLabel, Select, MenuItem, Grid } from "@mui/material";
import { Box, Button } from "@mui/material";
import { ToastContext } from "../../../providers/ToastProvider";
import { connect } from "react-redux";
import { DesktopDatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import moment from "moment";
import CircularProgress from '@mui/material/CircularProgress';

const ForgotSwipeSevices = new ForgotSwipeSevice();
const initialValues =
{
  leaveType: '',
  fromDate: null,
  toDate: null,
  searchField: "",
  employee: ""

};
function MforgotSwipehistory({ user }) {
  const [managerForgotswipe, setMangerforgotswipe] = useState([]);
  const [manager_comments, setcomment] = useState("");
  const [formValues, setFormValues] = useState(initialValues);
  const [profileDetails, setProfileDetails] = useState([]);
  const [loading, setLoading] = useState(true);
  const toast = useContext(ToastContext);
  const [options, setOptions] = useState({
    swipe_type: { choices: [] },
  });

  let outime, outdate, intime, indate;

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
      user && ForgotSwipeSevices
        .getProfileDetails(`api/profile/`)
        .then((res) => setProfileDetails(res))
        .catch((err) => console.error(err));
    }
    else {
      user && ForgotSwipeSevices
        .getProfileDetails(`api/profile/?reports_to=${user.id}`)
        .then((res) => setProfileDetails(res))
        .catch((err) => console.error(err));
    }

  }, [])
  useEffect(() => {
    getList();
  }, [formValues]);

  const a = profileDetails.filter((d) => d.username === formValues.employee);
  const id = a.map((d) => {
    return d.id;
  });

  const addingSymbol = formValues.leaveType.replaceAll(" ", "+");

  function getList() {
    if (user.role === "HR Admin" || user.role === "CEO") {
      user && ForgotSwipeSevices.getfotgotswipeManager(`api/forget_swipe/Forget_swipe/?swipe_type=${addingSymbol}&date_after=${fromDateConvert}&date_before=${toDateConvert}&employee_name=${id}`)
        .then(res => setMangerforgotswipe(res))
        .catch(err => console.error(err));
    }
    else {
      user && ForgotSwipeSevices.getfotgotswipeManager(`api/forget_swipe/Forget_swipe/?swipe_type=${addingSymbol}&date_after=${fromDateConvert}&date_before=${toDateConvert}&employee_name__reports_to=${user.id}&employee_name=${id}`)
        .then(res => setMangerforgotswipe(res))
        .catch(err => console.error(err));
    }
  }

  const getOptions = () => {
    ForgotSwipeSevices
      .getLeaveOptions()
      .then((data) => {
        setOptions(data.options);
      })
      .catch((_) => "There was an error fetching data");
  };

  useEffect(() => {
    getOptions();
  }, []);

  const handleFormValues = (e) => {
    setFormValues({
      ...formValues,
      [e.target.name]: e.target.value
    })
  }

  const data = managerForgotswipe.map((forgotswipe, index) => {
    if (forgotswipe.intime === null) {
      intime = forgotswipe.intime;
    } else {
      indate = forgotswipe.intime.substr(0, 10);
      intime = forgotswipe.intime.substr(11, 8).split("+05:30");

      if (
        forgotswipe.swipe_type === "In Time" ||
        forgotswipe.swipe_type === "Out time"
      ) {
        outdate = "";
        outime = "";
      }
    }
    if (forgotswipe.outtime === null) {
      outime = forgotswipe.outtime;
    } else {
      outdate = forgotswipe.outtime.substr(0, 10);
      outime = forgotswipe.outtime.substr(11, 8).split("+05:30");
      if (
        forgotswipe.swipe_type === "In Time" ||
        forgotswipe.swipe_type === "Out time"
      ) {
        indate = "";
        intime = "";
      }
    }
    return {
      ...forgotswipe,
      intime: intime,
      indate: indate,
      outime: outime,
      outdate: outdate,
      SN_NO: index + 1
    };
  });

  const postManagercomment = id => {
       const data = {
      status: "Canceled"
    };

    ForgotSwipeSevices.patchCancelForgotSwipe(id, data).then(_ => {
        return alert("Canceled");
    });
  };


  const postManageForgotSwipecommentApprove = id => {
    setLoading(false)
    if (!manager_comments) {
      toast.showError("Please Enter the comment")
      setLoading(true)
    }
    else {
      const data = {
        manager_comment: manager_comments
      };

      ForgotSwipeSevices.patchManagerForgotSwipeApprove(
        id,
        data,
        "approve_missed_swipe"
      ).then(_ => {
        setLoading(true)
        toast.showSuccess("Approved Succssfull");
        getList();
      });
    };
  };

  const postManageForgotSwipecommentReject = id => {
    setLoading(false)
    if (!manager_comments) {
      toast.showError("Please Enter the comment")
      setLoading(true)
    }
    else {
      const data = {
        manager_comment: manager_comments
      };

      ForgotSwipeSevices.patchManagerForgotSwipeApprove(
        id,
        data,
        "reject_missed_swipe"
      ).then(_ => {
        setLoading(true)
        toast.showError("Rejected Succssfull");
        getList();
      });
    };
  };
  const columns = [
    {
      field: "employee_name_user",
      width: 200,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong>{"Employee name"}</strong>
      ),
    },
    {
      field: "swipe_type",
      width: 160,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong>{"Swipe Type"}</strong>
      ),
    },

    {
      field: "indate",
      width: 140,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong>{"In Date"}</strong>
      ),
    },
    {
      field: "intime",
      width: 140,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong>{"In Time"}</strong>
      ),
    },
    {
      field: "outdate",
      width: 140,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong>{"Out Date"}</strong>
      ),
    },
    {
      field: "outime",
      width: 140,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong>{"Out Time"}</strong>
      ),
    },
    {
      field: "user_comment",
      width: 180,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong>{"User Comment"}</strong>
      ),
    },
    {
      field: "status",
      width: 130,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong>{"Status"}</strong>
      ),
    },
    {
      field: "manager_comment",
      width: 200,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong>{"Manager Comment"}</strong>
      ),
      renderCell: cellvalues => {
        const status = cellvalues.row.status;

        if (status === "Requested") {
          return (
            <TextField
              sx={{
                "& legend": { display: "none" },
                "& fieldset": { top: 0 }
              }}
              size="small"
              onChange={e => setcomment(e.target.value)}
              onKeyDown={e => { e.stopPropagation() }}
            />
          );
        }
      }
    },
    {
      field: "Action",
      width: 136,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong>{"Action"}</strong>
      ),
      renderCell: cellvalues => {
        const value = cellvalues.row.status;
        const id = cellvalues.row.id;
        if (value === "Requested") {
          return (
            <>
              <Button
                variant="contained"
                color="success"
                size="small"
                sx={{ right: "4px" }}
                onClick={() => postManageForgotSwipecommentApprove(id)}
              >
                Approve
              </Button>
              <Button
                variant="contained"
                color="error"
                size="small"
                onClick={() => postManageForgotSwipecommentReject(id)}
              >
                Reject
              </Button>
            </>
          );
        }

        if (value === "Rejected") {
          return (
            <Chip
              label="Rejected "
              variant="outlined"
              sx={{ border: "1px solid red", color: "red" }}
            />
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
        if (value === "Canceled") {
          return (
            <Chip
              label="Canceled "
              variant="outlined"
              sx={{ border: "1px solid red", color: "red" }}
            />
          );
        }
      }
    }
  ];


  return (
    <div style={{position:"relative",top:"120px"}}>
      <Grid container direction="row" justifyContent="center" alignItems="center" sx={{ marginTop: "44px" }} >
        <Grid item xs={6} xl={1.5}>
          <FormControl sx={{ m: 0.5, minWidth: 180, }}   >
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
          <FormControl sx={{ ml: 0.2, minWidth: 180, }}  >
            <InputLabel>Status</InputLabel>
            <Select name="leaveType" value={formValues.leaveType} onChange={handleFormValues} label="Status" sx={{ height: "56px", position: "relative", bottom: "4px", }}>
              {options.swipe_type.choices.map((name) => (
                <MenuItem key={name.value} value={name.value}>
                  {name.value}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={6} xl={1.5}>
          <FormControl sx={{ ml: 0.5, mt: 1, minWidth: 150, }}   >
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
                renderInput={params => <TextField style={{ position: "relative", bottom: "8px" }}  {...params} />}
              />
            </LocalizationProvider>
          </FormControl>
        </Grid>
        <Grid item xs={6} xl={1.5}>
          <FormControl sx={{ mt: 1, ml: 2, minWidth: 130, }}   >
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
                renderInput={params => <TextField style={{ position: "relative", bottom: "8px", right: "2px" }}  {...params} />}
              />
            </LocalizationProvider>
          </FormControl>
        </Grid>
      </Grid>
      {!loading && <> <CircularProgress disableShrink sx={{ position: "relative", left: "760px", top: "10px" }} /> <p style={{ position: "relative", left: "760px", top: "10px" }}>Loading ...</p>  </>}
       
      <Box
        sx={{
          height: 500, width: "98%", position: "relative", top: " 40px",
          left: "20px",
          "& .super-app-theme--header": {
            backgroundColor: "#20ad96",
          },
        }}
      >
        <DataGrid
          components={{
            Toolbar: GridToolbar
          }}
          rows={data}
          columns={columns}
          pageSize={10}
          rowsPerPageOptions={[1]}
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

export default connect(mapStateToProps)(MforgotSwipehistory);