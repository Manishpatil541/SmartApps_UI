import React, { useState, useEffect } from "react";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import LeaveBalanceCompoffService from "./consolidatedservice";
import Button from "@mui/material/Button";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import styles from "../Consolidated.module.css";
import { Select } from "@mui/material";
import { CSVLink } from "react-csv";
import Box from "@mui/material/Box";

const leavebalancecompoffservice = new LeaveBalanceCompoffService();
const initialValues = {
  location: "",
  employeetype: "",
  designation: "",
  date: null,
};

function LeavebalanceCompoff() {
    const [formvalues,setFormValues]=useState(initialValues);
    const [leavedates, setLeaveDates] = React.useState([]);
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
        leavebalancecompoffservice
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
        leavebalancecompoffservice
          .getLeaveReport(`api/leave_application/leave-report/EL//?work_zone=${formvalues.location}&employee_type=${formvalues.employeetype}`)
          .then((res) => setLeaveDates(res))
          .catch((err) => console.log(err));
      }, [formvalues.location,formvalues.employeetype]);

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
        { label: "Qtr 1", key: "Qtr_1" },
        { label: " Qtr 2", key: "Qtr_2" },
        { label: "Qtr 3", key: "Qtr_3" },
        { label: " Qtr 4", key: "Qtr_4" },
        { label: "EL+EL CF", key: "El_EL_CF" },
        { label: " EL bal", key: "available_leave" },
      ];
      
      const csvReport = {
        data: leavedates,
        headers: headers,
        filename: 'LeaveBalanceCompoff.csv'
      };

  return (
    <div>
      <label className={styles.label}>
        <b>Select Location:</b>
      </label>
      <FormControl
        className={styles.form}
        sx={{ minWidth: 170, m: 1 }}
        size="small"
      >
        <Select
          value={formvalues.location}
          name="location"
          label="Age"
          onChange={handleFormValueChange}
        >
          {options.work_zone.choices.map((name) => (
            <MenuItem key={name.value} value={name.value}>
              {name.display_name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      <br />

      <label className={styles.labels}>
        <b>Employee Type:</b>
      </label>
      <FormControl
        className={styles.forms}
        sx={{ minWidth: 170, m: 1 }}
        size="small"
      >
        <Select
          value={formvalues.employeetype}
          name="employeetype"
        //   label="Age"
          onChange={handleFormValueChange}
        >
          {options.employee_type.choices.map((name) => (
            <MenuItem key={name.value} value={name.value}>
              {name.display_name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <CSVLink {...csvReport}><Button
        sx={{position:'relative',top:'17px',right:'110px'}}
        variant="contained"
        color="primary">Export</Button>
        </CSVLink>

        <Box
        sx={{
          width: "90%",
          maxWidth: 1400,
          position: "relative",
          left:'200px',
          // top: "50px",
          boxShadow: "5px 10px 18px #888888",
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
                  Location
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0,borderLeft:'1px solid black' }}
                >
                  Employee Type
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
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0,borderLeft:'1px solid black' }}
                >
                  CF
                </TableCell>
                <TableCell className={styles.vertical}
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0,borderLeft:'1px solid black' }}
                >
                  April-2022
                </TableCell>
                <TableCell className={styles.vertical}
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0,borderLeft:'1px solid black' }}
                >
                  May-2022
                </TableCell>
                <TableCell className={styles.vertical}
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0,borderLeft:'1px solid black' }}
                >
                  June-2022
                </TableCell>
                <TableCell className={styles.vertical}
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0,borderLeft:'1px solid black' }}
                >
                  July-2022
                </TableCell>
                <TableCell className={styles.vertical}
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0,borderLeft:'1px solid black' }}
                >
                  Aug-2022
                </TableCell>
                <TableCell className={styles.vertical}
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0,borderLeft:'1px solid black' }}
                >
                  Sep-2022
                </TableCell>
                <TableCell className={styles.vertical}
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0,borderLeft:'1px solid black' }}
                >
                  Oct-2022
                </TableCell>
                <TableCell className={styles.vertical}
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0,borderLeft:'1px solid black' }}
                >
                  Nov-2022
                </TableCell>
                <TableCell className={styles.vertical}
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0,borderLeft:'1px solid black' }}
                >
                  Dec-2022
                </TableCell>
                <TableCell className={styles.vertical}
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0,borderLeft:'1px solid black' }}
                >
                  Jan-2023
                </TableCell>
                <TableCell className={styles.vertical}
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0,borderLeft:'1px solid black' }}
                >
                  Feb-2023
                </TableCell>
                <TableCell className={styles.vertical}
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px" ,padding:0,borderLeft:'1px solid black'}}
                >
                  Mar-2023
                </TableCell>
                <TableCell className={styles.vertical}
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0,borderLeft:'1px solid black' }}
                >
                  EL Total
                </TableCell>
                <TableCell className={styles.vertical}
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0,borderLeft:'1px solid black'}}
                >
                  Qtr 1
                </TableCell>
                <TableCell className={styles.vertical}
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px" ,padding:0,borderLeft:'1px solid black'}}
                >
                  Qtr 2
                </TableCell>
                <TableCell className={styles.vertical}
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px" ,padding:0,borderLeft:'1px solid black'}}
                >
                  Qtr 3
                </TableCell>
                <TableCell className={styles.vertical}
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0,borderLeft:'1px solid black' }}
                >
                  Qtr 4
                </TableCell>
                <TableCell className={styles.vertical}
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px" ,padding:0,borderLeft:'1px solid black'}}
                >
                  EL+EL CF
                </TableCell>
                <TableCell 
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px",padding:0,borderLeft:'1px solid black' }}
                >
                  EL bal
                </TableCell>

              </TableRow>
            </TableHead>
            <TableBody>
              {leavedates.map((balancereport,index)=>{
                return (
                  <TableRow >
                    <TableCell align="center" className={styles.tablecell}>{index+1}</TableCell>
                    <TableCell align="center" className={styles.tablecell} >
                      {balancereport.id}
                    </TableCell>
                    <TableCell align="center" className={styles.tablecell}>
                      {balancereport.username}
                    </TableCell>
                    <TableCell align="center" className={styles.tablecell} >
                      {balancereport.work_zone}
                    </TableCell>
                    <TableCell align="center" className={styles.tablecell}>
                      {balancereport.employee_type}
                    </TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.gender}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>
                      {balancereport.doj}
                    </TableCell>
                    {/* <TableCell align="center" className={styles.tablecell}>
                      {balancereport.carry_forword_leave}
                    </TableCell> */}
                    {/* <TableCell align="center" className={styles.tablecell}>{balancereport.April}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.May}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.June}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.July}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.August}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.September}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.October}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.November}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.December}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.January}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.February}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.March}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.EL_total}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.Qtr_1}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.Qtr_2}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.Qtr_3}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.Qtr_4}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.El_EL_CF}</TableCell>
                    <TableCell align="center" className={styles.tablecell}>{balancereport.available_leave}</TableCell> */}
                  </TableRow>
                );
                  })}
             
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
      </div>
  )
}

export default LeavebalanceCompoff