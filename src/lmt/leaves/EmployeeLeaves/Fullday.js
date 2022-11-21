import * as React from "react";
import PropTypes from "prop-types";
import Button from "@mui/material/Button";
import { styled } from "@mui/material/styles";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import Card from "@mui/material/Card";
import Box from "@mui/material/Box";
import { useState } from "react";
import MenuItem from "@mui/material/MenuItem";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { Select, TextareaAutosize, TextField, Typography } from "@mui/material";
import LeaveService from '../leaveservice';
import moment from "moment";
import AddBoxIcon from "@mui/icons-material/AddBox";
import Chip from "@mui/material/Chip";
import { ToastContext } from "../../../providers/ToastProvider";
import { useContext } from "react";
import { LeaveContext } from "./LeaveProvider";
import { Toast } from 'primereact/toast';
import { useFormik } from "formik";
import * as Yup from "yup";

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

const FieldError = ({ errorText = "" }) => {
  if (errorText) {
    return <p style={{ color: "red" }}>{errorText}</p>;
  }

  return null;
};

const DEFAULT_FORM_VALUES = {
  fromDate: null,
  toDate: null,
  type: "",
  comment: "",
};

const DEFAULT_ERROR_VALUES = {
  fromDate: "",
  toDate: "",
  type: "",
  comment: "",
  formError: "",
};

