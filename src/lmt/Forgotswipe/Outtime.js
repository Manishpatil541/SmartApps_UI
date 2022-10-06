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
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import { TextareaAutosize, TextField } from "@mui/material";
import { useState } from "react";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import LeaveService from "../lmtservices";
import Chip from "@mui/material/Chip";
import { ToastContext } from "../../providers/ToastProvider";
import { useContext } from "react";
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

const leaveService = new LeaveService();
export default function Outtime({ refresh }) {
  const [open, setOpen] = React.useState(false);
  const [Outtime, setOuttime] = useState(null);
  const [comment, setcomment] = useState("");
  const [swipe_type, setswipe_type] = useState("Out time");
  const toast = useContext(ToastContext);
  const handleClickOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };
  const handleChange1 = newValue => {
    setOuttime(newValue);
  };

  const onSubmitHandle = () => {
    const data = {
      outtime: Outtime,
      swipe_type: swipe_type,
      user_comment: comment
    };
    leaveService.postOuttime(data).then(_ => {
      setOpen("");
      setOuttime("");
      setcomment("");
      refresh();
    });
    toast.showSuccess("Out Time Applied Succssfully");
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
          whiteSpace: "nowrap",
          fontFamily: "Raleway  Regular",
          fontSize: "20px",
          color: "white",
          backgroundColor: "#57C4BE"
        }}
        onClick={handleClickOpen}
      >
        OUT-TIME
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
            padding: 20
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
              label="OUT-TIME"
              className="chip"
              style={{
                width: "160px",
                marginLeft: " 120px",
                fontSize: "20px",
                position: "relative",
                right: "44px"
              }}
            />

            <Typography>OUT-TIME</Typography>

            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DateTimePicker
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                label=" OUT-TIME "
                value={Outtime}
                // onChange={(e) => setIntime(e.target.value)}
                onChange={handleChange1}
                renderInput={params => <TextField size="small" {...params} />}
                required
              />
            </LocalizationProvider>

            <Typography>COMMENT</Typography>
            <TextareaAutosize
              label="Hardware Requirement"
              aria-label="minimum height"
              minRows={3}
              //   placeholder="Hardware Requirement"
              style={{ width: "96%" }}
              variant="outlined"
              value={comment}
              onChange={e => setcomment(e.target.value)}
            />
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
              style={{ backgroundColor: "#20ad96", color: "white" }}
            >
              Cancel
            </Button>
          </Box>
        </Card>
      </BootstrapDialog>
    </div>
  );
}
