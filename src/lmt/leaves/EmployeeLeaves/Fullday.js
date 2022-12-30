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

const isNotValidDate = (
  leaveHistoryFromDate,
  leaveHistoryToDate,
  formValueFromDate,
  formValueToDate
) => {
  leaveHistoryFromDate = removeTimezoneOffset(leaveHistoryFromDate);
  leaveHistoryToDate = removeTimezoneOffset(leaveHistoryToDate);

  return !(
    (formValueFromDate < leaveHistoryFromDate &&
      formValueToDate < leaveHistoryFromDate) ||
    (formValueFromDate > leaveHistoryToDate &&
      formValueToDate > leaveHistoryToDate)
  );
};


const leaveService = new LeaveService();
 function Fullday({ refresh,user }) {
  const [open, setOpen] = useState(false);
  const [fullday, setFullday] = useState("Fullday_Leave");
  const toast = useContext(ToastContext);
  const [leaveHistory, setLeaveHistory] = useState([]);
  const [leavedetails, setLeaveDetails] = useState([]);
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
      console.log(values)
    },
    validationSchema: Yup.object({
      type: Yup.string().required("select type is required"),
      fromDate: Yup.string().required("From Date is required").nullable(true),
      toDate: Yup.string().required("To Date is required").nullable(true),
      comment: Yup.string()
        .required("Comment is required"),
    }),
  });

  const newDate = moment(formik.values.fromDate).format("YYYY-MM-DD");
  const newDate1 = moment(formik.values.toDate).format("YYYY-MM-DD");

  console.log(newDate)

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


  const validateForm = () => {
    let isValid = true;
    let errors = {};

    if (
      formik.values.fromDate &&
      formik.values.toDate &&
      formik.values.fromDate <= formik.values.toDate
    ) {
      const isNewDateNotValid = leaveHistory.some((leaveData) =>
        isNotValidDate(
          new Date(leaveData.from_date),
          new Date(leaveData.to_date),
          formik.values.fromDate,
          formik.values.toDate
        )
      );
      if (isNewDateNotValid) {
        console.log(isNewDateNotValid);
        isValid = false;
        errors.formError = "Already applied leave on these dates";
      }
    }
    return isValid;
  };

  const holidayDate = holiday.map(holiday => {
    return holiday.date;
  });

  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const from_Day = formik.values.fromDate === null ? null : new Date(formik.values.fromDate)
  const fromdateDay = from_Day === null ? "" : days[from_Day.getDay()];
  const to_Day = formik.values.toDate === null ? null : new Date(formik.values.toDate);
  const todateDay = to_Day === null ? "" : days[to_Day.getDay()];
  const fromdate1 = new Date(formik.values.fromDate);
  const todate1 = new Date(formik.values.toDate);
  const totalseconds = Math.abs(todate1 - fromdate1) / 1000;
  const total_leavess = Math.floor(totalseconds / (60 * 60 * 24)) + 1;

  const leave = leavedetails.filter((data)=>data.leave_type===formik.values.type)

 const available = leave.map((data) => {
    return data.available_leaves;
})

console.log(formik.values.type)
  const handleSubmit = () => {
    formik.handleSubmit();
    const isOnHoliday = holidayDate.some(date => date === newDate);
    const isAlreadyApplied = leaveHistory.some((date) => date.from_date == newDate && date.to_date == newDate1)

    let isvalid = true;
    if (validateForm()) {

      if (isOnHoliday) {
        toast.showError("select other day because you are choosing holiday date")
      }

      
      else if (isvalid && available >= 1 || formik.values.type===4 ) {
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
            setOpen("");
            refresh()
            formik.resetForm();
           toast.showSuccess("Fullday Leave Applied Succssfully");
              
          })
          .catch((err) => {
            console.error(err);
          });
      }
      else{
        toast.showError('No leave balance')
      }


    };

  }
console.log(formik.values.type)
  const displayErrorDayname = () => {
    toast.current.show({ severity: 'error', summary: 'Please choose different day for fromdate,because saturday and sunday are holidays' });

  }
  const displayErrorAlreadyApplied = () => {
    toast.current.show({ severity: 'error', summary: 'Already applied leave on these dates' });

  }
  const handleClickOpen = () => {
    setOpen(true);
  };
  const handleClickClose = () => {
    setOpen(false);
  };

  function disableWeekends(date) {
    return date.getDay() === 0 || date.getDay() === 6;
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
              {options.leave_type.choices.map((name) => (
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