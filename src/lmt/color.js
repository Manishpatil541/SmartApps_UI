import { purple } from "@mui/material/colors"

HEX-#000000,Black 6 C
HEX-#3D0E39,purple
HEX-#8A2B64,242 C
HEX-#1A535C,7476 C
HEX-#57C4BE,325 C
HEX-#FFFFFF
HEX-#F2F2F2,663 C
HEX-#DB4934,179 C
HEX-#FFCA3A,1225 C




import * as React from "react";


import Table from "@mui/material/Table";


import TableBody from "@mui/material/TableBody";


import TableCell from "@mui/material/TableCell";


import TableContainer from "@mui/material/TableContainer";


import TableHead from "@mui/material/TableHead";


import TableRow from "@mui/material/TableRow";


import Paper from "@mui/material/Paper";


import { Card, Typography } from "@mui/material";


import LeaveService from "../lmtservices";


import Chip from "@mui/material/Chip";


import DeleteIcon from '@mui/icons-material/Delete';


import IconButton from '@mui/material/IconButton';


import axios from "../../axiosInstance";


import Tooltip from '@mui/material/Tooltip';


import ClearIcon from '@mui/icons-material/Clear';


const compoffservice = new LeaveService();


export default function Appliedcompoffhistory() {


const [Compoffdetails, setCompoffDetails] = React.useState([]);


const [cancel, setCancel] = React.useState("Cancel");

 

React.useEffect(() => {


getList() ;


}, [ ]);

 

function getList() {


compoffservice


.getCompoffDetails()


.then((res) => setCompoffDetails(res))


.catch((err) => console.error(err));


}


 


 


const postManagercomment = (id) => {
const data = {
level1_compoffc_status: cancel ,
};
console.log(data)


compoffservice
.patchCancelcompoff(id, data)
.then((_) => {
})
};


 


 


return (


<div style={{position:"relative", top:"80px"}}>


<Card className="mcompofftab" >


<Chip


label=" Applied Compoff History"


variant="outlined"


style={{


// marginLeft: "40%",


width: "270px",


marginBottom: "10px",


fontSize: "20px",


fontWeight: "600",


}}


/>


<TableContainer component={Paper} >


 


<Table sx={{ minWidth: 800 }} aria-label="simple table">


<TableHead>


<TableRow sx={{ backgroundColor: "#eceff1" }} >


<TableCell align="center"


sx={{ fontWeight: "600", color: "black" }} >ID</TableCell>


<TableCell


align="center"


sx={{ fontWeight: "600", color: "black" }}


>


Date


</TableCell>


<TableCell


align="center"


sx={{ fontWeight: "600", color: "black" }}


>


Leave Type


</TableCell>


<TableCell


align="center"


sx={{ fontWeight: "600", color: "black" }}


>


Total Levaes


</TableCell>


<TableCell


align="center"


sx={{ fontWeight: "600", color: "black" }}


>


Approve/Rejected By


</TableCell>


<TableCell


align="center"


sx={{ fontWeight: "600", color: "black" }}


>


compoff status


</TableCell>


<TableCell


align="center"


sx={{ fontWeight: "600", color: "black" }}


>


date_of_expiry


</TableCell>


<TableCell


align="center"


sx={{ fontWeight: "600", color: "black" }}


>


leave_collapsed


</TableCell>


<TableCell


align="center"


sx={{ fontWeight: "600", color: "black" }}


>


comment


</TableCell>


</TableRow>


</TableHead>

 

<TableBody>


{Compoffdetails.map((Compoffdetail) => {


 


var d = new Date(Compoffdetail.from_date);


d.setMonth(d.getMonth() + 3);


 


var cc = JSON.stringify(d);


 


var result =cc.substr(1,10);


const date = new Date(Compoffdetail.from_date);


const date1 = new Date(Compoffdetail.to_date);


var totalseconds = Math.abs(date1-date)/1000;


var days = Math.floor(totalseconds/(60*60*24));


 


if(Compoffdetail.level1_compoffc_status==='Approved')


{


Compoffdetail.level1_compoffc_status="Pending"


}


if(Compoffdetail.level2_compoffc_status==='Approved')


{


Compoffdetail.level1_compoffc_status="Approved"


}


return (


<TableRow


sx={{ "&:last-child td, &:last-child th": { border: 0 } }} >


 


<TableCell align="center" >{Compoffdetail.id}</TableCell>


 


<TableCell align="center">{Compoffdetail.from_date + " "+ "to"+ " "+ Compoffdetail.to_date}</TableCell>


 


 


<TableCell align="center">{Compoffdetail.leave_type}</TableCell>


 


<TableCell align="center">{days+1}</TableCell>


<TableCell align="center">{Compoffdetail.level1_approve_or_reject_by}</TableCell>


<TableCell align="center">{Compoffdetail.level1_compoffc_status}</TableCell>


 


<TableCell align="center">{ result}</TableCell>


<TableCell align="center">{Compoffdetail.leave_collapsed}</TableCell>


 


<TableCell align="center">


 


{Compoffdetail.comment}


 


{Compoffdetail.level1_compoffc_status==="Cancel"?" ":


 


<Tooltip title="Cancel">


<IconButton aria-label="Cancel" onClick={()=>postManagercomment(Compoffdetail.id)} value={cancel}>


<ClearIcon />


</IconButton>


</Tooltip>


 


}


 


</TableCell>


 


</TableRow>


);


})}


</TableBody>


</Table>


</TableContainer>


</Card>


</div>


);


}

 
 
 




 