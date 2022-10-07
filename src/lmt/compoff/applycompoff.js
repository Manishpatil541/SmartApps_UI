import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import Button from "@mui/material/Button";
import { styled } from "@mui/material/styles";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogActions from "@mui/material/DialogActions";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import Typography from "@mui/material/Typography";
import { Select, TextareaAutosize, TextField } from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import LeaveService from "../lmtservices";
import AddBoxIcon from "@mui/icons-material/AddBox";
import Chip from "@mui/material/Chip";
import { ToastContext } from "../../providers/ToastProvider";
import { useContext } from "react";
import moment from "moment";
import { Toast } from "primereact/toast";
import CompoffService from "./compoffservice";

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialogContent-root": {
    padding: theme.spacing(2)
  },
  "& .MuiDialogActions-root": {
    padding: theme.spacing(1)
  }
}));

const BootstrapDialogTitle = props => {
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
            color: theme => theme.palette.grey[500]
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
  onClose: PropTypes.func.isRequired
};
const DEFAULT_FORM_VALUES = {
  fromDate: null,
  toDate: null,
  type: "",
  comment: ""
};
const DEFAULT_ERROR_VALUES = {
  fromDate: "",
  toDate: "",
  type: "",
  comment: "",
  formError: ""
};

const compoffservice = new CompoffService();
const leaveService = new LeaveService();

