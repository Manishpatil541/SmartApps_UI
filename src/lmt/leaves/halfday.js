import * as React from "react";
import { useState } from "react";
import PropTypes from "prop-types";
import Button from "@mui/material/Button";
import { styled } from "@mui/material/styles";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
// import Typography from '@mui/material/Typography';
import Card from "@mui/material/Card";
import Box from "@mui/material/Box";
import { TextareaAutosize, TextField, Typography } from "@mui/material";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import LeaveService from "../lmtservices";
import moment from "moment";
import AddBoxIcon from "@mui/icons-material/AddBox";
import Chip from "@mui/material/Chip";
import { ToastContext } from "../../providers/ToastProvider";
import { useContext } from "react";
import { LeaveContext } from "./LeaveProvider";
import { Toast } from 'primereact/toast';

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

  console.log({
    leaveHistoryFromDate,
    leaveHistoryToDate,
    formValueFromDate,
    formValueToDate,
  });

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
export default function HalfDay() {
  const [open, setOpen] = React.useState(false);
  const [HalfLeave, setHalfLeave] = useState("Halfday_Leave");
  const toast = useContext(ToastContext);
  const [formValues, setFormValues] = useState(DEFAULT_FORM_VALUES);
  const [errorValues, setErrorValues] = React.useState(DEFAULT_ERROR_VALUES);
  const [leaveHistory, setLeaveHistory] = React.useState([]);

  let newDate = moment(formValues.Fromdate).format("YYYY-MM-DD");
  var newDate1 = moment(formValues.Todate).utc().format("YYYY-MM-DD");

  const { getLeaveDetails: refreshLeaveDetails } =
    React.useContext(LeaveContext);

  function getList() {
    leaveService
      .getLeaveDetails("api/leave_application/leave-history/")
      .then((res) => setLeaveHistory(res))
      .catch((err) => console.error(err));
  }
  React.useEffect(() => {
    getList();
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

    console.log(leaveHistory, formValues, errorValues, errors, "aad");
    if (!formValues.type) {
      errors.type = "select type is required";
      isValid = false;
    }
    if (!formValues.fromDate) {
      errors.fromDate = "From Date is required";
      isValid = false;
    }

    if (!formValues.toDate) {
      errors.toDate = "To Date is required";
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
      const isNewDateNotValid = leaveHistory.some((leaveData) =>
        isNotValidDate(
          new Date(leaveData.from_date),
          new Date(leaveData.to_date),
          formValues.fromDate,
          formValues.toDate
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

  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const from_Day = formValues.fromDate === null ? null : new Date(formValues.fromDate)
  const fromdateDay = from_Day === null ? "" : days[from_Day.getDay()];

  // const to_Day = formValues.toDate === null ? null : new Date(formValues.toDate)
  // const todateDay = to_Day === null ? "" : days[to_Day.getDay()];

  const handleSubmit = () => {
    if (validateForm()) {
      if (fromdateDay === 'Saturday' || fromdateDay === 'Sunday') {
        displayErrorDayname();
      }
      // if (todateDay === 'Saturday' || todateDay === 'Sunday' ) {
      //   displayErrorDayname();
      // }
      else
      {
      const data = {
        leave_type: formValues.type,
        from_date: newDate,
        to_date: newDate1,
        comment: formValues.comment,
        leave: HalfLeave,
      };
      leaveService
        .postLeaveDetails(data)
        .then((_) => {
          setOpen("");
          refreshLeaveDetails();
          toast.showSuccess("Fullday Leave Applied Succssfully");
        })
        .catch((err) => {
          console.error(err);
        });
    };
  };
  }
  const displayErrorDayname = () => {
  toast.current.show({ severity: 'error', summary: 'Please choose different day for fromdate,because saturday and sunday are holidays' });
  }
  //   else {
  //     toast.showError("Sorry , you don't have any Leave to apply  !!!!");
  //   }
  //   })}
  // };
  const handleClickOpen = () => {
    setOpen(true);
  };
  const handleClickClose = () => {
    setOpen(false);
  };

  return (
    <div style={{}}>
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
            <Chip
              label="Half Day Leave Application"
              variant="outlined"
              style={{
                marginLeft: "20%",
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
              value={formValues.type}
              onChange={handleFormValueChange}
              required
            >
              {options.leave_type.choices.map((name) => (
                <MenuItem key={name.value} value={name.value}>
                  {name.display_name}
                </MenuItem>
              ))}
            </Select>
            <FieldError errorText={errorValues.type} />

            <Typography>*Form Date</Typography>
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DesktopDatePicker
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                label="From Date"
                value={formValues.fromDate}
                onChange={(value) =>
                  handleFormValueChange({
                    target: { name: "fromDate", value: value },
                  })
                }
                renderInput={(params) => <TextField size="small" {...params} />}
                required
              />
              <FieldError errorText={errorValues.fromDate} />
            </LocalizationProvider>

            <Typography>To Date</Typography>
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DesktopDatePicker
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                label="To Date"
                value={formValues.toDate}
                onChange={(value) =>
                  handleFormValueChange({
                    target: { name: "toDate", value: value },
                  })
                }
                renderInput={(params) => <TextField size="small" {...params} />}
                required
              />
              <FieldError errorText={errorValues.toDate} />
            </LocalizationProvider>

            <Typography>*Comment</Typography>
            <TextareaAutosize
              label="Hardware Requirement"
              aria-label="minimum height"
              minRows={3}
              name="comment"
              onChange={handleFormValueChange}
              value={formValues.comment}
            />
            <FieldError key="comment" errorText={errorValues.comment} />

            <FieldError key="formError" errorText={errorValues.formError} />
          </Box>

          <Button
            autoFocus
            onClick={handleClickClose}
            style={{
              backgroundColor: "#20ad96",
              color: "white",
              left: "380px",
            }}
          >
            Cancel
          </Button>
          <Toast ref={toast} />
          <Button
            autoFocus
            onClick={handleSubmit}
            style={{
              backgroundColor: "#20ad96",
              color: "white",
              marginLeft: "390px",
              width: "100px",
            }}
          >
            Apply
          </Button>
        </Card>
      </BootstrapDialog>
    </div>
  );
}
