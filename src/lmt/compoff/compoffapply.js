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


const compoffservice = new LeaveService();
let fromdate_applied = [], todate_applied;
export default function Compoffapply({ refreshTableData }) {
  const [open, setOpen] = useState(false);
  const [fromdate, setFromdate] = useState(null);
  const [todate, setTodate] = useState(null);
  const [comment, setComment] = useState(null);
  const toast = useContext(ToastContext);
  const initialValues = { from_date: "", to_date: "", comments: "" };
  const [formValues, setFormValues] = useState(initialValues);
  const [formErrors, setFormErrors] = useState({});
  const [isSubmit, setIsSubmit] = useState(false);
  const [compOffDetails, setCompoffDetails] = useState([]);
  const newDate = moment(fromdate).format("YYYY-MM-DD");
  const newDate1 = moment(todate).format("YYYY-MM-DD");

  const handleClickOpen = () => {
    setOpen(true);
  };
  const handleClickClose = () => {
    setOpen(false);
  };


  function convertDate(endDate) {
    let date = new Date(endDate),
      month = ("0" + (date.getMonth() + 1)).slice(-2),
      day = ("0" + date.getDate()).slice(-2);
    return [date.getFullYear(), month, day].join("-");
  }

  const displayErrorfromdate = () => {
    toast.current.show({ severity: 'error', summary: 'You have already applied for this date choose some other date to apply' });

  }


  useEffect(() => {

  }, [fromdate])

  function getList() {
    compoffservice
      .getCompoffDetails()
      .then((data) => setCompoffDetails(data))
      .catch((err) => console.error(err));
  }

  useEffect(() => {
    getList();
   
  }, []);

  const validateForm = () => {

  }
  const onSubmitHandle = () => {
    
    convertDate();
    if (validateForm()) {
     console.log("posting the data",);
  } else {
      console.log("form has error");


  }

    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const day = fromdate === null ? null : new Date(fromdate)
    const dayName = day === null ? "" : days[day.getDay()];


    if (dayName === 'Monday' || dayName === 'Tuesday' || dayName === 'Wednesday' || dayName === 'Thursday' || dayName === 'Friday') {
      displayErrorDayname();
    }
    else {

      const data = {
        to_date: todate ? convertDate(todate) : "",
        from_date: fromdate ? convertDate(fromdate) : "",
        comment: comment,
      };
      console.log(data);

      compoffservice
        .postCompoff(data)
        .then((_) => {
          setOpen("")
          setComment("");
          setTodate("");
          setFromdate("");
          convertDate();
          toast.showSuccess("CompOff Applied   Succssfully !!!!");
          refreshTableData()
        })
        .catch((err) => {
          console.error(err);
        });
    };
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormErrors(validate(formValues));
    setIsSubmit(true);

  };

  useEffect(() => {
    // console.log(formErrors);
    if (Object.keys(formErrors).length === 0 && isSubmit) {
      // console.log(formValues);
    }
  }, [formErrors]);



  const validate = (values) => {
    const errors = {};

    compOffDetails.map((compOffDetail) => {
      fromdate_applied = compOffDetail.from_date;
      todate_applied = compOffDetail.to_date;


    });

    if (newDate === fromdate_applied && newDate1 === todate_applied) {
      displayError();

    }
     

   if (!values.comments) {
      errors.comments = "Comment  is required!";
    }
    if (!values.from_date) {
      errors.from_date = "From_Date is required!";
    }
    if (!values.to_date) {
      errors.to_date = "To_Date is required!";
    }


    return errors;
  };

  const displayError = () => {
    toast.current.show({ severity: 'error', summary: 'select some other day because you have already applied for this date' });

  }

  const displayErrorDayname = () => {
    toast.current.show({ severity: 'error', summary: 'Please choose different day ,because you have selected working day(s)' });

  }

  return (

    <div>



      <Button
        variant="contained"
        onClick={handleClickOpen}
        style={{
          top: "38px",
          width: "190px",
          backgroundColor: "#57C4BE",
          color: "white",

        }}
        startIcon={<AddBoxIcon />}
      >
        Apply Compoff
      </Button>
      <BootstrapDialog
        onClose={handleClickClose}
        maxWidth="sm"
        fullWidth
        aria-labelledby="customized-dialog-title"
        open={open}

      >
        {/* <DialogContent dividers> */}

        <form  >
          <Card style={{ boxShadow: "5px 10px 18px #888888", padding: 10 }} >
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
                className="chipcompoff"
                label="Apply Compoff"
                variant="outlined"
                style={{
                  marginLeft: "27%",
                  width: "240px",
                  marginBottom: "10px",
                  fontSize: "20px",
                  fontWeight: "600",

                }}
              />

              <Typography>From Date</Typography>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DesktopDatePicker
                  sx={{ fullWidth: true }}
                  variant="outlined"
                  size="small"
                  label="From Date"
                  value={fromdate}
                  name="from_date"
                  onChange={(newValue) => {
                    setFromdate(newValue);
                  }}
                  // onChange={handleChange1}
                  renderInput={(params) => <TextField size="small" {...params} />}
                  required
                />
              </LocalizationProvider>
              {fromdate === null ? <p style={{ color: "red" }}>{formErrors.from_date}</p> : ''}
              <Typography>To Date</Typography>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DesktopDatePicker
                  sx={{ fullWidth: true }}
                  variant="outlined"
                  size="small"
                  label="To Date"
                  value={todate}
                  name="to_date"
                  onChange={(newValue) => {
                    setTodate(newValue);
                  }}
                  // onChange={handleChange2}
                  renderInput={(params) => <TextField size="small" {...params} />}
                  required
                />
              </LocalizationProvider>
              {todate === null ? <p style={{ color: "red" }}>{formErrors.to_date}</p> : ''}


              <Typography>Comment</Typography>
              <TextareaAutosize
                label="Comment"
                aria-label="minimum height"
                onChange={(e) => setComment(e.target.value)}
                value={comment}
                name="comments"
                style={{ width: "96%" }}
                variant="outlined"
                maxRows={4}

              />
              {comment === null ? <p style={{ color: "red" }}>{formErrors.comments}</p> : ''}

            </Box>



            <DialogActions>
              <Toast ref={toast} />

              <Button style={{ backgroundColor: "#20ad96", color: "white" }} onClick={handleSubmit}>
                Apply
          </Button>
              <Button autoFocus onClick={handleClickClose} style={{ backgroundColor: "#20ad96", color: "white" }}>
                Cancel
          </Button>
            </DialogActions>

          </Card>
        </form>
      </BootstrapDialog>


    </div>
  );
}
