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
import Box from '@mui/material/Box';
import Card from "@mui/material/Card";
import { TextareaAutosize, TextField } from "@mui/material";
import { useState } from 'react';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import LeaveService from "../lmtservices";
import Chip from '@mui/material/Chip';
import Swipe from  "../Forgotswipe/Forgotswipe"

const leaveService = new LeaveService();
export default function InOuttime() {
  const [open, setOpen] = React.useState(false);
  const [Intime,setIntime]= useState(null);
  const [Outtime,setOuttime]= useState(null);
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

  const handleChange2 = (newValue) => {
    setOuttime(newValue);
  };
  const onSubmitHandle = () => {
    const data = {
      intime:Intime,
      outtime:Outtime,
      user_comment: comment
    };
    leaveService
      .postInOut(data)
      .then((_) => {
        setOpen("");
        setIntime("");
        setOuttime("");
        setcomment("");
      })
      .catch((err) => {
        console.error(err);
      });
  };
  return (
   
          <div style={{ width:"440px",position:"relative",left:"600px",bottom:"200px"}} className="example2">
      
      <Card sx={{ minWidth: 400 ,height:"480px"}}>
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
             <Chip label="In-Time"  style={{width:"160px",marginLeft:" 120px",fontSize:"20px"}}/>
            
            <Typography>   In Time</Typography>
            
            <LocalizationProvider dateAdapter={AdapterDateFns}>
            <DateTimePicker
              sx={{ fullWidth: true }}
              variant="outlined"
              size="small"
              label="In Time"
              value={Intime}
              onChange={(e) => setIntime(e.target.value)}
                
              onChange={handleChange1}
              renderInput={(params) => <TextField {...params} />}
              required
            />
            </LocalizationProvider>    
         
      
            
             <Typography>   Out Time</Typography>
             
             <LocalizationProvider dateAdapter={AdapterDateFns}>
             <DateTimePicker
               sx={{ fullWidth: true }}
               variant="outlined"
               size="small"
               label="Out Time"
               value={Outtime}
               onChange={(e) => setOuttime(e.target.value)}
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
              <Button  style={{width:'180px',backgroundColor:"#20ad96" ,color:"white",marginLeft:"100px" }}  onClick={onSubmitHandle} >Send for Approval</Button>
       </Box>
   </Card>
   <Swipe />
   </div>
    
    
  );
}
