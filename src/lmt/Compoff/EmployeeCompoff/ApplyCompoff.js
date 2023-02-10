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
import { connect } from "react-redux";
import * as Yup from "yup";
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import CircularProgress from '@mui/material/CircularProgress';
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

function Compoffapply({ compOffDetails, refreshTableData, user }) {
  const [open, setOpen] = useState(false);
  const toast = useContext(ToastContext);
  const [holidays, setHolidays] = useState([]);
  const [compOffDetailss, setCompoffDetails] = useState([]);
  const [loading, setLoading] = useState(true);

  function getList() {
    user && compoffservice
      .getCompoffDetails(`api/comp_off/applied_compoff_history/?employee_name=${user.id}`)
      .then(data => setCompoffDetails(data))
      .catch(err => console.error(err));
  }

  useEffect(() => {
    getList();
  }, []);

  
  const formik = useFormik({
    initialValues: {
      fromDate: null,
      toDate: null,
      comment: ""
    },
    onSubmit: (values) => {
      setLoading(false)
      const isAlreadyApplied = compOffDetailss.some((date) => date.from_date == fromdate_fromat && date.to_date == todate_format)
      if (isAlreadyApplied) {
        displayErrorfromdate();
      }
      else {
        const data = {
          to_date: todate_format,
          from_date: fromdate_fromat,
          comment: formik.values.comment
        };

        compoffservice
          .postCompoff(data)
          .then(_ => {
            setLoading(true)
            setOpen("");
            toast.showSuccess("CompOff Applied   Succssfully !!!!");
            refreshTableData();
          })
          .catch(err => {
            console.error(err);
          });

      }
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
    formik.resetForm();
  };

  const displayErrorfromdate = () => {
    toast.current.show({
      severity: "error",
      summary: "You have already  Requested  Compoff on this date!!!!"
    });
  };


  const holidayDate = holidays.map(holiday => {
    return holiday.date;
  });

  const onSubmitHandle = () => {
   formik.handleSubmit()

  };

  function disableWeekdays(date) {
    let formatedDate = moment(date).format("YYYY-MM-DD")
    let isVallid = holidayDate.some(d => formatedDate === d)
    return date.getDay() === 1 && !isVallid || date.getDay() === 2 && !isVallid || date.getDay() === 3 && !isVallid || date.getDay() === 4 && !isVallid || date.getDay() === 5 && !isVallid;
  }
  let fromdate_fromat = moment(formik.values.fromDate).format("YYYY-MM-DD");
  let todate_format = moment(formik.values.toDate).format("YYYY-MM-DD");
  return (
    <div>
      <Button
        variant="contained"
        onClick={handleOnOpen}
        style={{
          width: "190px",
          backgroundColor: "#57C4BE",
          color: "white",
          position:"relative",
          left:"40px"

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

            <Typography>* From Date</Typography>
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DesktopDatePicker
                sx={{ fullWidth: true }}
                shouldDisableDate={disableWeekdays}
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
            <Typography>* To Date</Typography>
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DesktopDatePicker
                sx={{ fullWidth: true }}
                shouldDisableDate={disableWeekdays}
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
            <Typography>* Comment</Typography>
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
          {!loading && <>  <CircularProgress disableShrink sx={{ position: "relative", left: "270px", bottom: "30px" }} /><p style={{ position: "relative", left: "260px",bottom: "30px" }} >Loading ...</p>  </>}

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

export default connect(mapStateToProps)(Compoffapply);
