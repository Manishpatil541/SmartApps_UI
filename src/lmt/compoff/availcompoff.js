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
import { useState } from "react";
import { Select, TextareaAutosize, TextField } from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";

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

export default function Availcompoff() {
  const [open, setOpen] = React.useState(false);
  const [value, setValue] = React.useState(0);
  const [Fromdate, setFromdate] = useState(null);
  const [Todate, setTodate] = useState(null);

  const handleClickOpen = () => {
    setOpen(true);
  };
  const handleClickClose = () => {
    setOpen(false);
  };

  const handleChange1 = (newValue) => {
    setFromdate(newValue);
  };

  const handleChange2 = (newValue) => {
    setTodate(newValue);
  };

  return (
    <div>
      <Button
        variant="contained"
        sx={{ width: "5%" }}
        onClick={handleClickOpen}
        style={{position:"relative",top:"48px"}}
      >
        New
      </Button>
      <BootstrapDialog
        onClose={handleClickClose}
        maxWidth="sm"
        fullWidth
        aria-labelledby="customized-dialog-title"
        open={open}
      >
        {/* <BootstrapDialogTitle id="customized-dialog-title" onClose={handleClose}>
          Modal title
        </BootstrapDialogTitle> */}
        <DialogContent dividers>
          <Card
            style={{
              maxWidth: 700,
              padding: "20px 5px",
              margin: "0 auto",
            
            }}
          >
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
              <Typography
                style={{
                  padding: 5,
                  backgroundColor: "#f57f17",
                  textAlign: "center",
                  color: "white",
                }}
                gutterBottom
                variant="h5"
              >
                Avail Compoff
              </Typography>

              <Typography>Select Type</Typography>
              <Select
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                name="Select Type"
                label="Select Type"
                // value={SelectType}
                // onChange={(e) => setSelectType(e.target.value)}
                required
              ></Select>

              <Typography>From Date</Typography>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DesktopDatePicker
                  sx={{ fullWidth: true }}
                  variant="outlined"
                  size="small"
                  label="Form Date"
                  value={Fromdate}
                  onChange={(e) => setFromdate(e.target.value)}
                  // onChange={handleChange1}
                  renderInput={(params) => <TextField {...params} />}
                  required
                />
              </LocalizationProvider>

              <Typography>To Date</Typography>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DesktopDatePicker
                  sx={{ fullWidth: true }}
                  variant="outlined"
                  size="small"
                  label="To Date"
                  value={Todate}
                  onChange={(e) => setTodate(e.target.value)}
                  // onChange={handleChange2}
                  renderInput={(params) => <TextField {...params} />}
                  required
                />
              </LocalizationProvider>

              <Typography>Comment</Typography>
              <TextareaAutosize
                label="Hardware Requirement"
                aria-label="minimum height"
                minRows={3}
                //   placeholder="Hardware Requirement"
                style={{ width: "96%" }}
                variant="outlined"
                // value={comment}
                // onChange={(e) => setcomment(e.target.value)}
              />
            </Box>
            {/* <Button variant="contained" sx={{ marginLeft: "40%" }}>
                Apply
              </Button> */}
          </Card>
        </DialogContent>
        <DialogActions>
          <Button autoFocus onClick={handleClickClose} variant="contained">
            Cancel
          </Button>
          <Button variant="contained">Apply</Button>
        </DialogActions>
      </BootstrapDialog>
    </div>
  );
}
