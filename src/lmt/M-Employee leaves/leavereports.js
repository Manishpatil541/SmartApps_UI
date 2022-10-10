import React from 'react'
import Card from "@mui/material/Card";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { Select, TextareaAutosize, TextField } from "@mui/material";
import { useState } from "react";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import { Container,  FormControl } from "@mui/material";
import { InputLabel } from '@mui/material';
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import MenuItem from "@mui/material/MenuItem";
import Box from '@mui/material/Box';
import LeaveService from "../leaves/leaveservice";
import Fuse from "fuse.js";
import dayjs from "dayjs";
import { DataGrid, GridToolbar, GridToolbarContainer } from "@mui/x-data-grid";

const leaveService = new LeaveService();
export default function Leavereports() {
    const [Fromdate, setFromdate] = useState(null);
    const [Todate, setTodate] = useState(null);
    const [age, setAge] = React.useState('');
    // const [Leavedetails, setLeaveDetails] = React.useState([]);
    const [mleavedetails, setMLeavedetails] = React.useState([]);
    const [enable, setEnable] = React.useState(false);
    const [filteredData, setfilteredData] = React.useState([]);
    const [options, setOptions] = useState({
      leave_status: { choices: [] },
      leave_type: { choices: [] },
    });

  // React.useEffect(() => {
  //   leaveService
  //     .getLeaveDetails("api/leave_application/leave-history/")
  //     .then((res) => setLeaveDetails(res))
  //     .catch((err) => console.error(err));
  // }, []);


  const getOptions = () => {
    leaveService
      .getLeaveOptions()
      .then((data) => {
        setOptions(data.options);
      })
      .catch((_) => "There was an error fetching data");
  };

  React.useEffect(() => {
    getOptions();
  }, []);

  function getList() {
    leaveService
      .getmanagerleaves("api/leave_application/leave-history/")
      .then((res) => setMLeavedetails(res))
      .catch((err) => console.error(err));

  }


  React.useEffect(() => {
    getList();

  }, []);
  const leaveDetailsData = React.useMemo(() => {
    return mleavedetails.map((d) => {
      let total =
        (new Date(d.to_date) - new Date(d.from_date)) / (3600 * 24 * 1000) + 1;

      if (d.leave === "Halfday_Leave") {
        total = 0.5;
      }
      return {
        ...d,
        total: total,
      };
    });
  }, [mleavedetails]);

  const handleFilterDate = () => {
    let _filteredData = mleavedetails;
    if (Fromdate) {
      _filteredData = _filteredData.filter((item) =>
        dayjs(item.from_date).isAfter(dayjs(Fromdate))
      );
    }
    if (Todate) {
      _filteredData = _filteredData.filter((item) =>
        dayjs(item.from_date).isBefore(dayjs(Todate) + 1)
      );
    }
    setfilteredData(_filteredData);
  };
  React.useEffect(() => {
    handleFilterDate();
  }, [Fromdate, Todate]);
  const fuse = new Fuse(filteredData,   {
    keys: ["id"],
  });

      const Item = styled(Paper)(({ theme }) => ({
        backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
        ...theme.typography.body2,
        padding: theme.spacing(1),
        textAlign: 'center',
        color: theme.palette.text.secondary,
    }));

    return (
        <div>
              <Box sx={{ flexGrow: 1,top:"50px",position:"relative" }}>
      <Grid container spacing={2}  className='text'>
        <Grid    item xs={12} sm={8}   lg={2} xl={2} >
        <TextField id="outlined-basic" label="Fristname/Id" 
                    variant="outlined"/> 
        </Grid>
       
        <Grid item xs={12} sm={8} xl={2.2} lg={2.5} style={{top:"8px",position:"relative"}}>
        <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DesktopDatePicker
                  sx={{ fullWidth: true}}
                  variant="outlined"
                  size="small"
                  label="From Date"
                  value={Fromdate}
                  onChange={(e) => setFromdate(e.target.value)}
                  renderInput={(params) => <TextField style={{width:"220px"}} size="small"{...params} />}
                  required
                />
              </LocalizationProvider>
        </Grid>
        <Grid item xs={12} sm={8} xl={2.2} lg={2.5} style={{top:"8px",position:"relative"}}>
        <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DesktopDatePicker
                  sx={{ fullWidth: true }}
                  variant="outlined"
                  size="small"
                  label="To Date"
                  value={Todate}
                  onChange={(e) => setTodate(e.target.value)}
                  renderInput={(params) => <TextField style={{width:"220px"}}  size="small"{...params} />}
                  required
                />
              </LocalizationProvider>
        </Grid>
        <Grid item xs={12} sm={8} xl={2.2} lg={2.5} style={{top:"5px",position:"relative"}}>
        <FormControl sx={{ minWidth: 220   }}>
            <InputLabel
              id="demo-simple-select-helper-label"
              size="small"
            >
              Select Leave Status
            </InputLabel>

            <Select
              value={age}
              label="Select Leave Status"
              size="small"
              onChange={(e) => setAge(e.target.value)} 
            >
        
        {/* {options.leave_status.choices.map((name) => (
                  <MenuItem key={name.value} value={name.value}>
                    {name.display_name}
                  </MenuItem>
                ))} */}
              </Select>
          </FormControl>

        </Grid>
        <Grid item xs={12} sm={8} xl={2.8} lg={2} sx={{position:"relative",top:"5px"}} >
        <FormControl sx={{ minWidth: 220  }}>
            <InputLabel size="small">   Select Leave Type </InputLabel>
             

            <Select
               
              // value={age}
              
              label="Select Leave Type"
              size="small"
              >
           
           {options.leave_type.choices.map((name) => (
                  <MenuItem key={name.value} value={name.value}>
                    {name.display_name}
                  </MenuItem>
                  ))}
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} sm={8} xl={0.8} lg={1} className="search">
        <Button  
                      onClick={() => setEnable(!enable)}
                      style={{
                        color:"white",
                        position:"relative",
                       backgroundColor:"#20ad96",
                       top:"6px"
                    }}>Search</Button>
        </Grid>
        {/* <Grid item xs={12} sm={8} xl={1} lg={2}>
        <Button  
                    //  onClick={()=>setEnable(!enable)}  
                      style={{
                        width:'220px',
                        color:"white",
                        position:"relative",
                       backgroundColor:"#20ad96",
                       top:"6px"
                    }}>Generate Excel Report</Button>
        </Grid> */}
      </Grid>
    </Box>
    
            <Box
              sx={{
                height: 400,
                width: "88%",
                position: "relative",
                top: "90px",
              }}
            >
              {enable === true ?
              <DataGrid
                rows={leaveDetailsData}     
                columns={columns}
                pageSize={10}
                rowsPerPageOptions={[5]}
                components={{ Toolbar: GridToolbar }}
              />
              : ''}
            </Box>
          </div>
    )
}
const columns = [
  {
    field: "from_date",
    headerName: "   From Date",
    width: 280,
    headerAlign: "center",
    align: "center",
  },
  {
    field: "to_date",
    headerName: "To Date",
    width: 190,
    headerAlign: "center",
    align: "center",
  },
 
  {
    field: "employee_name",
    headerName: " Leave Requested By",
    width: 190,
    headerAlign: "center",
    align: "center",
  },
  {
    field: "id",
    headerName: "Employee Id",
    width: 120,
    headerAlign: "center",
    align: "center",
  },
  {
    field: "leave_type",
    headerName: " Leave Type",
    width: 190,
    headerAlign: "center",
    align: "center",
  },

  {
    field: "leave_status",
    headerName: " Leave Status",
    width: 190,
    headerAlign: "center",
    align: "center",
  },
  {
    field: "total",
    headerName: "Total",
    width: 190,
    headerAlign: "center",
    align: "center",
  },
  {
    field: "comment",
    headerName: "user Comment",
    width: 190,
    headerAlign: "center",
    align: "center",
  },
  {
    field: "3",
    headerName: " Leave Avail",
    width: 190,
    headerAlign: "center",
    align: "center",
  },
];

     {/* <Button  variant="outlined"  style={{borderColor:"green",position:"relative",top:"100px ",left:"340px"}}>Approve Selected</Button>
    <Button  variant="outlined" style={{borderColor:"blue",position:"relative",top:" 100px",left:"360px"}}   >Reject Selected</Button>
    <Button  variant="outlined" style={{borderColor:"red",position:"relative",top:" 100px",left:"380px"}  } >Select All</Button> */}
  
 
   