const leaveService = new LeaveService();
export default function Fullday() {
  const [open, setOpen] = useState(false);
  const [fullday, setFullday] = useState("Fullday_Leave");
  const toast = useContext(ToastContext);
  const [formValues, setFormValues] = useState(DEFAULT_FORM_VALUES);
  const [errorValues, setErrorValues] = useState(DEFAULT_ERROR_VALUES);
  const [leaveHistory, setLeaveHistory] = useState([]);
  const [leavedetails, setLeaveDetails] = useState([]);
  const [holiday, setHoliday] = useState([]);



  const { getLeaveDetails: refreshLeaveDetails, approvedLeaves, requestedLeaves, CasualRequestedLeaves,
    CasualApprovedLeaves, optionalRequestedLeaves, optionalApprovedLeaves } =
    React.useContext(LeaveContext);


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
        .max(15, "must be 15 characters")
        .required("Comment is required"),
    }),
  });

  const newDate = moment(formik.values.fromDate).format("YYYY-MM-DD");
  const newDate1 = moment(formik.values.toDate).format("YYYY-MM-DD");

  React.useEffect(() => {
    leaveService
      .getLeaveDetails("api/leave_application/leave-history/")
      .then((res) => setLeaveHistory(res))
      .catch((err) => console.error(err));
  }, []);

  let idss = 0;
  let id = leaveHistory.map((leave) => {
    idss = leave.id + 1;
  })


  console.log("leaveHistory", leaveHistory)
  console.log("idss", idss)
  
  React.useEffect(() => {
    leaveService
      .getLeaveDetails("api/leave_application/leave-availability/")
      .then((res) => setLeaveDetails(res))
      .catch((err) => console.error(err));
  }, []);

  React.useEffect(() => {
    leaveService
      .getHolidayDetails("api/holiday/")
      .then((res) => setHoliday(res))
      .catch((err) => console.error(err));
  }, []);


  const [options, setOptions] = useState({
    leave_type: { choices: [] },
  });

  const getOptions = () => {
    leaveService
      .getLeaveOptions()
      .then((data) => {
        setOptions(data.options);
      })
      .catch((_) => "There was an error fetching data");
  };

  React.useEffect(() => {
    getOptions();
  }, []);

  const handleFormValueChange = (e) => {
    setFormValues({
      ...formValues,
      [e.target.name]: e.target.value,
    });
  };


  const validateForm = () => {
    // return true if valid else false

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

    setErrorValues(errors);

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

  let EarnedLeave;
  let casualLeave;
  let OptionalLeave;
  leavedetails.map(leavedetail => {
    const leaveType = leavedetail.leave_type_leave;

    if (leaveType === 'Casual leave') {
      casualLeave = leavedetail.available_leaves - CasualRequestedLeaves - CasualApprovedLeaves;
    }

    if (leaveType === 'Earned leave') {
      EarnedLeave = leavedetail.available_leaves - requestedLeaves - approvedLeaves;
      console.log(EarnedLeave)
    }
    if (leaveType === 'Optional leave') {
      OptionalLeave = leavedetail.available_leaves - optionalRequestedLeaves - optionalApprovedLeaves;
    }
  });


  const fromdate1 = new Date(formik.values.fromDate);
  const todate1 = new Date(formik.values.toDate);
  const totalseconds = Math.abs(todate1 - fromdate1) / 1000;
  const total_leavess = Math.floor(totalseconds / (60 * 60 * 24)) + 1;

  const handleSubmit = () => {
    formik.handleSubmit();

    const isOnHoliday = holidayDate.some(date => date === newDate);


    let isvalid = true;
    if (validateForm()) {
      if (fromdateDay === 'Saturday' || fromdateDay === 'Sunday') {
        displayErrorDayname();
        isvalid = false;
      }
      if (todateDay === 'Saturday' || todateDay === 'Sunday') {
        displayErrorDayname();
        isvalid = false;
      }
      if (isOnHoliday) {
        toast.showError("select other day because you are choosing holiday date")
      }
      else if (isvalid) {
        const data = {
          leave_type: formik.values.type,
          from_date: newDate,
          to_date: newDate1,
          comment: formik.values.comment,
          leave: fullday,

        };

        leaveService
          .postLeaveDetails(data)
        // leaveService.postLeaveDetailspatch(data, idss, "request_leave")
          .then((_) => {
            setOpen("");
            refreshLeaveDetails();
            formik.resetForm();
            setFormValues(DEFAULT_FORM_VALUES)
            toast.showSuccess("Fullday Leave Applied Succssfully");
          })
          .catch((err) => {
            console.error(err);
          });
      }
      else {
        toast.showError('No leave balance')
      }

    };
  }

  const displayErrorDayname = () => {
    toast.current.show({ severity: 'error', summary: 'Please choose different day for fromdate,because saturday and sunday are holidays' });

  }
  const displayErrorhoidayname = () => {
    toast.current.show({ severity: 'error', summary: "Your leaves are not available" });

  }

  const handleClickOpen = () => {
    setOpen(true);
  };
  const handleClickClose = () => {
    setOpen(false);
  };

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
        <form>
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
              <Chip
                label="Full Day Leave Application"
                variant="outlined"
                style={{
                  marginLeft: "25%",
                  width: "340px",
                  marginBottom: "10px",
                  fontSize: "20px",
                  fontWeight: "600",
                }}
              />

              <Typography>*Select Type</Typography>
              <Select
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                name="type"
                label="Select Type"
                value={formik.values.type}
                onChange={formik.handleChange}
              // onBlur={formik.handleBlur}
              >
                {options.leave_type.choices.map((name) => (
                  <MenuItem key={name.value} value={name.value}>
                    {name.display_name}
                  </MenuItem>
                ))}
              </Select>
              {formik.errors.type ? <p style={{ color: "red" }}>
                {formik.errors.type}</p> : null}

              <Typography>*From Date</Typography>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DesktopDatePicker
                  sx={{ fullWidth: true }}
                  variant="outlined"
                  size="small"
                  label="From Date"
                  // value={formValues.fromDate}
                  name="fromDate"
                  value={formik.values.fromDate}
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
              {formik.errors.fromDate ? <p style={{ color: "red" }}>
                {formik.errors.fromDate}</p> : null}

              <Typography>*To Date</Typography>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DesktopDatePicker
                  sx={{ fullWidth: true }}
                  variant="outlined"
                  size="small"
                  label="To Date"
                  name="toDate"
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
              {formik.errors.toDate ? <p style={{ color: "red" }}>
                {formik.errors.toDate}</p> : null}

              <Typography>*Comment</Typography>
              <TextareaAutosize
                label="Comment"
                aria-label="minimum height"
                minRows={3}
                //   placeholder="Hardware Requirement"
                style={{ width: "96%" }}
                variant="outlined"
                name="comment"
                value={formik.values.comment}
                onChange={formik.handleChange}
              // onBlur={formik.handleBlur}
              />
              {formik.errors.comment ? <p style={{ color: "red" }}>
                {formik.errors.comment}</p> : null}


              <FieldError key="formError" errorText={errorValues.formError} />
            </Box>

            <Button
              // autoFocus
              // size="large"
              variant="contained"
              // color="success"
              onClick={handleSubmit}
              style={{
                backgroundColor: "#20ad96",
                color: "white",
                marginLeft: "385px",
                width: "90px",
              }}
            >
              Apply
            </Button>

            <Button
              // autoFocus
              onClick={handleClickClose}
              variant="contained"
              style={{
                backgroundColor: "#20ad96",
                color: "white",
                left: "14px"
              }}
            >
              Cancel
            </Button>
            <Toast ref={toast} />
          </Card>
        </form>
      </BootstrapDialog>
    </div>
  );
}

// const leave_history = leaveHistory.map((leave) => {
//   return leave.from_date;
// });

// const isapplied = leave_history.some((date) => date === newDate);

// if (isapplied) {
//   toast.showError(
//     "Already applied"
//   );