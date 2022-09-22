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
import {  useContext   } from "react";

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
export default function HalfDay() {
  const [open, setOpen] = React.useState(false);
  const [SelectType, setSelectType] = React.useState("");
  const [Fromdate, setFromdate] = React.useState(null);
  const [comment, setcomment] = React.useState("");
  const [Todate, setTodate] = useState(null);
  const [HalfLeave, setHalfLeave] = useState("Halfday_Leave");
  const toast = useContext(ToastContext)
  const [Leavedetails, setLeaveDetails] = React.useState([]);

  let newDate = moment(Fromdate).format("YYYY-MM-DD");
  // var newDate1 = moment(Todate).utc().format("YYYY-MM-DD");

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
    {Leavedetails.map((Leavedetail) => {
      if (Leavedetail.available_leaves <= 0) {
    const data = {
      leave_type: SelectType,
      from_date: newDate,
      // to_date: newDate1,
      comment: comment,
      leave:HalfLeave
    };
    leaveService
      .postLeaveDetails(data)
      .then((_) => {
        setOpen("");
        setSelectType("");
        setFromdate("");
        setTodate("");
        setcomment("");
        toast.showSuccess("Halfday Leave Applied Succssfully");
      })
      .catch((err) => {
        console.error(err);
      });
    }
    else {
      toast.showError("Sorry , you don't have any Leave to apply  !!!!");
    }
    })}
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
    setFromdate(newValue);
    setTodate(newValue);
  };

  const handleClickOpen = () => {
    setOpen(true);
  };
  const handleClickClose = () => {
    setOpen(false);
  };

  return (
    <div  style={{}}>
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
            {/* <Typography style={{ padding: 5,backgroundColor:"#e0e0e0", textalign:"center"
              ,color:"black",borderRadius:"15px" }} gutterbottom variant="h5">
                Half Day Leave Application
              </Typography> */}

            <Typography>*Select Type</Typography>
            <Select
              sx={{ fullWidth: true }}
              variant="outlined"
              size="small"
              name="Select Type"
              label="Select Type"
              value={SelectType}
              onChange={(e) => setSelectType(e.target.value)}
              required
            >
              {options.leave_type.choices.map((name) => (
                <MenuItem key={name.value} value={name.value}>
                  {name.display_name}
                </MenuItem>
              ))}
            </Select>

            <Typography>*Form Date</Typography>
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DesktopDatePicker
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                label="From Date"
                value={Fromdate}
                // onChange={(e) => setFromdate(e.target.value)}
                onChange={handleChange}
                renderInput={(params) => <TextField size="small" {...params} />}
                required
              />
            </LocalizationProvider>

            {/* <Typography>To Date</Typography>
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DesktopDatePicker
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                label="To Date"
                value={Todate}
                // onChange={(e) => setFromdate(e.target.value)}
                onChange={handleChange}
                renderInput={(params) => <TextField size="small" {...params} />}
                required
              />
            </LocalizationProvider> */}

            <Typography>*Comment</Typography>
            <TextareaAutosize
              label="Hardware Requirement"
              aria-label="minimum height"
              minRows={3}
              value={comment}
              onChange={(e) => setcomment(e.target.value)}
              style={{ width: "96%" }}
              variant="outlined"
            />
          </Box>
        
        
          <Button
            autoFocus
            onClick={handleClickClose}
            style={{ backgroundColor: "#20ad96", color: "white",left:"380px" }}
          >
            Cancel
          </Button> 
          <Button
            autoFocus
            onClick={onSubmitHandle}
            style={{ backgroundColor: "#20ad96", color: "white",marginLeft:"390px",width:"100px"}}
          >
            Apply
          </Button>
           
          </Card>
          
       </BootstrapDialog>
    </div>
  );
}



