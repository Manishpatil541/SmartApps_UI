import React, { useState, useContext } from "react";
import PropTypes from "prop-types";
import { ToastContext } from "../../../providers/ToastProvider";
import ForgotSwipeSevice from "../ForgotSwipeSevice";
import {   DialogTitle,   Dialog } from "@mui/material";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import { TextareaAutosize, TextField, Card, Box, Chip, Typography, Button, styled } from "@mui/material";
import { DateTimePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import styles from "../ManagerForgotswipe.module.css"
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

const forgotSwipeSevice = new ForgotSwipeSevice();
export default function InOuttime({ refresh }) {
  const [open, setOpen] = useState(false);
  const [swipe_type, setswipe_type] = useState("In and Out");
  const toast = useContext(ToastContext);

  const formik = useFormik({
    initialValues: {
      intime: null,
      outtime: null,
      comment: ""
    },
    onSubmit: (values) => {
      console.log(values)
    },
    validationSchema: Yup.object({
      intime: Yup.string().required("InTime   is required").nullable(true),
      outtime: Yup.string().required("OutTime is required").nullable(true),
      comment: Yup.string()
        .max(16, "must be 16 characters")
        .required("Comment is required"),
    }),
  });
  const handleClickOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };

  const onSubmitHandle = () => {
    formik.handleSubmit() 
      const data = {
        intime: formik.values.intime,
        outtime: formik.values.intime,
        swipe_type: swipe_type,
        user_comment: formik.values.comment
      };
      forgotSwipeSevice
        .postInOuttime(data)
        .then(_ => {
          setOpen("");
          refresh();
          formik.resetForm();
          toast.showSuccess("In and Out Applied Succssfully");
        })
        .catch(err => {
          console.error(err);
        });
    
  };
  const handleClickClose = () => {
    setOpen(false);
  };
  return (
    <div>
      <Button size="large" variant="contained" onClick={handleClickOpen} > IN-OUT-TIME </Button>
      <BootstrapDialog
        onClose={handleClose}
        aria-labelledby="customized-dialog-title"
        open={open}
      >
        <Card className={styles.card}>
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
            <Chip label="IN-OUT TIME" className="chip" sx={{fontSize:"20px"}} />
            <Typography>IN-TIME</Typography>

            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DateTimePicker
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                label="IN-TIME"
                value={formik.values.intime}
                onBlur={formik.handleBlur}
                onChange={(value) =>
                  formik.handleChange({
                    target: { name: "intime", value: value },
                  })
                }
                renderInput={params => (
                  <TextField   size="small" {...params} />
                )}
                required
              />

            </LocalizationProvider>
            {formik.touched.intime && formik.errors.intime ? <p style={{ color: "red" }}>
              {formik.errors.intime}</p> : null}
            <Typography>OUT-TIME</Typography>

            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DateTimePicker
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                label="OUT-TIME"
                onBlur={formik.handleBlur}
                value={formik.values.outtime}
                onChange={(value) =>
                  formik.handleChange({
                    target: { name: "outtime", value: value },
                  })
                }
                renderInput={params => (
                  <TextField   size="small" {...params} />
                )}
                required
              />
              {formik.touched.outtime && formik.errors.outtime ? <p style={{ color: "red" }}>
                {formik.errors.outtime}</p> : null}
            </LocalizationProvider>

            <Typography>COMMENT</Typography>
            <TextareaAutosize
              minRows={3}
              style={{ width: "96%" }}
              variant="outlined"
              name="comment"
              value={formik.values.comment}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.touched.comment && formik.errors.comment ? <p style={{ color: "red" }}>
              {formik.errors.comment}</p> : null}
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
