import React, { useCallback, useContext, useEffect } from "react";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import {
  Card,
  FormControl,
  InputLabel,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import MenuItem from "@mui/material/MenuItem";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { useState } from "react";
import Button from "@mui/material/Button";
import HRService from "./consolidatedservice";
import moment from "moment";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { connect } from "react-redux";
import { useFormik } from "formik";
import * as Yup from "yup";
import Grid from "@mui/material/Grid";
import style from "../Consolidated.module.css";
import Modal from "@mui/material/Modal";
import Holiday from "../../lmt/holidays/holiday";
import classes from "../../lmt/home/Home.module.css";
import { DataGrid, GridToolbar, GridToolbarContainer, GridToolbarFilterButton } from "@mui/x-data-grid";
import { ToastContext } from "../../providers/ToastProvider";
import Alert from "@mui/material/Alert";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import FormGroup from "@mui/material/FormGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import { GridToolbarColumnsButton } from "@mui/x-data-grid";

const addholidayservice = new HRService();
function Addholiday({ user }) {
  const [Leavedetails, setLeaveDetails] = React.useState([]);
  const [profileDetail, setProfileDetail] = useState({});
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const [checked, setChecked] = useState(false);

  const toast = useContext(ToastContext);

  const handleChange1 = () => {
    // setChecked(value => !value)
    setChecked(!checked)
  };
  const getProfile = useCallback(() => {
    if (user) {
      addholidayservice
        .getProfileDetails(user)
        .then((response) => setProfileDetail(response))
        .catch((err) => console.error(err));
    }
  }, [user]);

  let userRole = profileDetail.role;
 
  useEffect(() => {
    getProfile();
  }, [getProfile]);

  useEffect(() => {
    getList();
  }, []);

  function getList() {
    addholidayservice
      .getHolidayDetails("api/holiday/")
      .then((res) => setLeaveDetails(res))
      .catch((err) => console.error(err));
  }

  const formik = useFormik({
    initialValues: {
      fromDate: null,
      location: "",
      holiday: "",
    },
    onSubmit: (values) => {
      const data = {
        date: newDate,
        holiday: formik.values.holiday,
        location: formik.values.location ? formik.values.location : 0,
        // comment: comment,
      };
      addholidayservice
        .postHolidayDetails(data)
        .then((_) => {
          getList();
          handleClose(true);
          formik.resetForm();
          toast.showSuccess("Holiday Added Successfully!!");
        })
        .catch((err) => {
          console.error(err);
        });
    },
    validationSchema: Yup.object({
      fromDate: Yup.string().required("From Date is required").nullable(true),
      location: Yup.string().required("Location is required"),
      holiday: Yup.string()
        .min(5, "minimum 5 characters")
        .required("Holiday is required"),
    }),
  });
  let newDate = moment(formik.values.fromDate).format("YYYY-MM-DD");
  const [options, setOptions] = useState({
    location: { choices: [] },
  });

  const onSubmitHandle = () => {
    formik.handleSubmit();
  };

  const getOptions = () => {
    addholidayservice
      .getHolidayOptions()
      .then((data) => {
        setOptions(data.options);
      })
      .catch((_) => "There was an error fetching data");
  };

  React.useEffect(() => {
    getOptions();
  }, []);

  const deleteRow = (id) => {
    addholidayservice.deleteHolidays(id)
      .then((_) => {
        getList();
        toast.showError("Holiday Deleted Successfully!!");
      })
  };

  const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: 600,
    bgcolor: "background.paper",
    // border: '2px solid #000',
    // boxShadow: 24,
    p: 4,
  };

  useEffect(() => {
    getOptions();
  }, []);

  const data = Leavedetails.map((Leavedetail, index) => {
    return {
      ...Leavedetail,
      index: index + 1,
    };
  });
let columns;
 if(userRole === "CEO" || userRole === "HR Admin" || userRole === "Admin")  
 {
  columns = [
    {
      field: "index",
      width: 180,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{"Sl.No "}</strong>
      ),
    },
    {
      field: "holiday",
      width: 220,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{"Holiday Name "}</strong>
      ),
    },
    {
      field: "date",
      width: 300,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{"Date"}</strong>
      ),
    },
    {
      field: "location",
      width: 240,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>{"Location"}</strong>
      ),
    },
    {
      field: "delete",
      width: 240,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (

        <strong className={classes.tablehead}>
          {'Action'}
        </strong>
      ),
      renderCell: (p) => {

        const id = p.row.id
        if (p) {
          return <Button variant="contained" color="error" onClick={() => deleteRow(id)}>DELETE</Button>
        }
      }
    }
  ]
 }
 else
 {
  columns = [
    {
      field: "index",
      width: 250,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>
          {'Sl.No '}
        </strong>
      ),
    },
    {
      field: "holiday",
      width: 300,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>
          {'Holiday Name '}
        </strong>
      ),
    },
    {
      field: "date",
      width: 300,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>
          {'Date'}
        </strong>
      ),
    },
    {
      field: "location",
      width: 300,
      headerAlign: "center",
      align: "center",
      headerClassName: "super-app-theme--header",
      renderHeader: (params) => (
        <strong className={classes.tablehead}>
          {'Location'}
        </strong>
      ),
    },
  ]
 }

