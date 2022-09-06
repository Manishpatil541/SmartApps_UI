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
import LeaveService from "../lmtservices";
import AddBoxIcon from "@mui/icons-material/AddBox";
import Chip from "@mui/material/Chip";
import Appliedcompoffhistory from './appliedcompoffhistory'
 
import { ToastContext } from "../../providers/ToastProvider";
import {  useContext   } from "react";
const leaveService = new LeaveService();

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

export default function Compoffapply() {
  const [open, setOpen] = React.useState(false);
  const [fromdate, setFromdate] = useState(null);
  const [todate, setTodate] = useState(null);
  const [comment, setComment] = useState(null);
  const toast = useContext(ToastContext);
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

  function convertDate(endDate) {
    let date = new Date(endDate),
      month = ("0" + (date.getMonth() + 1)).slice(-2),
      day = ("0" + date.getDate()).slice(-2);
    return [date.getFullYear(), month, day].join("-");
  }

  
     
  
   
  const onSubmitHandle = () => {
    
    convertDate();
     
    var days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    var d = new Date(fromdate);
    var dayName = days[d.getDay()];
  
    
     if(dayName==='Monday'||dayName==='Tuesday'||dayName==='Wednesday'||dayName==='Thursday'||dayName==='Friday')
     {
        alert("Please choose different day ,because you have selected working day(s)");
       
     }
     else
     { 
      
      const data = {
        to_date: todate ? convertDate(todate) : "",
        from_date: fromdate ? convertDate(fromdate) : "",
        comment: comment,
      };
      console.log(data);
  
      leaveService
        .postCompoff(data)
        .then((_) => {
          setComment("");
          setTodate("");
          setFromdate("");
          convertDate();
        })
        toast.showSuccess("CompOff Applied   Succssfully !!!!");
  
 
        setOpen(false);
      };
 
     }
     

  return (
    <div     >
     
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
        <Card style={{boxShadow:"5px 10px 18px #888888",padding:10}}>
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
                onChange={(newValue) => {
                  setFromdate(newValue);
                }}
                // onChange={handleChange1}
                renderInput={(params) => <TextField size="small" {...params} />}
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
                value={todate}
                onChange={(newValue) => {
                  setTodate(newValue);
                }}
                // onChange={handleChange2}
                renderInput={(params) => <TextField size="small" {...params} />}
                required
              />
            </LocalizationProvider>
            <Typography>Comment</Typography>
            <TextareaAutosize
              label="Comment"
              aria-label="minimum height"
              onChange={(e) => setComment(e.target.value)}
              value={comment}
              minRows={3}
              style={{ width: "96%" }}
              variant="outlined"
            />
          </Box>
         
        {/* </DialogContent> */}

        <DialogActions>
           
          <Button  style={{ backgroundColor: "#20ad96", color: "white" }} onClick={onSubmitHandle}>
            Apply
          </Button>
          <Button autoFocus onClick={handleClickClose}  style={{ backgroundColor: "#20ad96", color: "white" }}>
            Cancel
          </Button>
        </DialogActions>
        </Card>
      </BootstrapDialog>
     
      
    </div>
  );
}
