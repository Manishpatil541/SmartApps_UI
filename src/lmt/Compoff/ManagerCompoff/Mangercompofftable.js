import React, { useState, useEffect, useContext } from "react";
import styles from "../ManagerCompoff.module.css";
import {
  DataGrid,
  GridToolbar,
  GridToolbarContainer,
  GridToolbarFilterButton,
  GridToolbarQuickFilter
} from "@mui/x-data-grid";
import CompoffService from "../CompoffService";
import { TextField, Box, Button, Chip, FormControl, InputLabel, MenuItem, Select, Grid } from "@mui/material";
import moment from "moment";
import { alpha, styled } from "@mui/material/styles";
import { gridClasses } from "@mui/x-data-grid";
import { ToastContext } from "../../../providers/ToastProvider";
import { connect } from "react-redux";
import { DesktopDatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import CircularProgress from '@mui/material/CircularProgress';
const initialValues =
{
  leaveType: '',
  fromDate: null,
  toDate: null,
  searchField: "",
  employee: ""

};
const compoffservice = new CompoffService();

let date, date1, fromDateConvertred, toDateConvertred;
function Mangercompofftable({ user }) {
  const [compoffDetails, setCompoffDetails] = useState([]);
  const [manager_comments, setcomment] = useState();
  const [formValues, setFormValues] = useState(initialValues);
  const [profileDetails, setProfileDetails] = useState([]);
  const [loading, setLoading] = useState(true);
  const toast = useContext(ToastContext);

  useEffect(() => {
    if (user.role === "HR Admin" || user.role === "CEO") {
      user && compoffservice
        .getProfileDetails(`api/profile/`)
        .then((res) => setProfileDetails(res))
        .catch((err) => console.error(err));
    }
    else {
      user && compoffservice
        .getProfileDetails(`api/profile/?reports_to=${user.id}`)
        .then((res) => setProfileDetails(res))
        .catch((err) => console.error(err));
    }

  }, [])


  const a = profileDetails.filter( (d) => d.username === formValues.employee);
  const id = a.map((d) => {
    return d.id;
  });

  let fromDateConvert = moment(formValues.fromDate).format("YYYY-MM-DD")
  let toDateConvert = moment(formValues.toDate).format("YYYY-MM-DD")

  if (formValues.fromDate === null) {
    fromDateConvert = ""
  }
  if (formValues.toDate === null) {
    toDateConvert = ""
  }
  useEffect(() => {
    getList();
  }, [formValues]);

 
  function getList() {
    if (user.role === "HR Admin" || user.role === "CEO") {
      user && compoffservice
        .getCompoffDetailsManager(`api/comp_off/applied_compoff_history/?level1_compoffc_status=${formValues.leaveType}&from_date__gte=${fromDateConvert}&to_date__lte=${toDateConvert}&employee_name=${id}`)
        .then(res => setCompoffDetails(res))
        .catch(err => console.error(err));
    }
    else {
      user && compoffservice
        .getCompoffDetailsManager(`api/comp_off/applied_compoff_history/?level1_compoffc_status=${formValues.leaveType}&from_date__gte=${fromDateConvert}&to_date__lte=${toDateConvert}&employee_name__reports_to=${user.id}&employee_name=${id}`)
        .then(res => setCompoffDetails(res))
        .catch(err => console.error(err));

    }
  }

  const [options, setOptions] = useState({
    level1_compoffc_status: { choices: [] },
  });

  const getOptions = () => {
    compoffservice
      .getLeaveOptions()
      .then((data) => {
        setOptions(data.options);
      })
      .catch((_) => "There was an error fetching data");
  };

  useEffect(() => {
    getOptions();
  }, []);



  const data = compoffDetails.map(compoffDetail => {
    date = new Date(compoffDetail.from_date);
    date1 = new Date(compoffDetail.to_date);
    const totalseconds = Math.abs(date1 - date) / 1000;
    const total_leaves = Math.floor(totalseconds / (60 * 60 * 24)) + 1;
    return {
      ...compoffDetail,
      Total_Leavs: total_leaves
    };
  });

  const handleFormValues = (e) => {
    setFormValues({
      ...formValues,
      [e.target.name]: e.target.value

    })

  }

  const postManagercompoffcommentApprove = id => {
    setLoading(false)
    if (!manager_comments) {
      toast.showError("Please Enter the comment")
      setLoading(true)
    }
    else {
      const data = {
        manager_comment: manager_comments
      };
      compoffservice
        .patchManagercompoffcomment(id, data, "approve_compoff")
        .then(_ => {
          setLoading(true)
          setcomment("");
          getList();
          toast.showSuccess("Approved Succssfull");
        });
    };
  };

  const postManagercompoffcommentReject = id => {
    setLoading(false)
    if (!manager_comments) {
      toast.showError("Please Enter the comment")
      setLoading(true)
    }
    else {
      const data = {
        manager_comment: manager_comments
      };

      compoffservice
        .patchManagercompoffcomment(id, data, "reject_compoff")
        .then(_ => {
          setLoading(true)
          setcomment("");
          getList();
          toast.showError("Rejeted Succssfull");
        });
    };
  };

  const customColumn = (user.role === "CEO") ? (
    {
      width: 200,
      field: "level2_compoffc_status",
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong>{"Compoff Status"}</strong>
      ),

    }
  ) : (
    {
      width: 200,
      field: "level1_compoffc_status",
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong>{"Compoff Status"}</strong>
      ),

    }
  )

  const columns = [
   
    {
      field: "from_date",
      headerName: "From Date",
      width: 140,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong>{"From Date"}</strong>
      ),
    },

    {
      field: "to_date",
      headerName: "To Date",
      width: 140,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong>{"To Date"}</strong>
      ),
    },
    {
      field: "applied_employee_name",
      headerName: "Compoff Requested By",
      width: 220,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong>{"Compoff Requested By"}</strong>
      ),
    },
    customColumn,
    {
      field: "Total_Leavs",
      headerName: "Total Leaves",
      width: 160,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong>{"Total Leaves"}</strong>
      ),
    },
    {
      field: "comment",
      headerName: "User Comment",
      width: 270,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong>{"User Comment"}</strong>
      ),
    },

    {
      field: "manager_comment",
      headerName: "Manager Comment",
      width: 270,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong>{"Manager Comment"}</strong>
      ),
      renderCell: cellvalues => {

        let value;
        if (user.role === "CEO") {
          value = cellvalues.row.level2_compoffc_status;
        }
        else {
          value = cellvalues.row.level1_compoffc_status;
        }


        if (value === "Requested") {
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
      width: 150,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong>{"Action"}</strong>
      ),
      renderCell: cellvalues => {
        let value;
        if (user.role === "CEO") {
          value = cellvalues.row.level2_compoffc_status;

        }
        else {

          value = cellvalues.row.level1_compoffc_status;
        }

        const id = cellvalues.row.id;
        if (value === "Requested") {
          return (
            <>
              <Button
                variant="contained"
                color="success"
                size="small"
                onClick={() => postManagercompoffcommentApprove(id)}
                sx={{ right: "4px" }}
                className={styles.button}
              >
                Approve
              </Button>
              <Button
                variant="contained"
                color="error"
                size="small"
                onClick={() => postManagercompoffcommentReject(id)}
                className={styles.button}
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
        if (value === "Canceled") {
          return (
            <Chip
              label="Cancelled"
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
      <Grid container direction="row" justifyContent="center" alignItems="center" >
        <Grid item xs={6} xl={1.5}>

          <FormControl sx={{ ml: 4, minWidth: 170, }}   >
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
          <FormControl sx={{ ml: 4, minWidth: 170, }}   >
            <InputLabel>Status</InputLabel>
            <Select name="leaveType" value={formValues.leaveType} onChange={handleFormValues} label="Status" sx={{ height: "56px", position: "relative", bottom: "4px" }}>
              {options.level1_compoffc_status.choices.map((name) => (
                <MenuItem key={name.value} value={name.display_name}>
                  {name.display_name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={6} xl={1.5}>
          <FormControl sx={{ mt: 1, ml: 3, minWidth: 170, }}   >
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
          <FormControl sx={{ mt: 1, ml: 5, minWidth: 170, }}   >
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
                renderInput={params => <TextField style={{ position: "relative", bottom: "8px", left: "6px" }} {...params} />}
              />

            </LocalizationProvider>
          </FormControl>
        </Grid>
      </Grid>
      {!loading && <> <CircularProgress disableShrink sx={{ position: "relative", left: "760px", top: "10px" }} /> <p style={{ position: "relative", left: "760px", top: "10px" }}>Loading ...</p>  </>}

      <Box
        sx={{
          height: 400, width: "100%", position: "relative", top: "20px", left: "40px", "& .super-app-theme--header": {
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
          pageSize={4}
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

export default connect(mapStateToProps)(Mangercompofftable);