function CustomToolbars()
 {
  return (
  <GridToolbarContainer>
    <GridToolbarColumnsButton/>
    <GridToolbarFilterButton/>
  </GridToolbarContainer>);
 }
  return (
    <div style={{position:'relative',top:'98px'}}>
      {userRole === "CEO" || userRole === "HR Admin" || userRole === "Admin" ? (
        <Grid
          container
          direction="row"
          justifyContent="center"
          alignItems="center"
        >
          <Button  variant="contained" onClick={handleOpen}>
            Add Holiday
          </Button>
        </Grid>
      ) : (
        ""
      )}
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
        // maxWidth="sm"
        // fullWidth
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            <Box
              sx={{
                "& > :not(style)": {
                  m: 0,
                  width: "100%",
                  // marginLeft: "1ch",
                  marginTop: "1ch",
                },
              }}
            >
              <Grid
                container
                direction="row"
                justifyContent="center"
                alignItems="center"
              >
                <Chip
                  sx={{
                    fontSize: "20px",
                    // width: "340px",
                    fontWeight: "600",
                    backgroundColor: "#20ad96",
                    color: "white",
                  }}
                  label="Add Holidays"
                  variant="outlined"
                />
              </Grid>

              <Typography>From Date</Typography>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DesktopDatePicker
                  sx={{ fullWidth: true }}
                  variant="outlined"
                  size="small"
                  name="fromDate"
                  label="From Date"
                  value={formik.values.fromDate}
                  onChange={(value) =>
                    formik.handleChange({
                      target: { name: "fromDate", value: value },
                    })
                  }
                  onBlur={formik.handleBlur}
                  renderInput={(params) => (
                    <TextField size="small" {...params} />
                  )}
                  required
                />
              </LocalizationProvider>
              {formik.touched.fromDate && formik.errors.fromDate ? (
                <p style={{ color: "red" }}>{formik.errors.fromDate}</p>
              ) : null}

              <TextField
                label="Holiday"
                name="holiday"
                value={formik.values.holiday}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.holiday && formik.errors.holiday ? (
                <p style={{ color: "red" }}>{formik.errors.holiday}</p>
              ) : null}

              <FormControl sx={{ minWidth: 170 }} size="small">
                <InputLabel id="demo-simple-select-label">Location</InputLabel>
                <Select
                  sx={{ fullWidth: true }}
                  variant="outlined"
                  size="small"
                  name="location"
                  label="Location"
                  value={formik.values.location}
                  onChange={formik.handleChange}
                  required
                >
                  {options.location.choices.map((name) => (
                    <MenuItem key={name.value} value={name.value}>
                      {name.display_name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              {formik.touched.location && formik.errors.location ? <p style={{ color: "red" }}>
                {formik.errors.location}</p> : null}<br />

              <FormGroup>
                <FormControlLabel control={<Checkbox onClick={handleChange1} />}
                  label="Select to view clients" sx={{ color: 'black', position: 'relative', top: '20px' }} />
              </FormGroup>
              {checked &&
                <Box sx={{
                  maxWidth: 200,
                  '& legend': { display: 'none' }, '& fieldset': { top: 0 }
                }}>
                  <FormControl fullWidth sx={{ ml: 26, position: 'relative', bottom: '40px' }}>
                    <Select
                      labelId="demo-simple-select-label"
                      id="demo-simple-select"
                    >
                      <MenuItem value={10}>Epiroc</MenuItem>
                      <MenuItem value={20}>MBRDI</MenuItem>
                      <MenuItem value={30}>Triveni Turbines</MenuItem>
                    </Select>
                  </FormControl>
                </Box>}

              <div>
                <Grid
                  container
                  direction="row"
                  justifyContent="center"
                  alignItems="center"
                >
                  <Button
                    variant="contained"
                    onClick={onSubmitHandle}
                    sx={{
                      // backgroundColor: "#20ad96",
                      color: "white",
                      mt: 1,
                    }}
                  >
                    Add Holiday
                  </Button>
                </Grid>
              </div>
            </Box>
            {/* </Grid> */}
          </Typography>
        </Box>
      </Modal>

      <Grid
        container
        direction="row"
        justifyContent="center"
        alignItems="center"
      >
        <Box
          sx={{
            height: 500,
            width: "60%",
            position: "relative",
            top: "60px",
            "& .super-app-theme--header": {
              backgroundColor: "#20ad96",
            },
          }}
        >
          <DataGrid
            rows={data}
            columns={columns}
            pageSize={10}
            rowsPerPageOptions={[10]}
            components={{ Toolbar: CustomToolbars }}
             
          />
        </Box>
      </Grid>
    </div>
  );
}
const mapStateToProps = (state) => {
  return {
    user: state.user,
  };
};
export default connect(mapStateToProps)(Addholiday);
