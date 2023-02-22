import React, { useState, useEffect, useContext } from "react";
import PropTypes from "prop-types";
import { ToastContext } from "../../../providers/ToastProvider";
import ForgotSwipeSevice from "../ForgotSwipeSevice";
import { DialogTitle, Dialog } from "@mui/material";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import {
  TextareaAutosize,
  TextField,
  Card,
  Box,
  Chip,
  Typography,
  Button,
  styled,
} from "@mui/material";
import { DateTimePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import styles from "../ManagerForgotswipe.module.css";
import { useFormik } from "formik";
import * as Yup from "yup";
import moment from "moment";
import CircularProgress from "@mui/material/CircularProgress";
import { Toast } from "primereact/toast";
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

const forgotSwipeSevice = new ForgotSwipeSevice();
export default function InTime({ refresh, combineDates }) {
  const [open, setOpen] = useState(false);
  const [swipe_type, setswipe_type] = useState("In Time");
  const toast = useContext(ToastContext);
  const [forgotSwipe, setForgotswipe] = useState([]);
  const [loading, setLoading] = useState(true);

  const formik = useFormik({
    initialValues: {
      intime: null,
      comment: "",
    },
    onSubmit: (values) => {
      setLoading(false)
      if (dateExists === true) {
        displayError();

      }
      if (dateExists === false) {
        const data = {
          intime: formik.values.intime,
          swipe_type: swipe_type,
          user_comment: formik.values.comment,
        };
        forgotSwipeSevice
          .postIntime(data)
          .then((_) => {
            setLoading(true);
            setOpen("");
            refresh();
            formik.resetForm();
            toast.showSuccess("In Time Applied Succssfully");
          })
          .catch((err) => {
            console.error(err);
          });
      }
    },
    validationSchema: Yup.object({
      intime: Yup.string().required("InTime   is required").nullable(true),
      comment: Yup.string().required("Comment is required"),
    }),
  });
  useEffect(() => {
    getList();
  }, []);

  function getList() {
    forgotSwipeSevice
      .getfotgotswipe("api/forget_swipe/Forget_swipe/")
      .then((res) => setForgotswipe(res))
      .catch((err) => console.error(err));
  }
  const handleClickOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };
  const handleClickClose = () => {
    setOpen(false);
    formik.resetForm();
  };

  const dateConvert = moment(formik.values.intime).format("YYYY-MM-DD")
  const dates = combineDates;
  const dateExists = dates.some(date => date === dateConvert);
  const displayError = () => {
    toast.current.show({
      severity: "error",
      summary: `Already applied on this ${dateConvert} date`
    });
  };

  const onSubmitHandle = () => {
    formik.handleSubmit();
  }

  return (
    <div>
      <Button
        onClick={handleClickOpen}
        variant="contained"
        style={{ whiteSpace: "nowrap", width: "120px" }}
      >
        IN-TIME
      </Button>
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
                marginTop: "1ch",
              },
            }}
          >
            <Chip label="IN-TIME"   sx={{ fontSize: "20px", maxWidth:"120px", position:"relative",left:"130px" }} />
            <Typography>* IN-TIME</Typography>
            <TextField
              sx={{ fullWidth: true }}
              variant="outlined"
              size="small"
              type="datetime-local"
              // label="IN-TIME"
              placeholder="IN-Time"
              name="intime"
              value={formik.values.intime}
              onBlur={formik.handleBlur}
              onChange={formik.handleChange}
            />
            {formik.touched.intime && formik.errors.intime ? (
              <p style={{ color: "red" }}>{formik.errors.intime}</p>
            ) : null}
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
                marginTop: "30px",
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
                top: "10px ",
              }}
            >
              Cancel
            </Button>
            {!loading && (
              <>
                {" "}
                <CircularProgress
                  disableShrink
                  sx={{ position: "relative", left: "200px", top: "20px" }}
                />
                <p style={{ position: "relative", left: "200px" }}>
                  Loading ...
                </p>{" "}
              </>
            )}
          </Box>
        </Card>
      </BootstrapDialog>
    </div>
  );
}
