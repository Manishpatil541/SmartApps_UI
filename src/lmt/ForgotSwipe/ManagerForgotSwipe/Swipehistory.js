import React, { useState, useEffect, useContext } from "react";
import ForgotSwipeSevice from "../ForgotSwipeSevice";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import { GridToolbarQuickFilter, GridToolbarContainer } from "@mui/x-data-grid";
import DeleteIcon from "@mui/icons-material/Delete";
import IconButton from "@mui/material/IconButton";
import ClearIcon from "@mui/icons-material/Clear";
import { TextField, Tooltip, Chip, Typography, FormControl, InputLabel, Select, MenuItem, Grid } from "@mui/material";
import { Box, Button } from "@mui/material";
import { ToastContext } from "../../../providers/ToastProvider";
import { alpha, styled } from "@mui/material/styles";
import { gridClasses } from "@mui/x-data-grid";
import { connect } from "react-redux";
import { DesktopDatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import moment from "moment";
import styles from "../../Compoff/ManagerCompoff.module.css";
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
  const toast = useContext(ToastContext);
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
    user && ForgotSwipeSevices
      .getProfileDetails(`api/profile/?reports_to=${user.id}`)
      .then((res) => setProfileDetails(res))
      .catch((err) => console.error(err));

  }, [])
  useEffect(() => {
    getList();
  }, [formValues]);

  const a = profileDetails.filter(
    (d) =>
      d.username === formValues.employee ||
      d.username === formValues.searchField
  );
  const id = a.map((d) => {
    return d.id;
  });
  if(formValues.leaveType==="In And Out")
  {
    formValues.leaveType="In and Out"
  }
  const addingSymbol  = formValues.leaveType.replaceAll(" ","+");

  function getList() {
    if (user.role ==="HR Admin" ||user.role ==="CEO") {
    user && ForgotSwipeSevices.getfotgotswipeManager(`api/forget_swipe/Forget_swipe/?swipe_type=${addingSymbol}&indate__lte=${fromDateConvert}&outdate__lte=${toDateConvert}`)
      .then(res => setMangerforgotswipe(res))
      .catch(err => console.error(err));
    }
    else
    {
      user && ForgotSwipeSevices.getfotgotswipeManager(`api/forget_swipe/Forget_swipe/?swipe_type=${addingSymbol}&indate__lte=${fromDateConvert}&outdate__lte=${toDateConvert}&employee_name__reports_to=${user.id}`)
      .then(res => setMangerforgotswipe(res))
      .catch(err => console.error(err)); 
    }
  }

console.log(managerForgotswipe)
  const [options, setOptions] = useState({
    swipe_type: { choices: [] },
  });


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
    if (!manager_comments) {
      toast.showError("Please Enter the comment")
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
        toast.showSuccess("Approved Succssfull");
        getList();
      });
    };
  };

  const postManageForgotSwipecommentReject = id => {
    if (!manager_comments) {
      toast.showError("Please Enter the comment")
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
        toast.showError("Rejected Succssfull");
        getList();
      });
    };
  };
  const columns = [
    {
      field: "SN_NO",
      headerName: "SN_NO",
      width: 100,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
    },

    {
      field: "employee_name_user",
      headerName: "Employee name",
      width: 200,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
    },
    {
      field: "swipe_type",
      headerName: "Swipe Type",
      width: 160,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
    },

    {
      field: "indate",
      headerName: "In Date",
      width: 140,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
    },
    {
      field: "intime",
      headerName: "In Time",
      width: 140,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
    },
    {
      field: "outdate",
      headerName: "Out Date",
      width: 140,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
    },
    {
      field: "outime",
      headerName: "Out Time",
      width: 140,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
    },
    {
      field: "user_comment",
      headerName: "User Comment",
      width: 180,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
    },
    {
      field: "status",
      headerName: "Status",
      width: 140,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
    },
    {
      field: "manager_comment",
      headerName: " Manager Comment",
      width: 200,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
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
      headerName: " Action",
      width: 140,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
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
    <div>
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
                <MenuItem key={name.value} value={name.display_name}>
                  {name.display_name}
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
                renderInput={params => <TextField style={{ position: "relative", bottom: "8px"  }}  {...params} />}
              />
            </LocalizationProvider>
          </FormControl>
        </Grid>
        <Grid item xs={6} xl={1.5}>
          <FormControl sx={{ mt: 1, ml: 0.5, minWidth: 130, }}   >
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
                renderInput={params => <TextField style={{ position: "relative", bottom: "8px" ,right:"2px"}}  {...params} />}
              />
            </LocalizationProvider>
          </FormControl>
        </Grid>
      </Grid>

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