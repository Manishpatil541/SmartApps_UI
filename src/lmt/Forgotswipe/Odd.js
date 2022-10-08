import React, { useState, useEffect, useContext } from "react";
import PropTypes from "prop-types";
import { ToastContext } from "../../providers/ToastProvider";
import ForgotSwipeSevice from "./ForgotSwipeSevice";
import { DialogContent, DialogTitle, DialogActions, Dialog} from "@mui/material";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import { TextareaAutosize, TextField, Card, Box, Chip, Typography, Button, styled} from "@mui/material";
import { DateTimePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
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
  intime: null,
  outtime: null,
  comment: ""
};
const DEFAULT_ERROR_VALUES = {
  intime: null,
  outtime: null,
  comment: ""
};
const forgotSwipeSevice = new ForgotSwipeSevice();
export default function ODD({ refresh }) {
  const [open, setOpen] = useState(false);
  const [formValues, setFormvalues] = useState(DEFAULT_FORM_VALUES);
  const [errorValues, setErrorValues] = useState(DEFAULT_ERROR_VALUES);
  const [swipe_type, setswipe_type] = useState("ODD");
  const toast = useContext(ToastContext);
  const handleClickOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };

  const handleFormValueChange = e => {
    setFormvalues({
      ...formValues,
      [e.target.name]: e.target.value
    });
  };
  const validateFrom = () => {
    let isvalid = true;
    let errors = {};
    if (!formValues.intime) {
      errors.intime = "IN-TIME IS REQUIRED!!!!";
      isvalid = false;
    }
    if (!formValues.outtime) {
      errors.outtime = "OUT-TIME IS REQUIRED!!!!";
      isvalid = false;
    }
    if (!formValues.comment) {
      errors.comment = "Comment IS REQUIRED!!!!";
      isvalid = false;
    }
    setErrorValues(errors);
    return isvalid;
  };

  const FieldError = ({ errorText = "" }) => {
    if (errorText) {
      return <p style={{ color: "red" }}>{errorText}</p>;
    }
    return null;
  };

  const onSubmitHandle = () => {
    if (validateFrom()) {
      const data = {
        intime: formValues.intime,
        outtime: formValues.outtime,
        swipe_type: swipe_type,
        user_comment: formValues.comment
      };
      forgotSwipeSevice
        .postOdd(data)
        .then(_ => {
          setOpen("");
          setFormvalues(DEFAULT_FORM_VALUES);
          refresh();
          toast.showSuccess("ODD Applied Succssfully");
        })

        .catch(err => {
          console.error(err);
        });
    }
  };
  const handleClickClose = () => {
    setOpen(false);
  };
  return (
    <div>
      <Button
        style={{
          height: "40px",
          position: "relative",
          width: "180px",
          fontFamily: "Raleway  Regular",
          fontSize: "20px",
          color: "white",
          backgroundColor: "#57C4BE"
        }}
        onClick={handleClickOpen}
      >
        ODD
      </Button>
      <BootstrapDialog
        onClose={handleClose}
        aria-labelledby="customized-dialog-title"
        open={open}
      >
        <Card
          style={{
            maxWidth: 400,
            padding: "20px 5px",
            margin: "0 auto",
            boxShadow: "5px 10px 18px #888888",
            padding: 20,
            width: "400px",
          
          }}
        >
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
              label="ODD"
              className="chip"
              style={{
                width: "160px",
                marginLeft: " 120px",
                fontSize: "20px",
                position: "relative",
                right: "44px"
              }}
            />

            <Typography>IN-TIME</Typography>

            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DateTimePicker
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                label="IN-TIME"
                value={formValues.intime}
                onChange={value =>
                  handleFormValueChange({
                    target: { name: "intime", value: value }
                  })
                }
                renderInput={params => (
                  <TextField TextField size="small" {...params} />
                )}
                required
              />
              <FieldError errorText={errorValues.intime} />
            </LocalizationProvider>

            <Typography>OUT-TIME</Typography>

            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DateTimePicker
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                label="OUT-TIME"
                value={formValues.outtime}
                onChange={value =>
                  handleFormValueChange({
                    target: { name: "outtime", value: value }
                  })
                }
                renderInput={params => (
                  <TextField TextField size="small" {...params} />
                )}
                required
              />
              <FieldError errorText={errorValues.outtime} />
            </LocalizationProvider>

            <Typography>COMMENT</Typography>
            <TextareaAutosize
              minRows={3}
              style={{ width: "96%" }}
              variant="outlined"
              name="comment"
              value={formValues.comment}
              onChange={handleFormValueChange}
            />
            <FieldError key="comment" errorText={errorValues.comment} />
            <FieldError key="formError" errorText={errorValues.formError} />

            <Button
              style={{
                color: "white",
                backgroundColor: "#20ad96",
                marginTop: "30px"
              }}
              onClick={onSubmitHandle}
            >
              Send for Approval
            </Button>
            <Button
              autoFocus
              onClick={handleClickClose}
              style={{
                backgroundColor: "#20ad96",
                color: "white",
                position: "relative",
                top: "10px"
              }}
            >
              Cancel
            </Button>
          </Box>
        </Card>
      </BootstrapDialog>
    </div>
  );
}
