import React, { useState, useEffect, useContext } from "react";
import PropTypes from "prop-types";
import { ToastContext } from "../../../providers/ToastProvider";
import { Toast } from 'primereact/toast';
import { useFormik } from "formik";
import * as Yup from "yup"
import Button from "@mui/material/Button";
import { styled } from "@mui/material/styles";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import Card from "@mui/material/Card";
import Box from "@mui/material/Box";
import MenuItem from "@mui/material/MenuItem";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { Grid, Select, TextareaAutosize, TextField, Typography } from "@mui/material";
import LeaveService from '../leaveservice';
import moment from "moment";
import AddBoxIcon from "@mui/icons-material/AddBox";
import Chip from "@mui/material/Chip";
import { connect } from "react-redux";
import CircularProgress from '@mui/material/CircularProgress';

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

const leaveService = new LeaveService();
function Fullday({ refresh, user }) {
  const [open, setOpen] = useState(false);
  const [fullday, setFullday] = useState("Fullday_Leave");
  const toast = useContext(ToastContext);
  const [leaveHistory, setLeaveHistory] = useState([]);
  const [leavedetails, setLeaveDetails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [holiday, setHoliday] = useState([]);
  const [options, setOptions] = useState({
    leave_type: { choices: [] },
  });



  const formik = useFormik({
    initialValues: {
      fromDate: null,
      toDate: null,
      type: "",
      comment: "",
    },
    onSubmit: (values) => {
      setLoading(false)
      const isAlreadyApplied = leaveHistory.some((date) => date.from_date == newDate && date.to_date == newDate1)

      if (isAlreadyApplied) {
        displayErrorAlreadyApplied();
      }
      else if (available >= 1 || formik.values.type === 4) {
        const data = {
          leave_type: formik.values.type,
          from_date: newDate,
          to_date: newDate1,
          comment: formik.values.comment,
          leave: fullday,

        };
        console.log(data)
        leaveService
          .postLeaveDetails(data)
          .then((_) => {
            setLoading(true)
            setOpen("");
            refresh()
            formik.resetForm();
            toast.showSuccess("Fullday Leave Applied Succssfully");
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
      type: Yup.string().required("select type is required"),
      fromDate: Yup.string().required("From Date is required").nullable(true),
      toDate: Yup.string().required("To Date is required").nullable(true),
      comment: Yup.string()
        .required("Comment is required"),
    }),
  });

  const leave = leavedetails.filter((data) => data.leave_type === formik.values.type)

  const available = leave.map((data) => {
    return data.available_leaves;
  });


  const newDate = moment(formik.values.fromDate).format("YYYY-MM-DD");
  const newDate1 = moment(formik.values.toDate).format("YYYY-MM-DD");

  useEffect(() => {
    leaveService
      .getLeaveDetails("api/leave_application/leave-history/")
      .then((res) => setLeaveHistory(res))
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    user &&
      leaveService
        .getLeaveDetails(`api/leave_application/leave-availability/?employee_name=${user.id}`)
        .then((res) => setLeaveDetails(res))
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

  const handleSubmit = () => {
    formik.handleSubmit();

  }
  useEffect(() => {
    leaveService
      .getHolidayDetails("api/holiday/")
      .then((res) => setHoliday(res))
      .catch((err) => console.error(err));
  }, []);


  const displayErrorAlreadyApplied = () => {
    toast.current.show({ severity: 'error', summary: 'Already applied leave on these dates' });
  }
  const displayError = () => {
    toast.current.show({ severity: 'error', summary: 'No leave balance' });
  }
  const handleClickOpen = () => {
    setOpen(true);
  };
  const handleClickClose = () => {
    setOpen(false);
  };

  function disableWeekends(date) {
    let formatedDate = moment(date).format("YYYY-MM-DD")
    return date.getDay() === 0 || date.getDay() === 6 || holidayDate.some(d => formatedDate === d);
  }

  const date = new Date(user && user.date_of_joining);
  const date_of_joining = moment(date).format("YYYY-MM-DD");
  const today = new Date();
  const newDates = moment(today).format("YYYY-MM-DD");

  let total = (new Date(newDates) - new Date(date_of_joining)) / (3600 * 24 * 1000) + 1;

 let  filterdLocation;
  if (user && user.employee_type === "Trainee" && total < 90) {
    filterdLocation = options.leave_type.choices.filter((location) => location.display_name === "LOP")
  }
  if (user && user.employee_type === "Trainee" && total >= 90) {
    filterdLocation = options.leave_type.choices.filter((location) => location.display_name !== "Casual Leave")
  }

  if (user && user.employee_type === "Permanent" && total >= 90) {
    filterdLocation = options.leave_type.choices.filter((location) => location.display_name !== "Optional Leave")
  }
  if (user && user.employee_type === "Permanent" && total < 90) {
    filterdLocation = options.leave_type.choices.filter((location) => location.display_name === "LOP")
  }

  return (
    <div>
      <Button
        variant="outlined"
        onClick={handleClickOpen}
        startIcon={<AddBoxIcon />}
        style={{ width: "160px", backgroundColor: "#20ad96", color: "white" }}
      >
        Full day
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
            component="form" //#f3e5f5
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
                label="Full Day Leave Application"
                variant="outlined"
                style={{
                  // marginLeft: "25%",
                  width: "340px",
                  marginBottom: "10px",
                  fontSize: "20px",
                  fontWeight: "600",
                }}
              />
            </Grid>

            <Typography>*Select Type</Typography>
            <Select
              sx={{ fullWidth: true }}
              variant="outlined"
              size="small"
              name="type"
              label="Select Type"
              value={formik.values.type}
              onChange={formik.handleChange}
            >
              {user && filterdLocation.map((name) => (
                <MenuItem key={name.value} value={name.value}  >
                  {name.display_name}
                </MenuItem>
              ))}
            </Select>

            {formik.touched.type && formik.errors.type ? <p style={{ color: "red" }}>
              {formik.errors.type}</p> : null}

            <Typography>*From Date</Typography>
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DesktopDatePicker
                shouldDisableDate={disableWeekends}
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                label="From Date"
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
              />
            </LocalizationProvider>
            {formik.touched.fromDate && formik.errors.fromDate ? <p style={{ color: "red" }}>
              {formik.errors.fromDate}</p> : null}

            <Typography>*To Date</Typography>
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DesktopDatePicker
                shouldDisableDate={disableWeekends}
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                label="To Date"
                name="toDate"
                onBlur={formik.handleBlur}
                value={formik.values.toDate}
                onChange={(value) =>
                  formik.handleChange({
                    target: { name: "toDate", value: value },
                  })
                }
                renderInput={(params) => (
                  <TextField size="small" {...params} />
                )}
              />
            </LocalizationProvider>
            {formik.touched.toDate && formik.errors.toDate ? <p style={{ color: "red" }}>
              {formik.errors.toDate}</p> : null}

            <Typography>*Comment</Typography>
            <TextareaAutosize
              label="Comment"
              aria-label="minimum height"
              minRows={3}
              style={{ width: "96%" }}
              variant="outlined"
              name="comment"
              value={formik.values.comment}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.touched.comment && formik.errors.comment ? <p style={{ color: "red" }}>
              {formik.errors.comment}</p> : null}

          </Box>
          <Button
            variant="contained"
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
            onClick={handleClickClose}
            variant="contained"
            style={{
              backgroundColor: "#20ad96",
              color: "white",
              margin: '10px auto',
              display: "flex"
            }}
          >
            Cancel
          </Button>
          <Toast ref={toast} />
          {!loading && <> <CircularProgress disableShrink sx={{ position: "relative", left: "270px", top: "20px" }} /> <CircularProgress disableShrink sx={{ position: "relative", left: "270px", top: "20px" }} /><p style={{ position: "relative", left: "260px",top:"10px" }} >Loading ...</p>  </>}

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

export default connect(mapStateToProps)(Fullday);