import React, { useState, useEffect, useContext } from "react";
import { ToastContext } from "../../../providers/ToastProvider";
import { LeaveContext } from "./LeaveProvider";
import { Toast } from "primereact/toast";
import { useFormik } from "formik";
import * as Yup from "yup";
import PropTypes from "prop-types";
import Button from "@mui/material/Button";
import { styled } from "@mui/material/styles";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import Card from "@mui/material/Card";
import Box from "@mui/material/Box";
import { Grid, TextareaAutosize, TextField, Typography } from "@mui/material";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import LeaveService from "../leaveservice";
import moment from "moment";
import AddBoxIcon from "@mui/icons-material/AddBox";
import Chip from "@mui/material/Chip";
import { connect } from "react-redux";
import CircularProgress from '@mui/material/CircularProgress';
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel';

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialogContent-root": {
    padding: theme.spacing(2),
  },
  "& .MuiDialogActions-root": {
    padding: theme.spacing(1),
  },
}));

const BootstrapDialogTitle = (props) => {
  const { children, onClose, ...other } = props;

  return (
    <DialogTitle sx={{ m: 0, p: 2 }} {...other}>
      {children}
      {onClose ? (
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{
            position: "absolute",
            right: 8,
            top: 8,
            color: (theme) => theme.palette.grey[500],
          }}
        >
          <CloseIcon />
        </IconButton>
      ) : null}
    </DialogTitle>
  );
};

BootstrapDialogTitle.propTypes = {
  children: PropTypes.node,
  onClose: PropTypes.func.isRequired,
};

const removeTimezoneOffset = (date) => {
  var userTimezoneOffset = date.getTimezoneOffset() * 60000;
  return new Date(date.getTime() + userTimezoneOffset);
};

