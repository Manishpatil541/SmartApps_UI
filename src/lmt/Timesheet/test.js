import * as React from "react";
import PropTypes from "prop-types";
import Button from "@mui/material/Button";
import { styled } from "@mui/material/styles";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
// import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import Box from "@mui/material/Box";
import { useState } from "react";
import MenuItem from "@mui/material/MenuItem";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
// import Select from '@mui/material/Select';
import { Select, TextareaAutosize, TextField, Typography } from "@mui/material";
import LeaveService from "../lmtservices";
import moment from "moment";
import LeaveHistory from "./leavehistory";
import AddBoxIcon from "@mui/icons-material/AddBox";
import Chip from "@mui/material/Chip";
import { useNavigate } from "react-router-dom";
import { createContext } from "react";
import { ToastContext } from "../../providers/ToastProvider";
import { useContext } from "react";
import Alert from "@mui/material/Alert";
import * as yup from "yup";

// import refresh from "./leavehistory";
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
export default function Fullday({refresh}) {
  const navigate = useNavigate();
  const [open, setOpen] = React.useState(false);
  const [SelectType, setSelectType] = useState(null);
  const [Fromdate, setFormdate] = useState(null);
  const [Todate, setTodate] = useState(null);
  const [comment, setcomment] = useState(null);
  const [fullday, setFullday] = useState("Fullday_Leave");
  const toast = useContext(ToastContext);
  const [Leavedetails, setLeaveDetails] = React.useState([]);
  const initialValues = {
    from_date: "",
    to_date: "",  
    comments: "",
    leave_type: " ",
  };
  const [formValues, setFormValues] = useState(initialValues);
  const [formErrors, setFormErrors] = useState({});
  const [isSubmit, setIsSubmit] = useState(false);

  var newDate = moment(Fromdate).format("YYYY-MM-DD");
  var newDate1 = moment(Todate).format("YYYY-MM-DD");

  React.useEffect(() => {
    leaveService
      .getLeaveDetails("api/leave_application/leave-availability/")
      .then((res) => setLeaveDetails(res))
      .catch((err) => console.error(err));
  }, []);

  const [options, setOptions] = useState({
    leave_type: { choices: [] },
  });

  const onSubmitHandle = () => {
    if (newDate === window.fromdate) {
      toast.showError("You have already applied leaves for this date");
    } else {
      const data = {
        leave_type: SelectType,
        from_date: newDate,
        to_date: newDate1,
        comment: comment,
        leave: fullday,
      };
      leaveService
        .postLeaveDetails(data)
        .then((_) => {
          setOpen("");
          setSelectType("");
          setFormdate("");
          setTodate("");
          setcomment("");
          refresh()
          toast.showSuccess("Fullday Leave Applied Succssfully");
        })
        .catch((err) => {
          console.error(err);
        });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormErrors(validate(formValues));
    setIsSubmit(true);
  };

  React.useEffect(() => {
    console.log(formErrors);
    if (Object.keys(formErrors).length === 0 && isSubmit) {
      console.log(formValues);
    }
  }, [formErrors]);

  const validate = (values) => {
    const errors = {};
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
    if (!values.type) {
      errors.type = "SelectType is required!";
    }
    if (!values.comments) {
      errors.comments = "Comment is required!";
    }
    if (!values.from_date) {
      errors.from_date = "From_Date is required!";
    }
    if (!values.to_date) {
      errors.to_date = "To_Date is required!";
    }
    onSubmitHandle();
    // aviled();
    return errors;
  };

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

  const handleChange = (newValue) => {
    setFormdate(newValue);
  };

  const handleChange1 = (newValue) => {
    setTodate(newValue);
  };

  const handleClickOpen = () => {
    setOpen(true);
  };
  const handleClickClose = () => {
    setOpen(false);
  };

  console.log(SelectType);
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
                name="Select Type"
                label="Select Type"
                value={SelectType}
                onChange={(e) => setSelectType(e.target.value)}
              >
                {options.leave_type.choices.map((name) => (
                  <MenuItem key={name.value} value={name.value}>
                    {name.display_name}
                  </MenuItem>
                ))}
              </Select>
              {SelectType === null ? (
                <p style={{ color: "red" }}>{formErrors.type}</p>
              ) : (
                ""
              )}

              <Typography>*From Date</Typography>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DesktopDatePicker
                  sx={{ fullWidth: true }}
                  variant="outlined"
                  size="small"
                  label="From Date"
                  value={Fromdate}
                  //  onChange={(e) => setFormdate(e.target.value)}
                  onChange={handleChange}
                  renderInput={(params) => (
                    <TextField size="small" {...params} />
                  )}
                />
              </LocalizationProvider>
              {Fromdate === null ? (
                <p style={{ color: "red" }}>{formErrors.from_date}</p>
              ) : (
                ""
              )}

              <Typography>*To Date</Typography>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DesktopDatePicker
                  sx={{ fullWidth: true }}
                  variant="outlined"
                  size="small"
                  label="To Date"
                  value={Todate}
                  // onChange={(e) => setTodate(e.target.value)}
                  onChange={handleChange1}
                  renderInput={(params) => (
                    <TextField size="small" {...params} />
                  )}
                />
              </LocalizationProvider>
              {Todate === null ? (
                <p style={{ color: "red" }}>{formErrors.to_date}</p>
              ) : (
                ""
              )}

              <Typography>*Comment</Typography>
              <TextareaAutosize
                label="Comment"
                aria-label="minimum height"
                minRows={3}
                //   placeholder="Hardware Requirement"
                style={{ width: "96%" }}
                variant="outlined"
                value={comment}
                onChange={(e) => setcomment(e.target.value)}
              />
              {comment === null ? (
                <p style={{ color: "red" }}>{formErrors.comments}</p>
              ) : (
                ""
              )}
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
            <Button
              autoFocus
              onClick={handleSubmit}
              style={{
                backgroundColor: "#20ad96",
                color: "white",
                marginLeft: "395px",
                width: "90px",
              }}
            >
              Apply
            </Button>
          </Card>
        </form>
      </BootstrapDialog>
    </div>
  );
}
