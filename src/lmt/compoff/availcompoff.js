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
import MenuItem from "@mui/material/MenuItem";
import { Select, TextareaAutosize, TextField } from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import LeaveService from "../lmtservices";
import AddBoxIcon from "@mui/icons-material/AddBox";
import Chip from "@mui/material/Chip";
import Availedcompoffhistory from './availedcompoffhistory'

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
export default function Availcompoff() {
  const [open, setOpen] = React.useState(false);
  const [value, setValue] = React.useState(0);
  const [selectType, setSelectType] = useState("");
  const [Fromdate, setFromdate] = useState(null);
  const [Todate, setTodate] = useState(null);
  const [comment, setComment] = useState("");
  const [Compoffdetails, setCompoffDetails] = React.useState([]);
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

  const [options, setOptions] = useState({
    leave_type: { choices: [] },
  });

  function convertDate(endDate) {
    let date = new Date(endDate),
      month = ("0" + (date.getMonth() + 1)).slice(-2),
      day = ("0" + date.getDate()).slice(-2);
    return [date.getFullYear(), month, day].join("-");
  }
  React.useEffect(() => {
    leaveService
      .getCompoffavailabelDetails("api/comp_off/compoff_availability/")
      .then((res) => setCompoffDetails(res))
      .catch((err) => console.error(err));
  }, []);
   

  const onSubmitHandle = () => {
    convertDate();

    {Compoffdetails.map((Compoffdetail) => {

   if(Compoffdetail.available_compoff>=1)
 {
       const data = {
      leave_type: selectType,
      to_date: Todate ? convertDate(Todate) : "",
      from_date: Fromdate ? convertDate(Fromdate) : "",
      comment: comment,
    };
    console.log(data);

    leaveService
      .postAvail(data)
      .then((_) => {
        setOpen("");
        setSelectType("");
        setComment("");
        setTodate("");
        setFromdate("");
        convertDate();
      })
      .catch((err) => {
        console.error(err);
      });
  }
  else
  {
    alert("Sorry, You don't have any compoff!!!!");
  }
})};
  }

  const getOptions = () => {
    leaveService
      .getCompoffOptions()
      .then((data) => {
        setOptions(data.options);
      })
      .catch((_) => "There was an error fetching data");
  };

  React.useEffect(() => {
    getOptions();
  }, []);

  return (
    <div style={{}}>
    
      <Button
        variant="contained"
        sx={{ width: "5%" }}
        onClick={handleClickOpen}
        // style={{position:"relative",top:"48px"}}
        style={{
          top: "38px",
          width: "190px",
          backgroundColor: "#57C4BE",
          color: "white",
        }}
        startIcon={<AddBoxIcon />}
      >
        Avail Compoff
      </Button>
      <BootstrapDialog
        onClose={handleClickClose}
        maxWidth="sm"
        fullWidth
        aria-labelledby="customized-dialog-title"
        open={open}
      >
        {/* <DialogContent dividers> */}
          {/* <Card
            style={{
              maxWidth: 700,
              padding: "20px 5px",
              margin: "0 auto",
            
            }}
          > */}
          <Card style={{boxShadow:"5px 10px 18px #888888",padding:10}}>
          <Box                                          //boxShadow:"5px 10px 18px #888888"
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
              label=" Avail Compoff"
              variant="outlined"
              style={{
                marginLeft: "27%",
                width: "240px",
                marginBottom: "10px",
                fontSize: "20px",
                fontWeight: "600",
              }}
            />
            {/* <Typography
                style={{
                  padding: 5,
                  backgroundColor: "#f57f17",
                   textalign: "center",
                  color: "white",
                }}
                gutterbottom
                variant="h5"
              >
                Avail Compoff
              </Typography> */}

            <Typography>Select Type</Typography>
            <Select
              sx={{ fullWidth: true }}
              variant="outlined"
              size="small"
              name="Select Type"
              label="Select Type"
              value={selectType}
              onChange={(e) => setSelectType(e.target.value)}
              required
            >
              {options.leave_type.choices.map((name) => (
                <MenuItem value={name.value}>{name.display_name}</MenuItem>
              ))}
            </Select>

            <Typography>From Date</Typography>
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DesktopDatePicker
                sx={{ fullWidth: true }}
                variant="outlined"
                size="small"
                label="Form Date"
                value={Fromdate}
                onChange={(e) => setFromdate(e.target.value)}
                onChange={handleChange1}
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
                value={Todate}
                onChange={(e) => setTodate(e.target.value)}
                onChange={handleChange2}
                renderInput={(params) => <TextField  size="small" {...params} />}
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
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />
            <DialogActions>
            <Button autoFocus onClick={handleClickClose}  style={{ backgroundColor: "#20ad96", color: "white",left:"249px" }}>
            Cancel
          </Button>
          <Button  style={{  backgroundColor: "#20ad96", color: "white",marginLeft:"269px",width:"100px"  }}
           onClick={onSubmitHandle}>
            Apply
          </Button>
          </DialogActions>
          </Box>
          </Card>
          </BootstrapDialog>
        {/* </DialogContent> */}
        
         
      
      
    </div>
  );
}
