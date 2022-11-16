import React, { useState , useContext} from "react";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import Paper from "@mui/material/Paper";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TextField from "@mui/material/TextField";
import ServicePage from "./TS-SettingServicePage";
import moment from "moment";


const timesheetService = new ServicePage();

export default function EnableTimeSheet() {
  const [weeks, setWeeks] = useState(null);
  const [status, setStatus] = React.useState(null);
  const [timeSheetData, setTimeSheetData] = React.useState([]);
  // const toast = useContext(ToastContext);

  let date = moment(weeks).format("YYYY-MM-DD");
  console.log(weeks);
  console.log(timeSheetData);

  let filteredData = timeSheetData.filter((dt) => dt.week_startd_date == date)
  console.log(filteredData);

  function getMondayOfCurrentWeek() {
    const today = new Date();
    const first = today.getDate() - today.getDay() + 1;
    const monday = new Date(today.setDate(first));
    return monday;
  }

  let currMonday = getMondayOfCurrentWeek();

  function getPreviousDay(currMonday, number) {
    let date = new Date(currMonday);
    const previous = new Date(date.getTime());
    previous.setDate(date.getDate() - number);
    return previous;
  }

  const handleChange = (e) => {
    setWeeks(e.target.value);
  };

  let listOfWeeks = [0, 7, 14, 21, 28, 35, 42, 49, 56, 63, 70].map((t) =>
    getPreviousDay(currMonday, t).toString().slice(3, 16)
  );

  const getTimesheet = () => {
    timesheetService.getTimesheet().then((data) => setTimeSheetData(data));
  };

  React.useEffect(() => {
    getTimesheet();
  }, []);

  const handleChangeCheck = (e) => {
    const { name, checked } = e.target;

    if (name === "allSelect") {
      let tempUser = timeSheetData.map((dt) => {
        return { ...dt, isChecked: true };
      });

      setTimeSheetData(tempUser);
    } else {
      let tempUser = timeSheetData.map((dt) => {
        return dt.id === Number(name) ? { ...dt, isChecked: checked } : dt;
      });

      setTimeSheetData(tempUser);
    }
  };

  const handleSubmit = () => {
    let dt = timeSheetData.filter((d) => d.isChecked == true);
    console.log(dt, "dt");
    dt.map((data, index) => {
      data = {
        ...data,
        enable_disable: "true",
      };

      timesheetService
        .putTimesheetData(data.id, data)
        .then((res) => {
          getTimesheet();
          // toast.showSuccess("TimeSheet Approved  Succssfully !!!!");
        })
        .catch((err) => {
          console.log(err);
        });
    });
  };

  //   <Box>
  //   <FormControl size="small" sx={{ width: "200px" }}>
  //     <InputLabel id="demo-simple-select-label">Select Week</InputLabel>
  //     <Select
  //       labelId="demo-simple-select-label"
  //       id="demo-simple-select"
  //       value={weeks}
  //       size="small"
  //       label="Select Week"
  //       onChange={(e) => handleChange(e)}
  //     >
  //       {listOfWeeks.map((name, id) => (
  //         <MenuItem value={name}>{name}</MenuItem>
  //       ))}
  //     </Select>
  //   </FormControl>
  // </Box>

  return (
    <div>
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center ",
        }}
      >
        <InputLabel sx={{ fontWeight:"bold" }} id="demo-simple-select-label">
          TimeSheet For Week :{" "}
        </InputLabel>

        <Box>
          <FormControl size="small" sx={{ width: "200px" }}>
            <Select
              sx={{
                "& legend": { display: "none" },
                "& fieldset": { top: 0 },
              }}
              labelId="demo-simple-select-label"
              id="demo-simple-select"
              value={weeks}
              size="small"
              label="Select Week"
              onChange={(e) => handleChange(e)}
            >
              {listOfWeeks.map((name, id) => (
                <MenuItem value={name}>{name}</MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
      </div>

      {weeks === null ? (
        ""
      ) : (

        
        <div style={{ marginTop: "40px" }}>
           <div
            style={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center ",
            }}
          >
            <Button
              sx={{ marginTop: "3%", marginLeft: "5%" }}
              variant="contained"
              name="allSelect"
              onClick={handleChangeCheck}
            >
              Select All
            </Button>
            <Button
              sx={{ marginTop: "3%", marginLeft: "5%" }}
              variant="contained"
              color="error"
            >
              Block
            </Button>
            <Button
              // onClick={handleSubmitReject}
              sx={{ marginTop: "3%", marginLeft: "5%" }}
              variant="contained"
              color="success"
            >
              UnBlock
            </Button>
          </div>
          <TableContainer sx={{ marginTop: "10px" }} component={Paper}>
            <Table sx={{ minWidth: 650 }} aria-label="simple table">
              <TableHead sx={{ backgroundColor: "#e0e0e0", fontSize: "20px" }}>
                <TableRow style={{ backgroundColor: "#4db6ac" }}>
                  <TableCell
                    align="left"
                    sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
                  >
                    Select
                  </TableCell>
                  <TableCell
                    align="left"
                    sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
                  >
                    Employee ID
                  </TableCell>
                  <TableCell
                    align="left"
                    sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
                  >
                    Employee Name
                  </TableCell>

                  <TableCell
                    align="left"
                    sx={{ fontWeight: "600", color: "black", fontSize: "16px" }}
                  >
                    Status
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredData.map((data, index) => (
                  <TableRow
                    key={index}
                    sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                  >
                    <TableCell component="th" scope="row">
                     
                       <input
                        type="checkbox"
                        className="form-check-input"
                        name={data.id}
                        value={data?.isChecked}
                        checked={data?.isChecked || false}
                        onChange={handleChangeCheck}
                      />
                    </TableCell>
                    <TableCell align="left">{data.employee_id}</TableCell>
                    <TableCell align="left"> {data.employee_name}</TableCell>
                    <TableCell align="left">{data.week_startd_date}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </div>
      )}
    </div>
  );
}
