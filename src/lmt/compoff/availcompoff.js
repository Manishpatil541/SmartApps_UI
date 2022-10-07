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
import MenuItem from "@mui/material/MenuItem";
import { Select, TextareaAutosize, TextField } from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import LeaveService from "../lmtservices";
import AddBoxIcon from "@mui/icons-material/AddBox";
import Chip from "@mui/material/Chip";
import Availedcompoffhistory from "./availedcompoffhistory";
import { ToastContext } from "../../providers/ToastProvider";
import { useContext } from "react";
import moment from "moment";
import CompoffService from "./compoffservice";
import Compoffavailability from "./compoffavailability";
import { Toast } from "primereact/toast";
 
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
 
 
let leavesavailable, total_leaves;
export default function Availcompoff({ refreshTableData }) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(0);
  const toast = useContext(ToastContext);
  const initialValues = {
    from_date: null,
    to_date: null,
    comments: "",
    type: ""
  };
  const [formValues, setFormValues] = useState(initialValues);
  const [formErrors, setFormErrors] = useState({});
  const [isSubmit, setIsSubmit] = useState(false);
  const [compOffDetails, setCompoffDetails] = useState([]);
  const [compoffAvalied, setCompoffAvalied] = useState([]);
  const [holidays, setHolidays] = React.useState([]);

  const handleClickOpen = () => {
    setOpen(true);
  };
  const handleClickClose = () => {
    setOpen(false);
  };

  const [options, setOptions] = useState({
    leave_type: { choices: [] }
  });

  let fromdate_fromat, todate_format;
  function convertDate() {
    fromdate_fromat = moment(formValues.from_date).format("YYYY-MM-DD");
    todate_format = moment(formValues.to_date).format("YYYY-MM-DD");
  }

  const fromdate = new Date(formValues.from_date);
  const todate = new Date(formValues.to_date);
  const totalseconds = Math.abs(todate - fromdate) / 1000;
  let total_leavess = Math.floor(totalseconds / (60 * 60 * 24)) + 1;
  const days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday"
  ];
  const fromDateDay = days[fromdate.getDay()];
  const toDateDay = days[todate.getDay()];

  if (fromDateDay === "Friday" && toDateDay === "Monday") {
    total_leavess = total_leavess - 2;
  }

  useEffect(() => {
    getList();
  }, []);

  function getList() {
    compoffservice
      .getCompoffavailabelDetails()
      .then(res => setCompoffDetails(res))
      .catch(err => console.error(err));

    compOffDetails.map(compOffDetail => {
      leavesavailable =
        compOffDetail.available_compoff - compOffDetail.requested_compoff;
    });
  }

  function getListAvaliedCompof() {
    compoffservice
      .getCompoffavaliedlDetails()
      .then(res => setCompoffAvalied(res))
      .catch(err => console.error(err));
  }
  useEffect(() => {
    getListAvaliedCompof();
  }, []);

  React.useEffect(() => {
    leaveService
      .getHolidayDetails("api/holiday/")
      .then(res => setHolidays(res))
      .catch(err => console.error(err));
  }, []);
  const avaliedcompoff = compoffAvalied.map(compoffAvail => {
    return compoffAvail.from_date;
  });

  const newDate = moment(formValues.from_date).format("YYYY-MM-DD");
  const compoff = avaliedcompoff.some(date => date === newDate);

  const holidayDate = holidays.map(holiday => {
    return holiday.date;
  });

  const isOnHoliday = holidayDate.some(date => date === newDate);
 

  const displayErrorDayname = () => {
    toast.current.show({
      severity: "error",
      summary:
        "Select Difffernt Date to apply!!!!"
    });
  };

  const displayErrorHoliday= () => {
    toast.current.show({
      severity: "error",
      summary:
        "You are applying  on holiday"
    });
  };
  const displayErrorCompoff= () => {
    toast.current.show({
      severity: "error",
      summary:
        "You are already requested compoff on this date"
    });
  };
  const displayErrorCompoffAvailable= () => {
    toast.current.show({
      severity: "error",
      summary:
        "You don't have any compoff to apply!!!!"
    });
  };
  const onSubmitHandle = () => {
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
    } else if (!(leavesavailable >= 1 && total_leavess <= leavesavailable)) {
      displayErrorCompoffAvailable();
      isValid = false;
    }

    if (isValid) {
      const data = {
        leave_type: formValues.type,
        to_date: todate_format,
        from_date: fromdate_fromat,
        comment: formValues.comments,
        total_leaves: total_leavess
      };

      compoffservice
        .postAvail(data)
        .then(_ => {
          refreshTableData();
          setOpen("");
          convertDate();
          setFormValues(initialValues);
          getList();
          toast.showSuccess("CompOff Applied   Succssfully !!!!");
        })
        .catch(err => {
          console.error(err);
        });
    }
  };

  const getOptions = () => {
    compoffservice
      .getCompoffOptions()
      .then(data => {
        setOptions(data.options);
      })
      .catch(_ => "There was an error fetching data");
  };

  useEffect(() => {
    getOptions();
  }, []);

  const handleFormvalues = e => {
    setFormValues({
      ...formValues,
      [e.target.name]: e.target.value
    });
  };
  const handleSubmit = e => {
    e.preventDefault();
    setFormErrors(validate(formValues));
    setIsSubmit(true);
  };

  useEffect(() => {
    console.log(formErrors);
    if (Object.keys(formErrors).length === 0 && isSubmit) {
      console.log(formValues);
    }
  }, [formErrors]);

  const validate = values => {
    getList();
    const errors = {};
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
    if (!values.comments) {
      errors.comments = "Comment is required!";
    }
    if (!values.from_date) {
      errors.from_date = "From Date is required!";
    }
    if (!values.to_date) {
      errors.to_date = "To Date is required!";
    }
    if (!values.type) {
      errors.type = "SelectType is required!";
    }

    onSubmitHandle();

    return errors;
  };

  const displayError = () => {
    toast.current.show({
      severity: "error",
      summary: "Select Difffernt Date to apply!!!!"
    });
  };
  return (
    <>
      <Button
        variant="contained"
        sx={{ width: "5%" }}
        onClick={handleClickOpen}
        style={{
          top: "38px",
          width: "190px",
          backgroundColor: "#57C4BE",
          color: "white"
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
                  marginTop: "1ch"
                }
              }}
            >
              <Chip
                label=" Avail Compoff"
                variant="outlined"
                style={{
                  marginLeft: "27%",
                  width: "240px",
                  marginBottom: "10px",
                  fontSize: "20px",
                  fontWeight: "600"
                }}
              />

              <Typography>Select Type</Typography>
              <Select
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                name="type"
                label="Select Type"
                value={formValues.type}
                onChange={handleFormvalues}
                required
              >
                {options.leave_type.choices.map(name => (
                  <MenuItem value={name.value}>{name.display_name}</MenuItem>
                ))}
              </Select>
              {formValues.type === "" ? (
                <p style={{ color: "red" }}>{formErrors.type}</p>
              ) : (
                ""
              )}

              <Typography>From Date</Typography>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DesktopDatePicker
                  sx={{ fullWidth: true }}
                  variant="outlined"
                  size="small"
                  label="From Date"
                  name="from_date"
                  value={formValues.from_date}
                  onChange={value =>
                    handleFormvalues({
                      target: { name: "from_date", value: value }
                    })
                  }
                  renderInput={params => <TextField size="small" {...params} />}
                  required
                />
              </LocalizationProvider>
              {formValues.from_date === null ? (
                <p style={{ color: "red" }}>{formErrors.from_date}</p>
              ) : (
                ""
              )}

              <Typography>To Date</Typography>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DesktopDatePicker
                  sx={{ fullWidth: true }}
                  variant="outlined"
                  size="small"
                  label="To Date"
                  name="to_date"
                  value={formValues.to_date}
                  onChange={value =>
                    handleFormvalues({
                      target: { name: "to_date", value: value }
                    })
                  }
                  renderInput={params => <TextField size="small" {...params} />}
                  required
                />
              </LocalizationProvider>

              {formValues.to_date === null ? (
                <p style={{ color: "red" }}>{formErrors.to_date}</p>
              ) : (
                ""
              )}

              <Typography>Comment</Typography>
              <TextareaAutosize
                minRows={3}
                style={{ width: "96%" }}
                variant="outlined"
                name="comments"
                value={formValues.comments}
                onChange={handleFormvalues}
              />
              {formValues.comments === "" ? (
                <p style={{ color: "red" }}>{formErrors.comments}</p>
              ) : (
                ""
              )}

              <DialogActions>
                <Toast ref={toast} />
                <Button
                  autoFocus
                  onClick={handleSubmit}
                  style={{
                    backgroundColor: "#20ad96",
                    color: "white",
                    left: "249px"
                  }}
                >
                  Apply
                </Button>
                <Button
                  style={{
                    backgroundColor: "#20ad96",
                    color: "white",
                    marginLeft: "269px",
                    width: "100px"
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
