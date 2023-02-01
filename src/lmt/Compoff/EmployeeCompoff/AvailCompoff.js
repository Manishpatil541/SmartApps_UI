import React, { useState, useEffect, useContext } from "react";
import PropTypes from "prop-types";
import CompoffService from "../CompoffService";
import LeaveService from "../../holidays/holidayservice";
import { Toast } from "primereact/toast";
import { ToastContext } from "../../../providers/ToastProvider";
// import CloseIcon from "@mui/icons-material";
import {
  IconButton,
  Card,
  Box,
  Typography,
  Tab,
  Tabs,
  Grid,
  Button,
  styled,
  MenuItem,
  Select,
  TextareaAutosize,
  TextField,
  Chip,
  DialogContent,
  DialogTitle,
  DialogActions,
  Dialog,
} from "@mui/material";
import {
  DateTimePicker,
  LocalizationProvider,
  DesktopDatePicker,
} from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import AddBoxIcon from "@mui/icons-material/AddBox";
import moment from "moment";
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
          {/* <CloseIcon /> */}
        </IconButton>
      ) : null}
    </DialogTitle>
  );
};

BootstrapDialogTitle.propTypes = {
  children: PropTypes.node,
  onClose: PropTypes.func.isRequired,
};

const compoffservice = new CompoffService();
const leaveService = new LeaveService();
let leavesavailable, total_leaves;
export default function Availcompoff({ refreshTableData }) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(0);
  const toast = useContext(ToastContext);
  const [compOffDetails, setCompoffDetails] = useState([]);
  const [compoffAvalied, setCompoffAvalied] = useState([]);
  const [holidays, setHolidays] = useState([]);

  const formik = useFormik({
    initialValues: {
      from_date: null,
      to_date: null,
      comments: "",
      type: "",
    },
    onSubmit: (values) => {
      convertDate();
      let isValid = true;
  
      if (fromDateDay === "Saturday" || fromDateDay === "Sunday") {
        displayErrorDayname();
        isValid = false;
      } else if (toDateDay === "Saturday" || toDateDay === "Sunday") {
        displayErrorDayname();
        isValid = false;
      } else if (isOnHoliday) {
        displayErrorHoliday();
        isValid = false;
      } else if (compoff) {
        displayErrorCompoff();
        isValid = false;
      } else if (leavesavailable >= 1 && total_leavess <= leavesavailable) {
        displayErrorCompoffAvailable();
        isValid = false;
      }
  
      if (isValid) {
        const data = {
          leave_type: formik.values.type,
          to_date: todate_format,
          from_date: fromdate_fromat,
          comment: formik.values.comments,
          total_leaves: total_leavess,
        };
  
        compoffservice
          .postAvail(data)
          .then((_) => {
            refreshTableData();
            setOpen("");
            formik.resetForm();
            convertDate();
            getList();
            toast.showSuccess("CompOff Applied   Succssfully !!!!");
          })
          .catch((err) => {
            console.error(err);
          });
      }
    },
    validationSchema: Yup.object({
      type: Yup.string().required("select type is required"),
      from_date: Yup.string().required("From Date is required").nullable(true),
      to_date: Yup.string().required("To Date is required").nullable(true),
      comments: Yup.string().required("Comment is required"),
    }),
  });
  const handleClickOpen = () => {
    setOpen(true);
  };
  const handleClickClose = () => {
    setOpen(false);
  };

  const [options, setOptions] = useState({
    leave_type: { choices: [] },
  });

  let fromdate_fromat, todate_format;
  function convertDate() {
    fromdate_fromat = moment(formik.values.from_date).format("YYYY-MM-DD");
    todate_format = moment(formik.values.to_date).format("YYYY-MM-DD");
  }

  const fromdate = new Date(formik.values.from_date);
  const todate = new Date(formik.values.to_date);
  const totalseconds = Math.abs(todate - fromdate) / 1000;
  let total_leavess = Math.floor(totalseconds / (60 * 60 * 24)) + 1;
  const days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  const fromDateDay = days[fromdate.getDay()];
  const toDateDay = days[todate.getDay()];

  useEffect(() => {
    getList();
  }, []);

  function getList() {
    compoffservice
      .getCompoffavailabelDetails("api/comp_off/compoff_availability/")
      .then((res) => setCompoffDetails(res))
      .catch((err) => console.error(err));

    compOffDetails &&
      compOffDetails.map((compOffDetail) => {
        leavesavailable =
          compOffDetail.available_compoff - compOffDetail.requested_compoff;
      });
  }

  function getListAvaliedCompof() {
    compoffservice
      .getCompoffavaliedlDetails("api/comp_off/avail_compoff/")
      .then((res) => setCompoffAvalied(res))
      .catch((err) => console.error(err));
  }
  useEffect(() => {
    getListAvaliedCompof();
  }, []);

  useEffect(() => {
    leaveService
      .getHolidayDetails("api/holiday/")
      .then((res) => setHolidays(res))
      .catch((err) => console.error(err));
  }, []);
  const avaliedcompoff =
    compoffAvalied &&
    compoffAvalied.map((compoffAvail) => {
      return compoffAvail.from_date;
    });

  const newDate = moment(formik.values.from_date).format("YYYY-MM-DD");
  const compoff = avaliedcompoff.some((date) => date === newDate);

  const holidayDate =
    holidays &&
    holidays.map((holiday) => {
      return holiday.date;
    });

  const isOnHoliday = holidayDate.some((date) => date === newDate);

  const displayErrorDayname = () => {
    toast.current.show({
      severity: "error",
      summary:
        "Select Difffernt Date to apply Because selecting Saturday or Sunday!!!!",
    });
  };

  const displayErrorHoliday = () => {
    toast.current.show({
      severity: "error",
      summary: "You are applying  on holiday",
    });
  };
  const displayErrorCompoff = () => {
    toast.current.show({
      severity: "error",
      summary: "You are already requested compoff on this date",
    });
  };
  const displayErrorCompoffAvailable = () => {
    toast.current.show({
      severity: "error",
      summary: "You don't have any compoff to apply!!!!",
    });
  };
  const onSubmitHandle = () => {
    formik.handleSubmit();
     
  };

  const getOptions = () => {
    compoffservice
      .getCompoffOptions()
      .then((data) => {
        setOptions(data.options);
      })
      .catch((_) => "There was an error fetching data");
  };

  useEffect(() => {
    getOptions();
  }, []);

  const displayError = () => {
    toast.current.show({
      severity: "error",
      summary: "Select Difffernt Date to apply!!!!",
    });
  };


  function disableWeekends(date) {
    let formatedDate = moment(date).format("YYYY-MM-DD")
    return date.getDay() === 0 || date.getDay() === 6 || holidayDate.some(d => formatedDate === d);
  }
  return (
    <>
      <Button
        variant="contained"
        sx={{ width: "5%" }}
        onClick={handleClickOpen}
        style={{
          width: "190px",
          backgroundColor: "#57C4BE",
          color: "white",
        }}
        startIcon={<AddBoxIcon />}
      >
        Avail Compoff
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
            <Box //boxShadow:"5px 10px 18px #888888"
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
              <Chip
                className="chipcompoff"
                label=" Avail Compoff"
                variant="outlined"
                style={{
                  marginLeft: "27%",
                  width: "240px",
                  marginBottom: "10px",
                  fontSize: "20px",
                  fontWeight: "600",
                }}
              />

              <Typography>Select Type</Typography>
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
                {options.leave_type.choices &&
                  options.leave_type.choices.map((name) => (
                    <MenuItem value={name.value}>{name.display_name}</MenuItem>
                  ))}
              </Select>
              {formik.touched.type && formik.errors.type ? (
                <p style={{ color: "red" }}>{formik.errors.type}</p>
              ) : null}

              <Typography>From Date</Typography>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DesktopDatePicker
                  sx={{ fullWidth: true }}
                  shouldDisableDate={disableWeekends}
                  variant="outlined"
                  size="small"
                  label="From Date"
                  value={formik.values.from_date}
                  onBlur={formik.handleBlur}
                  onChange={(value) =>
                    formik.handleChange({
                      target: { name: "from_date", value: value },
                    })
                  }
                  renderInput={(params) => (
                    <TextField size="small" {...params} />
                  )}
                  required
                />
              </LocalizationProvider>
              {formik.touched.from_date && formik.errors.from_date ? (
                <p style={{ color: "red" }}>{formik.errors.from_date}</p>
              ) : null}
              <Typography>To Date</Typography>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DesktopDatePicker
                  sx={{ fullWidth: true }}
                  shouldDisableDate={disableWeekends}
                  variant="outlined"
                  size="small"
                  label="To Date"
                  onBlur={formik.handleBlur}
                  value={formik.values.to_date}
                  onChange={(value) =>
                    formik.handleChange({
                      target: { name: "to_date", value: value },
                    })
                  }
                  renderInput={(params) => (
                    <TextField size="small" {...params} />
                  )}
                  required
                />
              </LocalizationProvider>

              {formik.touched.to_date && formik.errors.to_date ? (
                <p style={{ color: "red" }}>{formik.errors.to_date}</p>
              ) : null}

              <Typography>Comment</Typography>
              <TextareaAutosize
                minRows={3}
                style={{ width: "96%" }}
                variant="outlined"
                name="comments"
                value={formik.values.comments}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.comments && formik.errors.comments ? (
                <p style={{ color: "red" }}>{formik.errors.comments}</p>
              ) : null}
              <DialogActions>
                <Toast ref={toast} />
                <Button
                  autoFocus
                  onClick={onSubmitHandle}
                  style={{
                    backgroundColor: "#20ad96",
                    color: "white",
                    left: "249px",
                  }}
                >
                  Apply
                </Button>
                <Button
                  style={{
                    backgroundColor: "#20ad96",
                    color: "white",
                    marginLeft: "269px",
                    width: "100px",
                  }}
                  onClick={handleClickClose}
                >
                  Cancel
                </Button>
              </DialogActions>
            </Box>
          </Card>
        </form>
      </BootstrapDialog>
      {/* </DialogContent> */}
    </>
  );
}
