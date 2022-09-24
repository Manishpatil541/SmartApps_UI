import * as React from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import LeaveService from "../lmtservices";
import Chip from "@mui/material/Chip";
import { styled } from "@mui/material/styles";
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import ClearIcon from '@mui/icons-material/Clear';
import { Card } from "@mui/material";
import Fullday from "./fullday";
import { UserContext } from "./fullday";
import LeaveAvailability from "./leaveavailability";
// xs, extra-small: 0px
// sm, small: 600px
// md, medium: 900px
// lg, large: 1200px
// xl, extra-large: 1536px

const leaveService = new LeaveService();

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: theme.palette.mode === "dark" ? "#1A2027" : "#fff",
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: "center",
  color: theme.palette.text.secondary,
}));

export default function LeaveHistory() {
  const [Leavedetails, setLeaveDetails] = React.useState([]);
  const [cancel, setCancel] = React.useState("Cancelled");

  React.useEffect(() => {
    leaveService
      .getLeaveDetails("api/leave_application/leave-history")
      .then((res) => setLeaveDetails(res))
      .catch((err) => console.error(err));
  }, []);

  const postManagercomment = (id) => {
    const data = {
      leave_status: cancel,
    };
    console.log("data",data);

    leaveService
    .patchManagerLeavehistory(id, data)
    .then((_) => {});
  };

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
  return (
    <div style={{}} className="table2">
      <Grid container spacing={1}>
        <Grid item xs={12} xl={12} sm={12} lg={12} md={12}>
          <Chip
            className="chip"
            label=" Leave History"
            variant="outlined"
            style={{
              marginLeft: "40%",
              width: "240px",
              marginBottom: "10px",
              fontSize: "20px",
              fontWeight: "600",
              fontFamily: "raleway Regular",
            }}
          />

          <TableContainer component={Paper} className="table">
            <Table
              sx={{ minWidth: 650 }}
              aria-label="simple table"
              id="myTable"
            >
              <TableHead>
                <TableRow style={{ backgroundColor: "#eceff1" }}>
                  <TableCell align="center" sx={{ fontWeight: "600" }}>
                    ID
                  </TableCell>
                  <TableCell align="center" sx={{ fontWeight: "600" }}>
                    Leave
                  </TableCell>
                  <TableCell align="center" sx={{ fontWeight: "600" }}>
                    Leave Type
                  </TableCell>
                  <TableCell align="center" sx={{ fontWeight: "600" }}>
                    From Date
                  </TableCell>
                  <TableCell align="center" sx={{ fontWeight: "600" }}>
                    To Date
                  </TableCell>
                  <TableCell align="center" sx={{ fontWeight: "600" }}>
                    Total Leaves
                  </TableCell>
                  <TableCell align="center" sx={{ fontWeight: "600" }}>
                    Leave Status
                  </TableCell>
                  <TableCell align="center" sx={{ fontWeight: "600" }}>
                    comment
                  </TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {finalData.map((Leavedetail) => {
                  if (Leavedetail.leave === "Halfday_Leave") {
                    Leavedetail.total = 0.5;
                  }
                  return (
                    <TableRow className="a">
                      <TableCell align="center">{Leavedetail.id}</TableCell>
                      <TableCell align="center">{Leavedetail.leave}</TableCell>
                      <TableCell align="center">
                        {Leavedetail.leave_type}
                      </TableCell>
                      <TableCell align="center">
                        {Leavedetail.from_date}
                      </TableCell>
                      <TableCell align="center">
                        {Leavedetail.to_date}
                      </TableCell>
                      <TableCell align="center">{Leavedetail.total}</TableCell>
                      <TableCell align="center">
                        {Leavedetail.leave_status}
                      </TableCell>
                      <TableCell align="center">
                        {Leavedetail.comment}
                        {Leavedetail.leave_status === "Cancelled"||Leavedetail.leave_status === "Approved"
                        ||Leavedetail.leave_status === "Rejected" ? " ": 
                          <Tooltip title="Cancelled">
                            <IconButton
                              aria-label="Cancelled"
                              onClick={() =>postManagercomment(Leavedetail.id)}
                              value={cancel}
                            >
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
        </Grid>
      </Grid>
    </div>
  );
}