export default function Compoffapply({ compOffDetails, refreshTableData }) {
  const [open, setOpen] = useState(false);
  const toast = useContext(ToastContext);
  const [formValues, setFormValues] = useState(DEFAULT_FORM_VALUES);
  const [errorValues, setErrorValues] = useState(DEFAULT_ERROR_VALUES);
  const [holidays, setHolidays] = React.useState([]);

  React.useEffect(() => {
    leaveService
      .getHolidayDetails("api/holiday/")
      .then(res => setHolidays(res))
      .catch(err => console.error(err));
  }, []);

  const handleOnOpen = () => {
    setOpen(true);
  };
  const handleOnCancel = () => {
    setOpen(false);
  };
  let fromdate_fromat, todate_format;

  function convertDate() {
    fromdate_fromat = moment(formValues.fromDate).format("YYYY-MM-DD");
    todate_format = moment(formValues.toDate).format("YYYY-MM-DD");
  }

  const displayErrorfromdate = () => {
    toast.current.show({
      severity: "error",
      summary: "You have already  Requested  Compoff on this date!!!!"
    });
  };

  const handleFormValueChange = e => {
    setFormValues({
      ...formValues,
      [e.target.name]: e.target.value
    });
  };
  const removeTimezoneOffset = date => {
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
  const validateForm = () => {
    let isValid = true;
    let errors = {};

    if (!formValues.fromDate) {
      errors.fromDate = "From Date is required";
      isValid = false;
    }
    if (!formValues.toDate) {
      errors.toDate = "To  Date is required";
      isValid = false;
    }
    if (!formValues.comment) {
      errors.comment = "comment is required";
      isValid = false;
    }
    if (
      formValues.fromDate &&
      formValues.toDate &&
      formValues.fromDate <= formValues.toDate
    ) {
      const isNewDateNotValid = compOffDetails.some(leaveData =>
        isNotValidDate(
          new Date(leaveData.from_date),
          new Date(leaveData.to_date),
          formValues.fromDate,
          formValues.toDate
        )
      );

      if (isNewDateNotValid) {
        isValid = false;
        displayErrorfromdate();
      }
    }

    setErrorValues(errors);
    return isValid;
  };

  const holidayDate = holidays.map(holiday => {
    return holiday.date;
  });

  const newDate = moment(formValues.fromDate).format("YYYY-MM-DD");
  const days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday"
  ];
  const from_Day =
    formValues.fromDate === null ? null : new Date(formValues.fromDate);
  const fromdateDay = from_Day === null ? "" : days[from_Day.getDay()];

  const to_Day =
    formValues.toDate === null ? null : new Date(formValues.toDate);
  const todateDay = to_Day === null ? "" : days[to_Day.getDay()];

  const onSubmitHandle = () => {
    convertDate();

    const isOnHoliday = holidayDate.some(date => date === newDate);
    console.log(isOnHoliday);
    let isvalid = true;
    if (validateForm()) {
      if (!isOnHoliday) {
        if (
          fromdateDay === "Monday" ||
          fromdateDay === "Tuesday" ||
          fromdateDay === "Wednesday" ||
          fromdateDay === "Thursday" ||
          fromdateDay === "Friday"
        ) {
          displayErrorDayname();
          isvalid = false;
        }
        if (
          todateDay === "Monday" ||
          todateDay === "Tuesday" ||
          todateDay === "Wednesday" ||
          todateDay === "Thursday" ||
          todateDay === "Friday"
        ) {
          displayErrorDayname();
          isvalid = false;
        }
      }

      if (isOnHoliday || isvalid) {
        const data = {
          to_date: todate_format,
          from_date: fromdate_fromat,
          comment: formValues.comment
        };
        console.log(data);
        compoffservice
          .postCompoff(data)
          .then(_ => {
            setOpen("");
            setFormValues(DEFAULT_FORM_VALUES);
            toast.showSuccess("CompOff Applied   Succssfully !!!!");
            refreshTableData();
          })
          .catch(err => {
            console.error(err);
          });
      }
    }
  };

  const displayErrorDayname = () => {
    toast.current.show({
      severity: "error",
      summary:
        "Please choose different day ,because you have selected working day(s)"
    });
  };

  return (
    <div>
      <Button
        variant="contained"
        onClick={handleOnOpen}
        style={{
          top: "38px",
          width: "190px",
          backgroundColor: "#57C4BE",
          color: "white"
        }}
        startIcon={<AddBoxIcon />}
      >
        Apply Compoff
      </Button>
      <BootstrapDialog
        onClose={handleOnCancel}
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
                marginTop: "1ch"
              }
            }}
          >
            <Chip
              className="chipcompoff"
              label="Apply Compoff"
              variant="outlined"
              style={{
                marginLeft: "27%",
                width: "240px",
                marginBottom: "10px",
                fontSize: "20px",
                fontWeight: "600"
              }}
            />

            <Typography>From Date</Typography>
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DesktopDatePicker
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                label="From Date"
                value={formValues.fromDate}
                onChange={value =>
                  handleFormValueChange({
                    target: { name: "fromDate", value: value }
                  })
                }
                renderInput={params => <TextField size="small" {...params} />}
              />
              <FieldError errorText={errorValues.fromDate} />
            </LocalizationProvider>
            <Typography>To Date</Typography>
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DesktopDatePicker
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                label="TO Date"
                value={formValues.toDate}
                onChange={value =>
                  handleFormValueChange({
                    target: { name: "toDate", value: value }
                  })
                }
                renderInput={params => <TextField size="small" {...params} />}
              />
              <FieldError errorText={errorValues.toDate} />
            </LocalizationProvider>

            <Typography>Comment</Typography>
            <TextareaAutosize
              label="Comment"
              aria-label="minimum height"
              minRows={3}
              name="comment"
              style={{ width: "96%" }}
              variant="outlined"
              onChange={handleFormValueChange}
              value={formValues.comment}
            />
            <FieldError key="comment" errorText={errorValues.comment} />
            <FieldError key="formError" errorText={errorValues.formError} />
          </Box>
          <DialogActions>
            <Toast ref={toast} />
            <Button
              style={{ backgroundColor: "#20ad96", color: "white" }}
              onClick={onSubmitHandle}
            >
              Apply
            </Button>
            <Button
              autoFocus
              onClick={handleOnCancel}
              style={{ backgroundColor: "#20ad96", color: "white" }}
            >
              Cancel
            </Button>
          </DialogActions>
        </Card>
      </BootstrapDialog>
    </div>
  );
}
