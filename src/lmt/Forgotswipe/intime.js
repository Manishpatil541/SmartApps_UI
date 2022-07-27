import * as React from 'react';
import PropTypes from 'prop-types';
import Button from '@mui/material/Button';
import { styled } from '@mui/material/styles';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import Typography from '@mui/material/Typography';
 
import Card from "@mui/material/Card";
import { TextareaAutosize, TextField } from "@mui/material";
import { useState } from 'react';
 import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import LeaveService from "../lmtservices";
import Chip from '@mui/material/Chip';
import Box from '@mui/material/Box';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Swipe from  "../Forgotswipe/Forgotswipe"
 
const bull = (
  <Box
    component="span"
    sx={{ display: 'inline-block', mx: '2px', transform: 'scale(0.8)' }}
  >
    •
  </Box>
);
 
const leaveService = new LeaveService();
export default function InTime() {
  console.log('called')
  const [open, setOpen] = React.useState(false);
  const [InTime,setIntime]= useState(null);
  const [comment, setcomment] = useState("");
  const handleClickOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };
  const handleChange1 = (newValue) => {
    setIntime(newValue);
  };

  
  const onSubmitHandle = () => {
    const data = {
      InTime:InTime,
      user_comment: comment
    };
    leaveService
      .postIntime(data)
      .then((_) => {
        setOpen("");
        setIntime("");
        setcomment("");
      })
      .catch((err) => {
        console.error(err);
      });
  };

  return (
    <div style={{ width:"460px",position:"relative",left:"850px",bottom:"830px"}} className="example2">
      
       <Card sx={{ minWidth: 400 ,height:"380px"}}>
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
       <Chip label="IN-TIME"  style={{width:"160px",marginLeft:" 120px",fontSize:"20px"}}/>
       
              <Typography>In Time</Typography> 
              <LocalizationProvider dateAdapter={AdapterDateFns}>
             <DateTimePicker
               sx={{ fullWidth: true }}
               variant="outlined"
               size="small"
               label=" In Time"
               value={InTime}
               onChange={(e) => setIntime(e.target.value)}
               onChange={handleChange1}
               renderInput={(params) => <TextField {...params} />}
               required
             />
             </LocalizationProvider>     
           
               
              <Typography>Comment</Typography>
              <TextareaAutosize
                label="Hardware Requirement"
                aria-label="minimum height"
                minRows={3}
                style={{ width: "96%" }}
                variant="outlined"
                value={comment}
                onChange={(e) => setcomment(e.target.value)}
              />
               
        </Box>
        <Button  style={{width:'180px',backgroundColor:"#20ad96" ,color:"white",marginLeft:"130px",top:"20px" }}
                 onClick={onSubmitHandle} >Send for Approval</Button>
    </Card>
    <Swipe />
    </div>
  );
}