const leaveService = new LeaveService();
function HalfDay({ refresh, user }) {
  const [open, setOpen] = useState(false);
  const [HalfLeave, setHalfLeave] = useState("Halfday_Leave");
  const toast = useContext(ToastContext);
  const [leaveHistory, setLeaveHistory] = useState([]);
  const [holiday, setHoliday] = useState([]);
  const [loading, setLoading] = useState(true);
  const [leavedetails, setLeaveDetails] = useState([]);
  const [options, setOptions] = useState({
    leave_type: { choices: [] },
  });
  const { getLeaveDetails: refreshLeaveDetails } = useContext(LeaveContext);



  useEffect(() => {
    user &&
      leaveService
        .getLeaveDetails(`api/leave_application/leave-availability/?employee_name=${user.id}`)
        .then((res) => setLeaveDetails(res))
        .catch((err) => console.error(err));
  }, []);
  const formik = useFormik({
    initialValues: {
      fromDate: null,
      type: "",
      comment: "",
    },
    onSubmit: (values) => {
      setLoading(false)
      const isAlreadyApplied = leaveHistory.some((date) => date.from_date == newDate)

      if (isAlreadyApplied) {
        displayErrorAlreadyApplied();
      }
      if (available >= 1) {
        const data = {
          leave_type: formik.values.type,
          from_date: newDate,
          to_date: newDate,
          comment: formik.values.comment,
          leave: HalfLeave,
          from_time: newDateTiime
        };
        leaveService
          .postLeaveDetails(data)
          .then((_) => {
            setLoading(true)
            setOpen("");
            refresh();
            formik.resetForm();
            toast.showSuccess("Halfday Leave Applied Succssfully");
          })
          .catch((err) => {
            console.error(err);
          });
      }
      else {
        displayError();
      }
    },
    validationSchema: Yup.object({
      type: Yup.string().required("Select Type is required"),
      fromDate: Yup.string().required("From Date is required").nullable(true),
      comment: Yup.string().required("Comment is required"),
    }),
  });

  const newDate = moment(formik.values.fromDate).format("YYYY-MM-DD");
  const newDateTiime = moment(formik.values.fromDate).format("HH:MM:SS");
  const leave = leavedetails.filter((data) => data.leave_type === formik.values.type)
  const available = leave.map((data) => {
    return data.available_leaves;
  });
  const displayError = () => {
    toast.current.show({ severity: 'error', summary: 'No leave balance' });
  }

  function getList() {
    leaveService
      .getLeaveDetails("api/leave_application/leave-history/")
      .then((res) => setLeaveHistory(res))
      .catch((err) => console.error(err));
  }
  useEffect(() => {
    getList();
  }, []);
  const displayErrorAlreadyApplied = () => {
    toast.current.show({ severity: 'error', summary: 'Already applied leave on these dates' });
  }

  useEffect(() => {
    leaveService
      .getHolidayDetails("api/holiday/")
      .then((res) => setHoliday(res))
      .catch((err) => console.error(err));
  }, []);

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


  const holidayDate = holiday.map(holiday => {
    return holiday.date;
  });

  function disableWeekends(date) {
    let formatedDate = moment(date).format("YYYY-MM-DD")
    return date.getDay() === 0 || date.getDay() === 6 || holidayDate.some(d => formatedDate === d);
  }

  const handleSubmit = () => {
    formik.handleSubmit();
  };
  const displayErrorDayname = () => {
    toast.current.show({
      severity: "error",
      summary:
        "Please choose different day for fromdate,because saturday and sunday are holidays",
    });
  };

  const handleClickOpen = () => {
    setOpen(true);
  };
  const handleClickClose = () => {
    setOpen(false);
    formik.resetForm();
  };

  const date = new Date(user && user.date_of_joining);
  const date_of_joining = moment(date).format("YYYY-MM-DD");
  const today = new Date();
  const newDates = moment(today).format("YYYY-MM-DD");

  let total = (new Date(newDates) - new Date(date_of_joining)) / (3600 * 24 * 1000) + 1;

  let filterdLocation;
  if (user && user.employee_type === "Trainee" && total < 90) {
    filterdLocation = options.leave_type.choices.filter((location) => location.display_name === "")
  }
  if (user && user.employee_type === "Trainee" && total >= 90) {
    filterdLocation = options.leave_type.choices.filter((location) => location.display_name !== "Casual Leave" && location.display_name !== "Lop")
  }
  if (user && user.employee_type === "Permanent" && total >= 90) {
    filterdLocation = options.leave_type.choices.filter((location) => location.display_name !== "Lop")
  }
  if (user && user.employee_type === "Permanent" && total < 90) {
    filterdLocation = options.leave_type.choices.filter((location) => location.display_name === "")
  }

 

  return (
    <div>
      <Button
        variant="outlined"
        onClick={handleClickOpen}
        startIcon={<AddBoxIcon />}
        style={{ width: "160px", backgroundColor: "#20ad96", color: "white" }}
      >
        Half day
      </Button>
      <BootstrapDialog
        onClose={handleClickClose}
        maxWidth="sm"
        fullWidth
        aria-labelledby="customized-dialog-title"
        open={open}
      >
        <Card style={{ boxShadow: "5px 10px 18px #888888", padding: 10 }}>
          <Box
            component="form"
            sx={{
              "& > :not(style)": {
                m: 0,
                width: "96%",
                marginLeft: "1ch",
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
                label="Half Day Leave Application"
                variant="outlined"
                style={{
                  // marginLeft: "20%",
                  width: "340px",
                  marginBottom: "10px",
                  fontSize: "20px",
                  fontWeight: "600",
                }}
              />
            </Grid>

            <FormControl fullWidth>
              <InputLabel id="demo-simple-select-label">*Select Type</InputLabel>
              <Select
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                name="type"
                label="Select Type"
                value={formik.values.type}
                onChange={formik.handleChange}
                required
              >
                {user && filterdLocation.map((name) => (
                  <MenuItem key={name.value} value={name.value}>
                    {name.display_name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            {formik.touched.type && formik.errors.type ? <p style={{ color: "red" }}>
              {formik.errors.type}</p> : null}

            {/* 
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DesktopDatePicker
                  shouldDisableDate={disableWeekends}
                  sx={{ fullWidth: true }}
                  variant="outlined"
                  size="small"
                  label="* From Date"
                  name="fromDate"
                  value={formik.values.fromDate}
                  onBlur={formik.handleBlur}
                  onChange={(value) =>
                    formik.handleChange({
                      target: { name: "fromDate", value: value },
                    })
                  }

                  renderInput={(params) => (
                    <TextField size="small" {...params} />
                  )}
                  required
                />
              </LocalizationProvider> */}

            <TextField
              sx={{ fullWidth: true }}
              variant="outlined"
              size="small"
              label=""
              type="datetime-local"
              name="fromDate"
              onBlur={formik.handleBlur}
              value={formik.values.fromDate}
              onChange={formik.handleChange}
            />
            {formik.touched.fromDate && formik.errors.fromDate ? <p style={{ color: "red" }}>
              {formik.errors.fromDate}</p> : null}


            <TextareaAutosize
              placeholder="* Comment"
              aria-label="minimum height"
              minRows={3}
              name="comment"
              value={formik.values.comment}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.touched.comment && formik.errors.comment ? <p style={{ color: "red" }}>
              {formik.errors.comment}</p> : null}
          </Box>

          <Button
            autoFocus
            onClick={handleSubmit}
            style={{
              backgroundColor: "#20ad96",
              color: "white",
              width: "90px",
              margin: '0 auto',
              display: "flex"
            }}
          >
            Apply
          </Button>

          <Button
            autoFocus
            onClick={handleClickClose}
            style={{
              backgroundColor: "#20ad96",
              color: "white",
              margin: '10px  auto',
              display: "flex"
            }}
          >
            Cancel
          </Button>
          <Toast ref={toast} />
          {!loading && <> <CircularProgress disableShrink sx={{ position: "relative", left: "270px", top: "20px" }} />
            <p style={{ position: "relative", left: "260px", top: "10px" }} >Loading ...</p>  </>}

        </Card>
      </BootstrapDialog>
    </div>
  );
}
const mapStateToProps = (state) => {
  return {
    user: state.user,
  };
};

export default connect(mapStateToProps)(HalfDay);
