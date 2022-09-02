import React, { useState } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { MenuItem, Select, TextField } from "@mui/material";
import TextareaAutosize from "@mui/material/TextareaAutosize";
import Button from "@mui/material/Button";
import LeaveService from "../lmtservices";
import moment from "moment";


const leaveService = new LeaveService();
export default function Item() {
  // const [Leavedetails, setLeaveDetails] = React.useState([]);

  const [project, setProject] = useState("");
  const [projectcode, setProjectcode] = useState("");
  const [projectid, setProjectid] = useState("");
  const [activity, setActivity] = useState("");
  const [status, setStatus] = useState("");
  const [hours, setHours] = useState("");
  const [startdate, setStartdate] = useState("");
  const [enddate, setEnddate] = useState("");
  const [monday, setMonday] = useState("");
  const [tuesday, setTuesday] = useState("");
  const [wednesday, setWednesday] = useState("");
  const [thursday, setThursday] = useState("");
  const [friday, setFriday] = useState("");
  // const [saturday, setSaturday] = useState("");
  // const [sunday, setSunday] = useState("");
  const [monday1, setMonday1] = useState("");
  const [tuesday1, setTuesday1] = useState("");
  const [wednesday1, setWednesday1] = useState("");
  const [thursday1, setThursday1] = useState("");
  const [friday1, setFriday1] = useState("");
  // const [saturday1, setSaturday1] = useState("");
  // const [sunday1, setSunday1] = useState("");

  const [date1, setDate1] = useState("");
  const [date2, setDate2] = useState("");
  const [date3, setDate3] = useState("");
  const [date4, setDate4] = useState("");
  const [date5, setDate5] = useState("");
  // const [date6, setDate6] = useState("");
  // const [date7, setDate7] = useState("");
  const [enable, setEnable] = useState(true);

  // var newDate = moment(startdate).utc().format("YYYY-MM-DD");
  // var newDate1 = moment(enddate).utc().format("YYYY-MM-DD");

  function addbutton(){
    setEnable(!enable);
  }

  const [options, setOptions] = useState({
    project_id: { choices: [] },
    project_code_assign_id: { choices: [] },
    project_part_id: { choices: [] },
    activity: { choices: [] },
    status: { choices: [] },
  });

  const onSubmitHandle =()=>{
    onSubmitHandle1()
    onSubmitHandle2()
  }

  const onSubmitHandle1 = () => {
    const data = {
      project_id: project,
      project_code_assign_id: projectcode,
      project_part_id: projectid,
      activity:activity,
      status: status,
      estimated_hour:hours,
      startdate:startdate,
      enddate:enddate,
    };
 
    leaveService
      .postTimesheet(data)
      .then((_) => {
        setProject("");
        setProjectcode("");
        setProjectid("");
        setActivity("");
        setHours("");
        setStatus("");
        setStartdate("");
        setEnddate("");
      })
      .catch((err) => {
        console.error(err);
      });
    };

    const onSubmitHandle2=()=>{
      const data = {
        entry_hour:monday,
        entry_hour:tuesday,
        entry_hour:wednesday,
        entry_hour:thursday,
        entry_hour:friday,
        // entry_hour:saturday,
        // entry_hour:sunday,
        entry_description:monday1,
        entry_description:tuesday1,
        entry_description:wednesday1,
        entry_description:thursday1,
        entry_description:friday1,
        // entry_description:saturday1,
        // entry_description:sunday1,
        entry_date:date1,
        entry_date:date2,
        entry_date:date3,
        entry_date:date4,
        entry_date:date5,
        // entry_date:date6,
        // entry_date:date7,
      };
      leaveService
      .postDataTimesheet(data)
      .then((_) => {
        setMonday("");
        setTuesday("");
        setWednesday("");
        setThursday("");
        setFriday("");
        // setSaturday("");
        // setSunday("");
        setMonday1("");
        setTuesday1("");
        setWednesday1("");
        setThursday1("");
        setFriday1("");
        // setSaturday1("");
        // setSunday1("");
        setDate1("");
        setDate2("");
        setDate3("");
        setDate4("");
        setDate5("");
      })
      .catch((err) => {
        console.error(err);
      });
    }

  const getOptions = () => {
    leaveService
      .getTimesheetOptions()
      .then((data) => {
        setOptions(data.options);
      })
      .catch((_) => "There was an error fetching data");
  };

  React.useEffect(() => {
    getOptions();
  }, []);

  
  let total = parseInt(monday)+parseInt(tuesday)+parseInt(wednesday)+parseInt(thursday)+parseInt(friday); 

  // console.log("total",total)
  

  return (
    <div style={{ top: "20px", position: "relative" }}>
      <TableContainer
        component={Paper}
        sx={{ width: "1550px" }}
        className="table3"
      >
        <Table>
          <TableHead>
            <TableRow style={{ backgroundColor: "#eceff1" }}>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", paddingLeft: "50px" }}
              >
                project
              </TableCell>
              <TableCell
                align="left"
                sx={{
                  fontWeight: "600",
                  color: "black",
                  whiteSpace: "nowrap",
                  paddingLeft: "40px",
                }}
              >
                project code
              </TableCell>
              <TableCell
                align="left"
                sx={{
                  fontWeight: "600",
                  color: "black",
                  whiteSpace: "nowrap",
                  paddingLeft: "60px",
                }}
              >
                part no
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", paddingLeft: "50px" }}
              >
                activities
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black" }}
              >
                est.hours
              </TableCell>
              <TableCell
                align="left"
                sx={{
                  fontWeight: "600",
                  color: "black",
                  whiteSpace: "nowrap",
                  paddingLeft: "60px",
                }}
              >
                start date
              </TableCell>
              <TableCell
                align="left"
                sx={{
                  fontWeight: "600",
                  color: "black",
                  whiteSpace: "nowrap",
                  paddingLeft: "60px",
                }}
              >
                end date
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", paddingLeft: "60px" }}
              >
                status
              </TableCell>
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", paddingLeft: "35px" }}
                // value={monday2}
                // onChange={(e) => setMonday2(e.target.value)}
              >
                monday
                <TextField sx={{width:"140px",position:"relative",right:"40px"}}
                  id="outlined-basic"
                  variant="outlined"
                  type="date"
                  label=" "
                  value={date1}
                  onChange={(e) => setDate1(e.target.value)}
                />
              </TableCell>
              
              <TableCell
                align="left"
                sx={{ fontWeight: "600", color: "black", paddingLeft: "35px" }}
                // value={tuesday2}
                // onChange={(e) => setTuesday2(e.target.value)}
              >
                tuesday
                <TextField sx={{width:"140px",position:"relative",right:"40px"}}
                  id="outlined-basic"
                  variant="outlined"
                  type="date"
                  label=" "
                  value={date2}
                  onChange={(e) => setDate2(e.target.value)}
                />
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black" }}
                // value={wednesday2}
                // onChange={(e) => setWednesday2(e.target.value)}
              >
                wednesday
                <TextField sx={{width:"140px"}}
                  id="outlined-basic"
                  variant="outlined"
                  type="date"
                  label=" "
                  value={date3}
                  onChange={(e) => setDate3(e.target.value)}
                />
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black" }}
                // value={thursday2}
                // onChange={(e) => setThursday2(e.target.value)}
              >
                thursday
                <TextField sx={{width:"140px"}}
                  id="outlined-basic"
                  variant="outlined"
                  type="date"
                  label=" "
                  value={date4}
                  onChange={(e) => setDate4(e.target.value)}
                />
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black" }}
                // value={friday2}
                // onChange={(e) => setFriday2(e.target.value)}
              >
                friday
                <TextField sx={{width:"140px"}}
                  id="outlined-basic"
                  variant="outlined"
                  type="date"
                  label=" "
                  value={date5}
                  onChange={(e) => setDate5(e.target.value)}
                />
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black" }}
                // value={saturday2}
                // onChange={(e) => setSaturday2(e.target.value)}
              >
                saturday
                <TextField sx={{width:"140px"}}
                disabled
                  id="outlined-basic"
                  variant="outlined"
                  type="date"
                  label=" "
                  // value={date6}
                  // onChange={(e) => setDate6(e.target.value)}
                />
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black" }}
                // value={sunday2}
                // onChange={(e) => setSunday2(e.target.value)}
              >
                sunday
                <TextField sx={{width:"140px"}}
                 disabled
                  id="outlined-basic"
                  variant="outlined"
                  type="date"
                  label=" "
                  // value={date7}
                  // onChange={(e) => setDate7(e.target.value)}
                />
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black" }}
              >
                total
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: "600", color: "black" }}
              >
                Action
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
          {/* {Leavedetails.map((Leavedetail) => { */}
            <TableRow>
              <TableCell>
                <Select
                  id="outlined-basic"
                  variant="outlined"
                  label=" "
                  value={project}
                  onChange={(e) => setProject(e.target.value)}
                  sx={{ width: "150px" }}
                >
                  {options.project_id.choices.map((name) => (
                    <MenuItem key={name.value} value={name.value}>
                      {name.display_name}
                    </MenuItem>
                  ))}
                </Select>
              </TableCell>
              <TableCell>
                <Select
                  id="outlined-basic"
                  variant="outlined"
                  label=" "
                  value={projectcode}
                  onChange={(e) => setProjectcode(e.target.value)}
                  sx={{ width: "150px" }}
                >
                  {options.project_code_assign_id.choices.map((name) => (
                    <MenuItem key={name.value} value={name.value}>
                      {name.display_name}
                    </MenuItem>
                  ))}
                </Select>
              </TableCell>
              <TableCell>
                <Select
                  id="outlined-basic"
                  variant="outlined"
                  label=" "
                  sx={{ width: "150px" }}
                  value={projectid}
                  onChange={(e) => setProjectid(e.target.value)}
                >
                    {options.project_part_id.choices.map((name) => (
                    <MenuItem key={name.value} value={name.value}>
                      {name.display_name}
                    </MenuItem>
                  ))}
                  </Select>
              </TableCell>
              <TableCell>
                <Select
                  id="outlined-basic"
                  variant="outlined"
                  label=" "
                  sx={{ width: "150px" }}
                  value={activity}
                  onChange={(e) => setActivity(e.target.value)}
                >
                   {options.activity.choices.map((name) => (
                    <MenuItem key={name.value} value={name.value}>
                      {name.display_name}
                    </MenuItem>
                  ))}
                </Select>
              </TableCell>
              <TableCell>
                <TextField
                  id="outlined-basic"
                  variant="outlined"
                  type="number"
                  label=" "
                  value={hours}
                  onChange={(e) => setHours(e.target.value)}
                />
              </TableCell>
              <TableCell>
                <TextField sx={{width:"180px"}}
                  id="outlined-basic"
                  variant="outlined"
                  type="datetime-local"
                  label=" "
                  value={startdate}
                  onChange={(e) => setStartdate(e.target.value)}
                />
              </TableCell>
              <TableCell>
                <TextField sx={{width:"180px"}}
                  id="outlined-basic"
                  variant="outlined"
                  type="datetime-local"
                  label=" "
                  value={enddate}
                  onChange={(e) => setEnddate(e.target.value)}
                />
              </TableCell>
              <TableCell>
                <Select
                  id="outlined-basic"
                  variant="outlined"
                  label=" "
                  sx={{ width: "150px" }}
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  {options.status.choices.map((name) => (
                    <MenuItem key={name.value} value={name.value}>
                      {name.display_name}
                    </MenuItem>
                  ))}
                </Select>
              </TableCell>
              <TableCell sx={{ fontSize: "16px" }}>
              {" "}
              <TextField
                  label=" "
                  type="number"
                  sx={{width:"60px",margin:1,marginLeft:"17px"}}
                  value={monday}
                  onChange={(e) => setMonday(e.target.value)}
                />
                <TextareaAutosize
                  aria-label="minimum height"
                  minRows={3}
                  style={{ width: 100 }}
                  value={monday1}
                  onChange={(e) => setMonday1(e.target.value)}
                />
              </TableCell>
              
              <TableCell sx={{ fontSize: "16px" }}>
                {" "}
                <TextField
                  label=" "
                  type="number"
                  sx={{width:"60px",margin:1,marginLeft:"17px"}}
                  value={tuesday}
                  onChange={(e) => setTuesday(e.target.value)}
                />
                <TextareaAutosize
                  aria-label="minimum height"
                  minRows={3}
                  style={{ width: 100 }}
                  value={tuesday1}
                  onChange={(e) => setTuesday1(e.target.value)}
                />
              </TableCell>

              <TableCell sx={{ fontSize: "16px" }}>
                {" "}
                <TextField
                  label=" "
                  type="number"
                  sx={{width:"60px",margin:1,marginLeft:"17px"}}
                  value={wednesday}
                  onChange={(e) => setWednesday(e.target.value)}
                />
                <TextareaAutosize
                  aria-label="minimum height"
                  minRows={3}
                  style={{ width: 100 }}
                  value={wednesday1}
                  onChange={(e) => setWednesday1(e.target.value)}
                />{" "}
              </TableCell>
              <TableCell sx={{ fontSize: "16px" }}>
                {" "}
                <TextField
                  label=" "
                  type="number"
                  sx={{width:"60px",margin:1,marginLeft:"17px"}}
                  value={thursday}
                  onChange={(e) => setThursday(e.target.value)}
                />
                <TextareaAutosize
                  aria-label="minimum height"
                  minRows={3}
                  style={{ width: 100 }}
                  value={thursday1}
                  onChange={(e) => setThursday1(e.target.value)}
                />{" "}
              </TableCell>
              <TableCell sx={{ fontSize: "16px" }}>
                {" "}
                <TextField
                  label=" "
                  type="number"
                  sx={{width:"60px",margin:1,marginLeft:"17px"}}
                  value={friday}
                  onChange={(e) => setFriday(e.target.value)}
                />
                <TextareaAutosize
                  aria-label="minimum height"
                  minRows={3}
                  style={{ width: 100 }}
                  value={friday1}
                  onChange={(e) => setFriday1(e.target.value)}
                />{" "}
              </TableCell>
              <TableCell sx={{ fontSize: "16px" }}>
                {" "}
                <TextField
                 disabled
                  label=" "
                  type="number"
                  sx={{width:"60px",margin:1,marginLeft:"17px"}}
                  // value={saturday}
                  // onChange={(e) => setSaturday(e.target.value)}
                />
                <TextareaAutosize
                  aria-label="minimum height"
                  minRows={3}
                  style={{ width: 100 }}
                  // value={saturday1}
                  // onChange={(e) => setSaturday1(e.target.value)}
                />
              </TableCell>
              <TableCell sx={{ fontSize: "16px" }}>
                {" "}
                <TextField
                  disabled
                  label=" "
                  type="number"
                  sx={{width:"60px",margin:1,marginLeft:"17px"}}
                  // value={sunday}
                  // onChange={(e) => setSunday(e.target.value)}  
                />
                <TextareaAutosize
                  aria-label="minimum height"
                  minRows={3}
                  style={{ width: 100 }}
                  // value={sunday1}
                  // onChange={(e) => setSunday1(e.target.value)} 
                />
              </TableCell>
              <TableCell sx={{ fontSize: "16px" }}>{total}</TableCell>
              <TableCell sx={{ fontSize: "16px" }}>* </TableCell>
            </TableRow>
            {/* })} */}
          </TableBody>
          {enable?
      
      <TableBody>
            <TableRow>
              <TableCell>
                <Select
                  id="outlined-basic"
                  variant="outlined"
                  label=" "
                  value={project}
                  onChange={(e) => setProject(e.target.value)}
                  sx={{ width: "150px" }}
                >
                  {options.project_id.choices.map((name) => (
                    <MenuItem key={name.value} value={name.value}>
                      {name.display_name}
                    </MenuItem>
                  ))}
                </Select>
              </TableCell>
              <TableCell>
                <Select
                  id="outlined-basic"
                  variant="outlined"
                  label=" "
                  value={projectcode}
                  onChange={(e) => setProjectcode(e.target.value)}
                  sx={{ width: "150px" }}
                >
                  {options.project_code_assign_id.choices.map((name) => (
                    <MenuItem key={name.value} value={name.value}>
                      {name.display_name}
                    </MenuItem>
                  ))}
                </Select>
              </TableCell>
              <TableCell>
                <Select
                  id="outlined-basic"
                  variant="outlined"
                  label=" "
                  sx={{ width: "150px" }}
                  value={projectid}
                  onChange={(e) => setProjectid(e.target.value)}
                >
                    {options.project_part_id.choices.map((name) => (
                    <MenuItem key={name.value} value={name.value}>
                      {name.display_name}
                    </MenuItem>
                  ))}
                  </Select>
              </TableCell>
              <TableCell>
                <Select
                  id="outlined-basic"
                  variant="outlined"
                  label=" "
                  sx={{ width: "150px" }}
                  value={activity}
                  onChange={(e) => setActivity(e.target.value)}
                >
                   {options.activity.choices.map((name) => (
                    <MenuItem key={name.value} value={name.value}>
                      {name.display_name}
                    </MenuItem>
                  ))}
                </Select>
              </TableCell>
              <TableCell>
                <TextField
                  id="outlined-basic"
                  variant="outlined"
                  type="number"
                  label=" "
                  value={hours}
                  onChange={(e) => setHours(e.target.value)}
                />
              </TableCell>
              <TableCell>
                <TextField sx={{width:"150px"}}
                  id="outlined-basic"
                  variant="outlined"
                  type="datetime-local"
                  label=" "
                  value={startdate}
                  onChange={(e) => setStartdate(e.target.value)}
                />
              </TableCell>
              <TableCell>
                <TextField sx={{width:"150px"}}
                  id="outlined-basic"
                  variant="outlined"
                  type="datetime-local"
                  label=" "
                  value={enddate}
                  onChange={(e) => setEnddate(e.target.value)}
                />
              </TableCell>
              <TableCell>
                <Select
                  id="outlined-basic"
                  variant="outlined"
                  label=" "
                  sx={{ width: "150px" }}
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  {options.status.choices.map((name) => (
                    <MenuItem key={name.value} value={name.value}>
                      {name.display_name}
                    </MenuItem>
                  ))}
                </Select>
              </TableCell>
              <TableCell sx={{ fontSize: "16px" }}>
              {" "}
              <TextField
                  label=" "
                  type="number"
                  sx={{width:"60px",margin:1,marginLeft:"17px"}}
                  value={monday}
                  onChange={(e) => setMonday(e.target.value)}
                />
                <TextareaAutosize
                  aria-label="minimum height"
                  minRows={3}
                  style={{ width: 100 }}
                  value={monday1}
                  onChange={(e) => setMonday1(e.target.value)}
                />
              </TableCell>
              
              <TableCell sx={{ fontSize: "16px" }}>
                {" "}
                <TextField
                  label=" "
                  type="number"
                  sx={{width:"60px",margin:1,marginLeft:"17px"}}
                  value={tuesday}
                  onChange={(e) => setTuesday(e.target.value)}
                />
                <TextareaAutosize
                  aria-label="minimum height"
                  minRows={3}
                  style={{ width: 100 }}
                  value={tuesday1}
                  onChange={(e) => setTuesday1(e.target.value)}
                />
              </TableCell>

              <TableCell sx={{ fontSize: "16px" }}>
                {" "}
                <TextField
                  label=" "
                  type="number"
                  sx={{width:"60px",margin:1,marginLeft:"17px"}}
                  value={wednesday}
                  onChange={(e) => setWednesday(e.target.value)}
                />
                <TextareaAutosize
                  aria-label="minimum height"
                  minRows={3}
                  style={{ width: 100 }}
                  value={wednesday1}
                  onChange={(e) => setWednesday1(e.target.value)}
                />{" "}
              </TableCell>
              <TableCell sx={{ fontSize: "16px" }}>
                {" "}
                <TextField
                  label=" "
                  type="number"
                  sx={{width:"60px",margin:1,marginLeft:"17px"}}
                  value={thursday}
                  onChange={(e) => setThursday(e.target.value)}
                />
                <TextareaAutosize
                  aria-label="minimum height"
                  minRows={3}
                  style={{ width: 100 }}
                  value={thursday1}
                  onChange={(e) => setThursday1(e.target.value)}
                />{" "}
              </TableCell>
              <TableCell sx={{ fontSize: "16px" }}>
                {" "}
                <TextField
                  label=" "
                  type="number"
                  sx={{width:"60px",margin:1,marginLeft:"17px"}}
                  value={friday}
                  onChange={(e) => setFriday(e.target.value)}
                />
                <TextareaAutosize
                  aria-label="minimum height"
                  minRows={3}
                  style={{ width: 100 }}
                  value={friday1}
                  onChange={(e) => setFriday1(e.target.value)}
                />{" "}
              </TableCell>
              <TableCell sx={{ fontSize: "16px" }}>
                {" "}
                <TextField
                 disabled
                  label=" "
                  type="number"
                  sx={{width:"60px",margin:1,marginLeft:"17px"}}
                  // value={saturday}
                  // onChange={(e) => setSaturday(e.target.value)}
                />
                <TextareaAutosize
                  aria-label="minimum height"
                  minRows={3}
                  style={{ width: 100 }}
                  // value={saturday1}
                  // onChange={(e) => setSaturday1(e.target.value)}
                />
              </TableCell>
              <TableCell sx={{ fontSize: "16px" }}>
                {" "}
                <TextField
                  disabled
                  label=" "
                  type="number"
                  sx={{width:"60px",margin:1,marginLeft:"17px"}}
                  // value={sunday}
                  // onChange={(e) => setSunday(e.target.value)}  
                />
                <TextareaAutosize
                  aria-label="minimum height"
                  minRows={3}
                  style={{ width: 100 }}
                  // value={sunday1}
                  // onChange={(e) => setSunday1(e.target.value)} 
                />
              </TableCell>
              <TableCell sx={{ fontSize: "16px" }}>{total}</TableCell>
              <TableCell sx={{ fontSize: "16px" }}>* </TableCell>
            </TableRow>
          </TableBody> :""}
        </Table>
      </TableContainer>
        
        
          
      <div style={{ position: "relative", top: "20px" }}>
        <Button variant="outlined" style={{ left: "520px" }}  onClick={addbutton}>
          Add
        </Button>
        <Button
          variant="outlined"
          onClick={onSubmitHandle}
          style={{ marginLeft: "540px", width: "90px" }}
        >
          Save
        </Button>
        <Button
          variant="outlined"
          style={{ marginLeft: "20px", width: "200px" }}
        >
          Send for Approval
        </Button>
      </div>
    </div>
  );
}
