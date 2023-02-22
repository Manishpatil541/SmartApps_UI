import React, { useState, useContext,useEffect } from "react";
import PropTypes from "prop-types";
import { ToastContext } from "../../../providers/ToastProvider";
import ForgotSwipeSevice from "../ForgotSwipeSevice";
import { DialogTitle, Dialog } from "@mui/material";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import { TextareaAutosize, TextField, Card, Box, Chip, Typography, Button, styled } from "@mui/material";
import { DateTimePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import styles from "../ManagerForgotswipe.module.css"
import { useFormik } from "formik";
import * as Yup from "yup";
import CircularProgress from '@mui/material/CircularProgress';
import moment from "moment";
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

const forgotSwipeSevice = new ForgotSwipeSevice();
export default function InOuttime({ refresh,combineDates }) {
  const [open, setOpen] = useState(false);
  const [swipe_type, setswipe_type] = useState("In and Out");
  const toast = useContext(ToastContext);
  const [loading, setLoading] = useState(true);
  const [forgotSwipe, setForgotswipe] = useState([]);
  useEffect(() => {
    getList();
  }, []);

  function getList() {
    forgotSwipeSevice
      .getfotgotswipe("api/forget_swipe/Forget_swipe/")
      .then(res => setForgotswipe(res))
      .catch(err => console.error(err));
  }

  const formik = useFormik({
    initialValues: {
      intime: null,
      outtime: null,
      comment: ""
    },
    onSubmit: (values) => {
      setLoading(false)
      if (dateExists === true) {
        displayError();

      }
      if (dateExists === false) {
      const data = {
        intime: formik.values.intime,
        outtime: formik.values.intime,
        swipe_type: swipe_type,
        user_comment: formik.values.comment
      };
      forgotSwipeSevice
        .postInOuttime(data)
        .then(_ => {
          setLoading(true)
          setOpen("");
          refresh();
          formik.resetForm();
          toast.showSuccess("In and Out Applied Succssfully");
        })
        .catch(err => {
          console.error(err);
        });
      }
    },
    validationSchema: Yup.object({
      intime: Yup.string().required("InTime is required").nullable(true),
      outtime: Yup.string().required("OutTime is required").nullable(true),
      comment: Yup.string()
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
  };
  const handleClickClose = () => {
    setOpen(false);
    formik.resetForm();
  };
  
  const dateConvert = moment(formik.values.intime).format("YYYY-MM-DD")
  const dateConvert1 = moment(formik.values.outtime).format("YYYY-MM-DD")
  const dates = combineDates;
  const dateExists = dates.some(date => date === dateConvert || date === dateConvert1);
  const displayError = () => {
    toast.current.show({
      severity: "error",
      summary: `Already applied on this ${dateConvert} date`
    });
  };

  return (
    <div>
      <Button size="large" variant="contained" onClick={handleClickOpen} style={{ whiteSpace: "nowrap", width: "120px" }}> IN-OUT-TIME </Button>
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
            <Chip label="IN-OUT TIME"  sx={{ fontSize: "20px" , maxWidth:"140px", position:"relative",left:"120px" }} />
            <Typography>* IN-TIME</Typography>
            <TextField
              sx={{ fullWidth: true }}
              variant="outlined"
              size="small"
              label=""
              type="datetime-local"
              name="intime"
              value={formik.values.intime}
              onBlur={formik.handleBlur}
              onChange={formik.handleChange}

            />
            {formik.touched.intime && formik.errors.intime ? <p style={{ color: "red" }}>
              {formik.errors.intime}</p> : null}
            <Typography>* OUT-TIME</Typography>
            <TextField
              sx={{ fullWidth: true }}
              variant="outlined"
              size="small"
              label=""
              type="datetime-local"
              name="outtime"
              onBlur={formik.handleBlur}
              value={formik.values.outtime}
              onChange={formik.handleChange}
            />
            {formik.touched.outtime && formik.errors.outtime ? <p style={{ color: "red" }}>
              {formik.errors.outtime}</p> : null}
            <Typography>* COMMENT</Typography>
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
              <Toast ref={toast} />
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
            {!loading && <> <CircularProgress disableShrink sx={{ position: "relative", left: "200px", top: "20px" }} /><p style={{ position: "relative", left: "200px" }} >Loading ...</p>  </>}

          </Box>
        </Card>
      </BootstrapDialog>
    </div >
  );
}
