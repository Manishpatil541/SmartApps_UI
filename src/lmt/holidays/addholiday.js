// import React from "react";
// import Box from "@mui/material/Box";
// import Chip from "@mui/material/Chip";
// import {
//   Card,
//   Select,
//   TextareaAutosize,
//   TextField,
//   Typography,
// } from "@mui/material";
// import MenuItem from "@mui/material/MenuItem";
// import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
// import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
// import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
// import { useState } from "react";
// import Button from "@mui/material/Button";
// import LeaveService from "./holidayservice";
// import moment from "moment";

// const leaveService = new LeaveService();
// function Addholiday() {
//   const [Fromdate, setFormdate] = useState(null);
//   const [holiday, setHoliday] = useState("");
//   const [location, setLocation] = useState("");

//   console.log("fromdate", Fromdate);
//   let newDate = moment(Fromdate).format("YYYY-MM-DD");

//   const [options, setOptions] = useState({
//     location: { choices: [] },
//   });

//   const onSubmitHandle = () => {
//     const data = {
//       date: newDate,
//       holiday: holiday,
//       location: location,
//       // comment: comment,
//     };
//     leaveService
//       .postHolidayDetails(data)
//       .then((_) => {
//         setFormdate("");
//         setHoliday("");
//         setLocation("");
//       })
//       .catch((err) => {
//         console.error(err);
//       });
//     // navigate("/lmt/createleaves");
//   };

//   const handleChange = (newValue) => {
//     setFormdate(newValue);
//   };

//   const getOptions = () => {
//     leaveService
//       .getHolidayOptions()
//       .then((data) => {
//         setOptions(data.options);
//       })
//       .catch((_) => "There was an error fetching data");
//   };

//   React.useEffect(() => {
//     getOptions();
//   }, []);

//   return (
//     <div>
//       <Card
//         sx={{
//           boxShadow: "5px 10px 18px #888888",
//           width: "40%",
//           position: "relative",
//           left: "390px",
//           top: "30px",
//         }}
//       >
//         <Box
//           component="form" //#f3e5f5
//           sx={{
//             "& > :not(style)": {
//               m: 0,
//               width: "96%",
//               marginLeft: "1ch",
//               marginTop: "1ch",
//             },
//           }}
//         >
//           <Chip
//             label="Add holidays"
//             variant="outlined"
//             style={{
//               marginLeft: "25%",
//               width: "340px",
//               //   marginTop:"60px",
//               fontSize: "20px",
//               fontWeight: "600",
//             }}
//           />

//           <Typography>From Date</Typography>
//           <LocalizationProvider dateAdapter={AdapterDateFns}>
//             <DesktopDatePicker
//               sx={{ fullWidth: true }}
//               variant="outlined"
//               size="small"
//               label="Form Date"
//               value={Fromdate}
//               //  onChange={(e) => setFormdate(e.target.value)}
//               onChange={handleChange}
//               renderInput={(params) => <TextField size="small" {...params} />}
//               required
//             />
//           </LocalizationProvider>

//           {/* <Typography>Select Type</Typography> */}
//           <TextField
//             label="holiday"
//             value={holiday}
//             onChange={(e) => setHoliday(e.target.value)}
//           />
//           <Typography>Location</Typography>
//           <Select
//             sx={{ fullWidth: true }}
//             variant="outlined"
//             size="small"
//             name="Select Type"
//             label="Location"
//             value={location}
//             onChange={(e) => setLocation(e.target.value)}
//             required
//           >
//             {options.location.choices.map((name) => (
//               <MenuItem key={name.value} value={name.value}>
//                 {name.display_name}
//               </MenuItem>
//             ))}
//           </Select>

//           {/* <Typography>Select to view Clients</Typography>
//             <Select
//               sx={{ fullWidth: true }}
//               variant="outlined"
//               size="small"
//               name="Select Type"
//               label="Select Type"
//             //   value={SelectType}
//             //   onChange={(e) => setSelectType(e.target.value)}
//               required
//             /> */}

//           <Button
//             variant="outlined"
//             onClick={onSubmitHandle}
//             style={{
//               backgroundColor: "#20ad96",
//               color: "white",
//               marginLeft: "195px",
//               width: "160px",
//               padding: 10,
//             }}
//           >
//             Add Holiday
//           </Button>
//         </Box>
//       </Card>
//     </div>
//   );
// }

// export default Addholiday;
