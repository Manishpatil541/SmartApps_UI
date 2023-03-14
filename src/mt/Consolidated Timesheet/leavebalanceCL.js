import React, { useState, useEffect } from "react";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import LeaveBalanceCLService from "./consolidatedservice";
import Button from "@mui/material/Button";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import styles from "../Consolidated.module.css";
import { InputLabel, Select } from "@mui/material";
import { CSVLink } from "react-csv";
import Box from "@mui/material/Box";
import json from './jsondata.json'
import Grid from '@mui/material/Grid';

const leavebalanceCLService = new LeaveBalanceCLService();
const initialValues = {
  location: "",
  employeetype: "",
  designation: "",
  date: null,
};

function LeavebalanceCL() {
    const [formvalues,setFormValues]=useState(initialValues);
    const [leavedates, setLeaveDates] = React.useState([]);
    const [leaveBalance, setLeaveBalane] = React.useState([]);

    const [options, setOptions] = useState({
      work_zone: { choices: [] },
      employee_type: { choices: [] },
    });

    const handleFormValueChange = (e) => {
        setFormValues({
          ...formvalues,
          [e.target.name]: e.target.value,
        });
      };

      const getOptions = () => {
        leavebalanceCLService
          .getLeavebalanceOptions()
          .then((data) => {
            setOptions(data.options);
          })
          .catch((_) => "There was an error fetching data");
      };
    
      useEffect(() => {
        getOptions();
      }, []);

      useEffect(() => {
          leavebalanceCLService
          .getLeaveReportCL(`api/leave_application/leave-report/EL/?work_zone=${formvalues.location}&employee_type=${formvalues.employeetype}&employee_name01__leave_type=Casual Leave`)
          .then((res) => setLeaveDates(res))
          .catch((err) => console.log(err));
      }, [formvalues.location,formvalues.employeetype]);

      useEffect(() => {
        leavebalanceCLService
          .getLeaveReportEL(`api/leave_application/leave-report/EL/?work_zone=&employee_type=&employee_name01__leave_type=2`)
          .then((res) => setLeaveBalane(res))
          .catch((err) => console.log(err));
      }, [])

      const unique = leaveBalance.filter((obj, index) => {
        return index === leaveBalance.findIndex(o => obj.id === o.id);
      });
      // let leaves = leavedates.filter((data, i) => i === 0)
      const leaves = leavedates.filter((obj, index) => {
        return index === leavedates.findIndex(o => obj.id === o.id);
      });

      const headers = [
        { label: "Employee Id", key: "username" },
        { label: "Employee Name", key: "id" },
        { label: " Location", key: "work_zone" },
        { label: "Employee Type", key: "employee_type" },
        { label: "Gender", key: "gender" },
        { label: "DOJ", key: "doj" },
        { label: "CF", key: "carry_forword_leave" },
        { label: "April-2022", key: "April" },
        { label: "May-2022", key: "May" },
        { label: "June-2022", key: "June" },
        { label: "July-2022", key: "July" },
        { label: "Aug-2022", key: "August" },
        { label: "Sep-2022", key: "September" },
        { label: " Oct-2022", key: "October" },
        { label: "Nov-2022", key: "November" },
        { label: "Dec-2022", key: "December" },
        { label: "Jan-2023", key: "January" },
        { label: "Feb-2023", key: "February" },
        { label: "Mar-2023", key: "March" },
        { label: " EL Total", key: "EL_total" },
      ];
      
      const csvReport = {
        data: unique,
        headers: headers,
        filename: 'LeaveBalanceCL.csv'
      };
      let d = new Date();
      let currentyear = d.getFullYear();
      let comingyear = currentyear + 1;

  return (
    <div>
      <Grid
        container
        direction="row"
        justifyContent="center"
        alignItems="center"
      >
      <label>
        {/* <b>Select Location:</b> */}
      </label>
      <FormControl
        // className={styles.form}
        sx={{ minWidth: 170 }}
        size="small"
      >
        <InputLabel>Select Location</InputLabel>
        <Select
          value={formvalues.location}
          name="location"
          label="Select Location"
          onChange={handleFormValueChange}
        >
          {options.work_zone.choices.map((name) => (
            <MenuItem key={name.value} value={name.value}>
              {name.display_name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      </Grid>
      {/* <br /> */}

      <Grid
        container
        direction="row"
        justifyContent="center"
        alignItems="center"
      >
      {/* <label >
        <b>Employee Type:</b>
      </label> */}
      <FormControl
        // className={styles.forms}
        sx={{ minWidth: 170,mt: 2}}
        size="small"
      >
        <InputLabel>Employee Type</InputLabel>
        <Select
          value={formvalues.employeetype}
          name="employeetype"
         label="Employee Type"
          onChange={handleFormValueChange}
        >
          {options.employee_type.choices.map((name) => (
            <MenuItem key={name.value} value={name.value}>
              {name.display_name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
     </Grid>

     <Grid
        container
        direction="row"
        justifyContent="center"
        alignItems="center"
      >
      <CSVLink {...csvReport}><Button
        sx={{mt:2}}
        variant="contained"
        color="primary">Export</Button>
        </CSVLink>
        </Grid>

        <Grid
        container
        direction="row"
        justifyContent="center"
        alignItems="center"
      >
        <Box
        sx={{
          width: "80%",
          mt:1,
        }}
      >
        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 750 }} aria-label="simple table">
            <TableHead >
              <TableRow sx={{ backgroundColor: "orange" }}>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0, borderLeft:'1px solid black'}}
                >
                  S.NO
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0,borderLeft:'1px solid black' }}
                >
                  Employee Id
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0,borderLeft:'1px solid black' }}
                >
                  Employee Name
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0,borderLeft:'1px solid black' }}
                >
                  Designation
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0,borderLeft:'1px solid black' }}
                >
                  Gender
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0,borderLeft:'1px solid black' }}
                >
                  DOJ
                </TableCell>
                <TableCell className={styles.vertical}
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0,borderLeft:'1px solid black' }}
                >
                  Apr-{currentyear}
                </TableCell>
                <TableCell className={styles.vertical}
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0,borderLeft:'1px solid black' }}
                >
                  May-{currentyear}
                </TableCell>
                <TableCell className={styles.vertical}
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0,borderLeft:'1px solid black' }}
                >
                  Jun-{currentyear}
                </TableCell>  
                <TableCell className={styles.vertical}
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0,borderLeft:'1px solid black' }}
                >
                  Jul-{currentyear}
                </TableCell>
                <TableCell className={styles.vertical}
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0,borderLeft:'1px solid black' }}
                >
                  Aug-{currentyear}
                </TableCell>
                <TableCell className={styles.vertical}
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0,borderLeft:'1px solid black' }}
                >
                  Sep-{currentyear}
                </TableCell>
                <TableCell className={styles.vertical}
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0,borderLeft:'1px solid black' }}
                >
                  Oct-{currentyear}
                </TableCell>
                <TableCell className={styles.vertical}
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0,borderLeft:'1px solid black' }}
                >
                  Nov-{currentyear}
                </TableCell>
                <TableCell className={styles.vertical}
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0,borderLeft:'1px solid black' }}
                >
                  Dec-{currentyear}
                </TableCell>
                <TableCell className={styles.vertical}
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0,borderLeft:'1px solid black' }}
                >
                  Jan-{comingyear}
                </TableCell>
                <TableCell className={styles.vertical}
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0,borderLeft:'1px solid black' }}
                >
                  Feb-{comingyear}
                </TableCell>
                <TableCell className={styles.vertical}
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px" ,padding:0,borderLeft:'1px solid black'}}
                >
                  Mar-{comingyear}
                </TableCell>
                <TableCell 
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0,borderLeft:'1px solid black' }}
                >
                  CL Total Leave
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {leaves.map((balancereport,index)=>{
                return (
                  <TableRow >
                    <TableCell align="center" className={styles.tablecell}>{index+1}</TableCell>
                    <TableCell align="center" className={styles.tablecell} >
                      {balancereport.id}
                    </TableCell>
                    <TableCell align="center" className={styles.tablecell}>
                      {balancereport.username}
                    </TableCell>
                    <TableCell align="center" className={styles.tablecell}>
                      {balancereport.designation}
                    </TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.gender}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>
                      {balancereport.doj}
                    </TableCell>
                     <TableCell align="center" className={styles.tablecell}>{balancereport.April?balancereport.April:0}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.May?balancereport.May:0}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.June?balancereport.June:0}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.July?balancereport.July:0}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.August?balancereport.August:0}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.September?balancereport.September:0}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.October?balancereport.October:0}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.November?balancereport.November:0}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.December?balancereport.December:0}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.January?balancereport.January:0}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.February?balancereport.February:0}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.March?balancereport.March:0}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.El_EL_CF}</TableCell>
                  </TableRow>
                );
                  })}
             
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
      </Grid>
      </div>
  )
}

export default LeavebalanceCL