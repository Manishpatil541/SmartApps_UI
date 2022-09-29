import * as React from "react";
import LeaveService from "../lmtservices";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import ClearIcon from "@mui/icons-material/Clear";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import { DataGrid, GridToolbar, GridToolbarContainer } from "@mui/x-data-grid";
import Fullday from "./fullday";
import HalfDay from "./halfday";
 

let cancel = "Cancelled";
const leaveService = new LeaveService();
export default function Appliedcompoffhistory() {
  const [Leavedetails, setLeaveDetails] = React.useState([]);

  

  React.useEffect(() => {
    getList();
}, []);
  
function getList()
{

 
    leaveService
      .getLeaveDetails("api/leave_application/leave-history/")
      .then((res) => setLeaveDetails(res))
      .catch((err) => console.error(err));
  } 


  const finalData = React.useMemo(() => {
    return Leavedetails.map((d) => ({
      ...d,

      total:
        (new Date(d.to_date) - new Date(d.from_date)) / (3600 * 24 * 1000) + 1,
    }));
  }, [Leavedetails]);
  

  console.log("finalData", finalData);

  const ApprovedLeaves = React.useMemo(() => {
    let Approvedsum = 0;

    for (let i = 0; i < finalData.length; i++) {
      if (
        finalData[i].leave_status === "Approved" &&
        finalData[i].leave_type === "Earned leave"
      ) {
        Approvedsum += finalData[i].total;
        console.log("Approved Sum --,", Approvedsum);
      }
    }
    return Approvedsum;
  }, [finalData]);

  let Requestedsum = 0;
  const RequestedLeaves = React.useMemo(() => {
    for (let i = 0; i < finalData.length; i++) {
      if (
        finalData[i].leave_status === "Requested" &&
        finalData[i].leave_type === "Earned leave"
      ) {
        Requestedsum += finalData[i].total;
        console.log("Requestedsum Sum --,", Requestedsum);
      }
    }
    return Requestedsum;
  }, [finalData]);

  window.name = ApprovedLeaves;
  window.name1 = RequestedLeaves;

  const CasualApprovedLeaves = React.useMemo(() => {
    let Approvedsum1 = 0;

    for (let i = 0; i < finalData.length; i++) {
      if (
        finalData[i].leave_status === "Approved" &&
        finalData[i].leave_type === "Casual leave"
      ) {
        Approvedsum1 += finalData[i].total;
        console.log("Approved Sum --,", Approvedsum1);
      }
    }
    return Approvedsum1;
  }, [finalData]);

  let Requestedsum1 = 0;
  const CasualRequestedLeaves = React.useMemo(() => {
    for (let i = 0; i < finalData.length; i++) {
      if (
        finalData[i].leave_status === "Requested" &&
        finalData[i].leave_type === "Casual leave"
      ) {
        Requestedsum1 += finalData[i].total;
        console.log("casual requested --,", Requestedsum1);
      }
    }
    return Requestedsum1;
  }, [finalData]);

  window.CasualApprovedLeaves = CasualApprovedLeaves;
  window.CasualRequestedLeaves = CasualRequestedLeaves;

  const OptionalApprovedLeaves = React.useMemo(() => {
    let Approvedsum2 = 0;

    for (let i = 0; i < finalData.length; i++) {
      if (
        finalData[i].leave_status === "Approved" &&
        finalData[i].leave_type === "optional leave"
      ) {
        Approvedsum2 += finalData[i].total;
        console.log("Approved Sum --,", Approvedsum2);
      }
    }
    return Approvedsum2;
  }, [finalData]);

  let Requestedsum2 = 0;
  const OptionalRequestedLeaves = React.useMemo(() => {
    for (let i = 0; i < finalData.length; i++) {
      if (
        finalData[i].leave_status === "Requested" &&
        finalData[i].leave_type === "optional leave"
      ) {
        Requestedsum2 += finalData[i].total;
        console.log("casual requested --,", Requestedsum2);
      }
    }
    return Requestedsum2;
  }, [finalData]);

  window.OptionalApprovedLeaves = OptionalApprovedLeaves;
  window.OptionalRequestedLeaves = OptionalRequestedLeaves;

  const data = finalData.map((Leavedetail) => {
      window.id = Leavedetail.id;
      window.fromdate = Leavedetail.from_date;
      window.todate = Leavedetail.to_date;
      if (Leavedetail.leave === "Halfday_Leave") {
        Leavedetail.total = 0.5;
      }

    return {
      ...Leavedetail,
       
    };
  });

  return (
    <>
    <Fullday  refresh={getList}/>
    <div style={{position:"relative",left:"180px",bottom:"37px"}}>
    <HalfDay refresh={getList}/>
    </div>
      <Box
        sx={{ height: 400, width: "90%", position: "relative", top: "60px",left:"100px"}}
      >
        <DataGrid
          rows={data}
          columns={columns}
          pageSize={10}
          rowsPerPageOptions={[5]}
          components={{ Toolbar: GridToolbar }}
        />
      </Box>
    </>
  );
}

const postManagercomment = (id) => {
  const data = {
    leave_status: cancel,
  };

  console.log(data);
  leaveService
  .patchManagerLeavecomment(id, data)
  .then((_) => {});
};

const columns = [
  {
    field: "id",
    headerName: "Id",
    width: 120,
    headerAlign: 'center',
    align: 'center',
  },
  {
    field: "leave",
    headerName: "Leave",
    width: 170,
    headerAlign: 'center',
    align: 'center',
  },
  {
    field: "from_date",
    headerName: "From date",
    width: 170,
    headerAlign: 'center',
    align: 'center',
  },
  {
    field: "to_date",
    headerName: "To date",
    width: 170,
    headerAlign: 'center',
    align: 'center',
  },
  {
    field: "leave_type",
    headerName: "Leavetype",
    width: 170,
    headerAlign: 'center',
    align: 'center',
  },
  {
    field: "total",
    headerName: "Total Levaes",
    width: 170,
    headerAlign: 'center',
    align: 'center',
  },

  {
    field: "leave_status",
    headerName: "leave_status",
    width: 170,
    headerAlign: 'center',
    align: 'center',
  },

  {
    field: "comment",
    headerName: "Comment",
    width: 170,
    headerAlign: 'center',
    align: 'center',
  },

  {
    field: "Action",
    headerName: "Action",
    renderCell: (cellvalues) => {
      const a = cellvalues.row.leave_status;

      if (a === "Requested") {
        return (
          <Tooltip title="Cancel">
            <IconButton
              aria-label="Cancel"
              onClick={() => postManagercomment(window.id)}
            >
              <ClearIcon />
            </IconButton>
          </Tooltip>
        );
      }
      if (a === "Approved") {
        return <p>Approved</p>;
      }
      if (a === "Rejected") {
        return <p>Rejected</p>;
      } else {
        return <p>Cancelled</p>;
      }
    },
  },
];
