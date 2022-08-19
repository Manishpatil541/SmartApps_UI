import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Card from 'react-bootstrap/Card';
import { useNavigate } from "react-router-dom";
import Link from "@mui/material/Link"
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem"
import { Select, makeStyles } from "@mui/material";
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import { TextField } from "@mui/material";
import Box from '@mui/material/Box';
import Chip from "@mui/material/Chip";
import { display } from '@mui/system';





function MForgotSwipe() {

  const navigate = useNavigate();

  return (

    <div>
      <Chip
        className="reschip"
        label=" FORGOT SWIPE"

        variant="outlined"
        style={{


          position: "relative",
          width: "240px",
          top: "56px",


          fontSize: "20px",
          fontWeight: "600",
          fontFamily: "sans-serif",


        }}
      />

      <Box className="mforgot" style={{ width: "100%", position: "relative", top: "60px" }}
        component="form"
        sx={{
          '& > :not(style)': { m: 1, width: '25ch' },
        }}
        noValidate
        autoComplete="off"
      >


        <FormControl sx={{ m: 1, minWidth: 180 }}   >
          <InputLabel
            size="small"
          >
            Select Type
           </InputLabel>

          <Select
            labelId="demo-simple-select-helper-label"
            id="demo-simple-select-helper"
            //  value={projectName}

            label="Project Name"
            size="small"
          //  onChange={e => setProjectName(e.target.value)}

          >

            <MenuItem value=""></MenuItem>
            <MenuItem value={"In-Time"} >In-Time</MenuItem>

            <MenuItem value={"Out-Time"}>Out-Time</MenuItem>

            <MenuItem value={"In-Out Time"}>In-Out Time</MenuItem>
            <MenuItem value={"ODD"}>ODD</MenuItem>
          </Select>
        </FormControl>




        <FormControl sx={{ m: 1, minWidth: 180 }}>
          <InputLabel
            size="small"
          >
            Select Employee
                </InputLabel>

          <Select
            labelId="demo-simple-select-helper-label"
            id="demo-simple-select-helper"
            // value={projectName}

            label="Project Name"
            size="small"
          // onChange={e => setProjectName(e.target.value)}

          >

            <MenuItem value=""></MenuItem>
            <MenuItem value={"In-Time"} >In-Time</MenuItem>

            <MenuItem value={"Out-Time"}>Out-Time</MenuItem>

            <MenuItem value={"In-Out Time"}>In-Out Time</MenuItem>
            <MenuItem value={"ODD"}>ODD</MenuItem>
          </Select>
        </FormControl>



        <LocalizationProvider dateAdapter={AdapterDateFns} >

          < DesktopDatePicker

            variant="outlined"
            size="small"
            label="From Date"
            // value = { Fromdate }

            // onChange={(e) => setTodate(e.target.value)}
            // onChange = { handleChange1 }
            renderInput={
              (params) => < TextField size="small" style={{ width: " " }} {...params} />}
            required />

        </LocalizationProvider>


        <LocalizationProvider dateAdapter={AdapterDateFns} >

          < DesktopDatePicker

            variant="outlined"
            size="small"
            label="To Date"
            // value = { Todate }

            // onChange={(e) => setTodate(e.target.value)}
            // onChange = { handleChange2 }
            renderInput={
              (params) => < TextField size="small" style={{ width: " " }} {...params} />}
            required />

        </LocalizationProvider>

        <FormControl sx={
          { minWidth: 180 }
        } >

          <InputLabel
            size="small" >
            Swipe Status
                       </InputLabel>


          <Select
            labelId="demo-simple-select-helper-label"
            id="demo-simple-select-helper"
            // value = { projectName }

            label="Project Name"
            size="small"
          // onChange = { e => setProjectName(e.target.value) }

          >


            <MenuItem value="" > </MenuItem>
            < MenuItem value={"In-Time"} > In - Time </MenuItem>


            <MenuItem value={"Out-Time"} > Out - Tim </MenuItem>


            <MenuItem value={"In-Out Time"} > In - Out Time </MenuItem>
            <MenuItem value={"ODD"} > ODD   </MenuItem>
          </Select>
        </FormControl>

        <Button
          // onClick = {() => setEnable(!enable)}
          style={{ color: "white", backgroundColor: "#20ad96" }} > Submit </Button>


        <Button
          style={{ color: "white", backgroundColor: "#20ad96", whiteSpace: "nowrap" }}
        > Genrate Execl Report </Button>


      </Box>

    </div>


  );
}

export default MForgotSwipe;


