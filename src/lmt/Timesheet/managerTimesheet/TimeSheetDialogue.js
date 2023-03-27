import React, { useState, useContext } from 'react';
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
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Checkbox from "@mui/material/Checkbox";
import TextField from "@mui/material/TextField";
import Paper from "@mui/material/Paper";
import Box from "@mui/material/Box";
import { Grid, TextareaAutosize } from '@mui/material';
import LeaveService from "../ManagerServicePage";
import { ToastContext } from '../../../providers/ToastProvider';


const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    padding: theme.spacing(2),
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1),
  },
}));

function BootstrapDialogTitle(props) {
  const { children, onClose, ...other } = props;
  return (
    <DialogTitle sx={{ m: 0, p: 2 }} {...other}>
      {children}
      {onClose ? (
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{
            position: 'absolute',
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
}

BootstrapDialogTitle.propTypes = {
  children: PropTypes.node,
  onClose: PropTypes.func.isRequired,
};

const leaveService = new LeaveService();
function CustomizedDialogs({ data, timeSheetData }) {
  const [open, setOpen] = useState(false);
  const [managerComment, setManagerComment] = useState([]);
  const toast = useContext(ToastContext);

  const handleClickOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };

  const getDay = (dt) => {
    let date = new Date(dt);
    let day = date.toLocaleString("en-us", { weekday: "long" });
    return day;
  };

  let rows = [];
  timeSheetData.forEach((d) => {
    d.timesheet_data.forEach((dayData) => {
      rows.push({
        id: dayData.id,
        project_id: d.project_id,
        project_name: d.project_id_name,
        employee_name: d.employee_name,
        project_code_assign_id: d.project_code_assign_id_name,
        entry_date: dayData.entry_date,
        entry_day: getDay(dayData.entry_date),
        entry_hour: dayData.entry_hour,
        activity: d.activity_name,
        project_part_id: d.project_part_id_name,
        entry_description: dayData.entry_description,
        estimated_hour: d.estimated_hour,
        project_part_id_name: d.project_part_id_name,
        startdate: d.startdate,
        enddate: d.enddate,
        status: d.status,
        employee_id: d.employee_id
      });
    });
  });


  const dt = rows.filter((d) => d.employee_id === data)
  const weekdt = timeSheetData.filter((d) => d.employee_id === data)



  const handleSubmit = () => {
    timeSheetData.filter((d) => d.employee_id === data).map((data, index) => {
      data = {
        ...data,
        approval_status: "Approved",
        manager_comment: managerComment,
      };

      leaveService
        .putTimesheetData(data.id, data)
        .then((res) => {
          toast.showSuccess("TimeSheet Approved    !!!!");
          handleClose();
        })
        .catch((err) => {
          console.log(err);
        })

    });
  };
  const handleSubmitReject = () => {
    timeSheetData.filter((d) => d.employee_id === data).map((data, index) => {
      data = {
        ...data,
        approval_status: "Rejected",
        manager_comment: managerComment,
      };

      leaveService
        .putTimesheetData(data.id, data)
        .then((res) => {
          handleClose();
          toast.showError("TimeSheet Rejected    !!!!");
        })
        .catch((err) => {
          console.log(err);
        });
    });
  };

  return (
    <div>
      <Button variant="outlined" onClick={handleClickOpen}>
        {data}
      </Button>
      <BootstrapDialog
        onClose={handleClose}
        aria-labelledby="customized-dialog-title"
        open={open}
        fullWidth
        maxWidth="lg"
      >
        <BootstrapDialogTitle id="customized-dialog-title" onClose={handleClose}>
          TimeSheet Details for week {weekdt[0].week_startd_date}
        </BootstrapDialogTitle>
        <DialogContent dividers>
          <TableContainer sx={{ display: false }} component={Paper}>
            <Table sx={{ disabled: "true" }} aria-label="simple table">
              <TableHead sx={{ backgroundColor: "#e0e0e0", fontSize: "20px" }}>
                <TableRow style={{ backgroundColor: "#4db6ac" }}>
                  <TableCell
                    align="center"
                    sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                  >
                    Date
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                  >
                    Day
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                  >
                    Project
                  </TableCell>

                  <TableCell
                    align="center"
                    sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                  >
                    Project Code
                  </TableCell>

                  <TableCell
                    align="center"
                    sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                  >
                    Part No
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                  >
                    Activities
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                  >
                    Est. Hours
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                  >
                    Start Date
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                  >
                    End Date
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                  >
                    Status
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                  >
                    Daily Hrs
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{
                      whiteSpace: "normal",
                      wordWrap: "break-word",
                      fontWeight: "600",
                      color: "black",
                      fontSize: "15px",
                    }}
                  >
                    Comments
                    <br />
                  </TableCell>

                  <TableCell
                    align="center"
                    sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                  >
                    Action
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {dt.map((d, index) => {
                  return (
                    <TableRow sx={{ "&:last-child td, &:last-child th": { border: 0 } }} >
                      <TableCell sx={{ whiteSpace: "nowrap" }}> {d.entry_date}</TableCell>
                      <TableCell sx={{ whiteSpace: "nowrap" }}> {d.entry_day}</TableCell>
                      <TableCell sx={{ whiteSpace: "nowrap" }}> {d.project_name}</TableCell>
                      <TableCell sx={{ whiteSpace: "nowrap" }}> {d.project_code_assign_id}</TableCell>
                      <TableCell sx={{ whiteSpace: "nowrap" }}> {d.project_part_id_name}</TableCell>
                      <TableCell sx={{ whiteSpace: "nowrap" }}> {d.activity}</TableCell>
                      <TableCell sx={{ whiteSpace: "nowrap" }}> {d.estimated_hour}</TableCell>
                      <TableCell sx={{ whiteSpace: "nowrap" }}> {d.startdate}</TableCell>
                      <TableCell sx={{ whiteSpace: "nowrap" }}> {d.enddate}</TableCell>
                      <TableCell sx={{ whiteSpace: "nowrap" }}> {d.status}</TableCell>
                      <TableCell sx={{ whiteSpace: "nowrap" }}> {d.entry_hour}</TableCell>
                      <TableCell sx={{ whiteSpace: "nowrap" }}> {d.entry_description}</TableCell>
                      <TableCell sx={{ whiteSpace: "nowrap" }}> Save</TableCell>

                    </TableRow>


                  )
                })}

              </TableBody>

            </Table>
          </TableContainer>


          <Grid container
            sx={{ margin: "0.5%" }}
            direction="row"
            justifyContent="center"
            alignItems="center" spacing={4}>
            <Grid item  >

              <TextField
                multiline
                maxRows={3}
                label="Comment"
                placeholder="Comment"
                onChange={(e) =>
                  setManagerComment(e.target.value)
                }

              />
            </Grid>
            <Grid item >
              <Button
                onClick={handleSubmit}
                variant="contained"
                color="success"
              >
                Approve Selected
              </Button>
            </Grid>
            <Grid item  >
              <Button
                onClick={handleSubmitReject}
                variant="contained"
                color="error"

              >
                Reject Selected
              </Button>
            </Grid>

          </Grid>
        </DialogContent>

      </BootstrapDialog>
    </div>
  );
}

export default CustomizedDialogs;