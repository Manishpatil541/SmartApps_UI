import * as React from "react";
import { useState } from "react";
import { TextField, Box, Button } from "@mui/material";
import LeaveService from "../leaves/leaveservice";
import { useContext } from "react";
import { ToastContext } from "../../providers/ToastProvider";
import {
  DataGrid,
  GridToolbar,
  GridToolbarContainer,
  GridToolbarQuickFilter,
} from "@mui/x-data-grid";
import { availablecontext } from "../leaves/leaveavailability";

const leaveService = new LeaveService();
export default function Approvalleave() {
  const [mleavedetails, setMLeavedetails] = React.useState([]);
  const [Approved, setApproved] = React.useState("Approved");
  const [Rejeted, setRejected] = React.useState("Rejected");
  const toast = useContext(ToastContext);
  const [searchField, setSearchField] = useState("");
  const [manager_comment, setcomment] = React.useState("");
  const [Leavedetails, setLeaveDetails] = React.useState([]);

  let leavess;
  console.log(Leavedetails);
  const [options, setOptions] = useState({
    leave_status: { choices: [] },
  });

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

  React.useEffect(() => {
    leaveService
      .getLeaveDetails("api/leave_application/leave-availability/")
      .then((res) => setLeaveDetails(res))
      .catch((err) => console.error(err));
  }, []);
  const leaveDetailsData = React.useMemo(() => {
    Leavedetails.map((leaves) => {
      if (leaves.leave_type_leave === "Earned leave") {
        leavess = leaves.available_leaves;
      }
    });
    console.log(Leavedetails)
    return mleavedetails.map((d) => {
      let total =
        (new Date(d.to_date) - new Date(d.from_date)) / (3600 * 24 * 1000) + 1;

      if (d.leave === "Halfday_Leave") {
        total = 0.5;
      }
      return {
        ...d,
        total: total,
        leavess: leavess-total,
      };
    });
  }, [mleavedetails]);

  const postManagercompoffcommentApprove = (id) => {
    const data = {
      manager_comment: manager_comment,
    };
    console.log("data", data);
    leaveService
      .patchManagerLeavecomment(id, data, "approve_leave")
      .then((_) => {
        setcomment("");
      });
    toast.showSuccess("Approved Succssfull");
  };

  const postManagercompoffcommentReject = (id) => {
    const data = {
      manager_comment: manager_comment,
    };
    console.log(data);
    leaveService
      .patchManagerLeavecomment(id, data, "reject_leave")
      .then((_) => {
        setcomment("");
      });
    toast.showError("Rejeted Succssfull");
  };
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
      field: "leavess",
      headerName: " Leave Avail",
      width: 190,
      headerAlign: "center",
      align: "center",
    },
    {
      field: "requstedLeave",
      headerName: "Manager Comment",
      width: 190,
      headerAlign: "center",
      align: "center",
      renderCell: (cellvalues) => {
        const status = cellvalues.row.leave_status;

       
        if (status === "Requested") {
          return <TextField sx={{
            '& legend':{display:'none'},
            '& fieldset':{top:0},
          }} size="small" onChange={(e) => setcomment(e.target.value)} />;
        }

        if (status === "Approved") {
          return <TextField 
          sx={{
            '& legend':{display:'none'},
            '& fieldset':{top:0},}} size="small" variant="outlined" 
          onChange={(e) => setcomment(e.target.value)} />;
        }
      },
    },
    {
      field: "Action",
      headerName: " Action",
      width: 140,
      headerAlign: "center",
      align: "center",
      renderCell: (cellvalues) => {
        const value = cellvalues.row.leave_status;
        const id = cellvalues.row.id;

        if (value === "Requested") {
          return (
            <>
              <Button
                onClick={() => postManagercompoffcommentApprove(id)}
                sx={{
                  width: "120px",
                  position: "relative",
                  right: "5px",
                  fontSize: "12px",
                }}
                value={Approved}
                variant="contained"
                color="success"
                size="small"
              >
                Approve
              </Button>

              <Button
                onClick={() => postManagercompoffcommentReject(id)}
                value={Rejeted}
                variant="contained"
                color="error"
                size="small"
                sx={{
                  position: "relative",
                  width: "120px",
                  left: "5px",
                }}
              >
                Reject
              </Button>
            </>
          );
        }
      },
    },
  ];
  function CustomToolbar() {
    return (
      <GridToolbarContainer>
        <GridToolbarQuickFilter
          placeholder="Search"
          style={{ position: "relative", bottom: "80px" }}
        />

        <GridToolbar style={{ position: "relative", right: "220px" }} />
      </GridToolbarContainer>
    );
  }

  return (
    <div>
      <Box
        sx={{
          height: 400,
          width: "100%",
          position: "relative",
          top: "90px",
        }}
      >
        <DataGrid
          rows={leaveDetailsData}
          columns={columns}
          pageSize={10}
          rowsPerPageOptions={[5]}
          components={{ Toolbar: CustomToolbar }}
          checkboxSelection
        />
      </Box>
    </div>
  );
}
