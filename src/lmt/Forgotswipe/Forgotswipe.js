import * as React from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle'
import InTime from  '../Forgotswipe/intime'
  
  export default function Swipe() {
    const [open, setOpen] = React.useState(false);
  
    const handleClickOpen = () => {
      setOpen(true);
    };
  
    const handleClose = () => {
      setOpen(false);
    };
  
    return (
      <div>
        <Button variant="outlined" onClick={handleClickOpen} className="example2">
      Intime
        </Button>
        <Dialog
          open={open}
          onClose={handleClose}
          aria-labelledby="alert-dialog-title"
          aria-describedby="alert-dialog-description"
        >
         <InTime />
        </Dialog>
      </div>
    );
  }
  
   
  
 

{/* <Table sx={{ minWidth: 300}} aria-label="simple table">
          <TableHead>
            <TableRow sx={{backgroundColor:"#eceff1"}}>
              {/* <TableCell>Employee Name</TableCell> */}
              {/* <TableCell align="left" sx={{ fontWeight: "600",color:"black" }}>S.No</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"black"}}>Swipe Type</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"black" }}>In-Date</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"black" }}>In-Time</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"black" }}>Out-Date</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"black" }}>Out-Time</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"black" }}>User Comment</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"black" }}>Status</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"black" }}>Manager Comment</TableCell>
              <TableCell align="left" sx={{ fontWeight: "600",color:"black" }}>Action</TableCell>
            </TableRow>
          </TableHead> */}
 
{/*            
        </Table> */}
      {/* </TableContainer>  */}  