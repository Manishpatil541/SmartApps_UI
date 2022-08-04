import * as React from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import TextField from '@mui/material/TextField';
import DialogTitle from '@mui/material/DialogTitle';
import Slide from '@mui/material/Slide';
import Fab from '@mui/material/Fab';
import AddIcon from '@mui/icons-material/Add';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import { styled } from '@mui/material/styles';
import { FormControl } from '@mui/material';
import { DateTimePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';


const Transition = React.forwardRef(function Transition(props, ref) {
    return <Slide direction="up" ref={ref} {...props} />;
});

export default function RequirementDialog() {
    const [open, setOpen] = React.useState(false);
    const [toDate, setToDate] = React.useState(null);

    const handleClickOpen = () => {
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };

    const Item = styled(Paper)(({ theme }) => ({
        backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
        ...theme.typography.body2,
        padding: theme.spacing(1),
        textAlign: 'center',
        color: theme.palette.text.secondary,
    }));

    return (
        <div>
            <Fab
                onClick={handleClickOpen}
                sx={{ marginTop: "0px", marginBottom: "8px", zIndex: 0 }}
                size='medium'
                color="secondary"
                variant="extended">
                <AddIcon sx={{ mr: 0.7 }} />
                POST
            </Fab>
            <Dialog
                // sx={{backgroundColor:"azure"}}
                open={open}
                TransitionComponent={Transition}
                keepMounted
                onClose={handleClose}
                aria-describedby="alert-dialog-slide-description"
            >
                <Box sx={{ backgroundColor: " " }}>
                    <DialogTitle
                        sx={{
                            backgroundColor: "#d1c4e9",
                            marginLeft: "22px",
                            marginRight: "22px",
                            marginTop: "10px",
                            borderRadius: "15px"
                        }} id="customized-dialog-title"
                        onClose={handleClose}>
                        Requirement  Details
                    </DialogTitle>

                    <DialogContent sx={{ width: "500px" }}  >
                        <TextField
                            sx={{ marginTop: "5px" }}
                            size='small'
                            fullWidth id="outlined-basic"
                            label="Title"
                            multiline
                            variant="outlined" />

                        <TextField
                            sx={{ marginTop: "10px" }}
                            size='small'
                            fullWidth
                            id="outlined-basic"
                            multiline
                            rows={2}
                            label="Skil/Tools Required" variant="outlined" />
                        <TextField
                            sx={{ marginTop: "10px" }}
                            size='small'
                            fullWidth
                            id="outlined-basic"
                            multiline
                            rows={5}
                            label="Roles & Responsibilities"
                            variant="outlined" />
                        <TextField
                            //  InputProps={ }
                            sx={{ marginTop: "10px" }}
                            size='small'
                            fullWidth
                            id="outlined-basic"
                            label="Recriter Details"
                            multiline
                            rows={2}
                            variant="outlined" />
                        <FormControl sx={{ marginTop: "10px" }} fullWidth size="small">
                            <LocalizationProvider dateAdapter={AdapterDateFns}>
                                <DateTimePicker
                                    label="Start Date "
                                    sx={{ backgroundColor: "white" }}
                                    value={toDate}
                                    onChange={(newValue) => {
                                        setToDate(newValue);
                                    }}
                                    renderInput={(params) => <TextField size='small' {...params} />}
                                />
                            </LocalizationProvider>
                        </FormControl>
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={handleClose}>Close</Button>
                        <Button onClick={handleClose}>Post</Button>
                    </DialogActions>
                </Box>

            </Dialog>
        </div>
    );
}
