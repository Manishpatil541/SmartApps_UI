import React, { useState, useEffect, useContext, useRef } from "react";
import { Toast } from "primereact/toast";
import CompoffService from "../CompoffService";
import { ToastContext } from "../../../providers/ToastProvider";
import PropTypes from "prop-types";
import { Card, Box, Typography, Button, styled } from "@mui/material";
import {
  DialogContent,
  DialogTitle,
  DialogActions,
  Dialog
} from "@mui/material";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import { Select, TextareaAutosize, TextField, Chip } from "@mui/material";
import { DateTimePicker, LocalizationProvider, DesktopDatePicker } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import LeaveService from "../../holidays/holidayservice";
import AddBoxIcon from "@mui/icons-material/AddBox";
import moment from "moment";
import { useFormik } from "formik";
import * as Yup from "yup";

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


const compoffservice = new CompoffService();
const leaveService = new LeaveService();

export default function Compoffapply({ compOffDetails, refreshTableData }) {
  const [open, setOpen] = useState(false);
  const toast = useContext(ToastContext);
  const [holidays, setHolidays] = useState([]);

  const colol ={
    backgroundColor:"blue"
  }
  const formik = useFormik({
    initialValues: {
      fromDate: null,
      toDate: null,
      comment: ""
    },
    onSubmit: (values) => {
      console.log(values)
    },
    validationSchema: Yup.object({
      fromDate: Yup.string().required("From Date is required").nullable(true),
      toDate: Yup.string().required("To Date is required").nullable(true),
      comment: Yup.string()
        .required("Comment is required"),
    }),
  });

  useEffect(() => {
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
    fromdate_fromat = moment(formik.values.fromDate).format("YYYY-MM-DD");
    todate_format = moment(formik.values.toDate).format("YYYY-MM-DD");
  }

  const displayErrorfromdate = () => {
    toast.current.show({
      severity: "error",
      summary: "You have already  Requested  Compoff on this date!!!!"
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

  const validateForm = () => {
    let isValid = true;
    let errors = {};

    if (
      formik.values.fromDate &&
      formik.values.toDate &&
      formik.values.fromDate <= formik.values.toDate
    ) {
      const isNewDateNotValid = compOffDetails.some(leaveData =>
        isNotValidDate(
          new Date(leaveData.from_date),
          new Date(leaveData.to_date),
          formik.values.fromDate,
          formik.values.toDate
        )
      );

      if (isNewDateNotValid) {
        isValid = false;
        displayErrorfromdate();
      }
    }


    return isValid;
  };

  const holidayDate = holidays.map(holiday => {
    return holiday.date;
  });

  const newDate = moment(formik.values.fromDate).format("YYYY-MM-DD");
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
    formik.values.fromDate === null ? null : new Date(formik.values.fromDate);
  const fromdateDay = from_Day === null ? "" : days[from_Day.getDay()];

  const to_Day =
    formik.values.toDate === null ? null : new Date(formik.values.toDate);
  const todateDay = to_Day === null ? "" : days[to_Day.getDay()];

  const onSubmitHandle = () => {

    formik.handleSubmit()
    convertDate();
    const isOnHoliday = holidayDate.some(date => date === newDate);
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
          comment: formik.values.comment
        };

        compoffservice
          .postCompoff(data)
          .then(_ => {
            setOpen("");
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
      duration: 102000,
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
          width: "190px",
          backgroundColor: "#57C4BE",
          color: "white",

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
                value={formik.values.fromDate}
                onBlur={formik.handleBlur}
                onChange={(value) =>
                  formik.handleChange({
                    target: { name: "fromDate", value: value },
                  })
                }
                renderInput={params => <TextField size="small" {...params} />}
              />

            </LocalizationProvider>
            {formik.touched.fromDate && formik.errors.fromDate ? <p style={{ color: "red" }}>
              {formik.errors.fromDate}</p> : null}
            <Typography>To Date</Typography>
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DesktopDatePicker
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                label="TO Date"
                value={formik.values.toDate}
                onBlur={formik.handleBlur}
                onChange={(value) =>
                  formik.handleChange({
                    target: { name: "toDate", value: value },
                  })
                }
                renderInput={params => <TextField size="small" {...params} />}
              />

            </LocalizationProvider>
            {formik.touched.toDate && formik.errors.toDate ? <p style={{ color: "red" }}>
              {formik.errors.toDate}</p> : null}
            <Typography>Comment</Typography>
            <TextareaAutosize
              label="Comment"
              aria-label="minimum height"
              minRows={3}
              name="comment"
              style={{ width: "96%" }}
              variant="outlined"
              value={formik.values.comment}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}

            />
            {formik.touched.comment && formik.errors.comment ? <p style={{ color: "red" }}>
              {formik.errors.comment}</p> : null}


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
