import * as React from "react";
import { useState } from "react";
import MenuItem from "@mui/material/MenuItem";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { Select, TextareaAutosize, TextField,Box } from "@mui/material";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import { FormControl } from "@mui/material";
import { InputLabel } from "@mui/material";
import LeaveService from "../leaves/leaveservice";
import { useContext } from "react";
import { ToastContext } from "../../providers/ToastProvider";
import {
  DataGrid,
  GridToolbar,
  GridToolbarContainer,
  GridToolbarQuickFilter
} from "@mui/x-data-grid";

const leaveService = new LeaveService();
export default function Approvalleave() {
  const [Fromdate, setFromdate] = useState(null);
  const [Todate, setTodate] = useState(null);
  const [projectName, setProjectName] = React.useState("");
  const [value, setValue] = React.useState(0);
  const [enable, setEnable] = React.useState(false);
  const [mleavedetails, setMLeavedetails] = React.useState([]);
  const [Approved, setApproved] = React.useState("Approved");
  const [Rejeted, setRejected] = React.useState("Rejected");
  const toast = useContext(ToastContext);
  const [searchField, setSearchField] = useState("");
  const [manager_comment, setcomment] = React.useState("");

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
  const postManagercompoffcommentApprove = (id) => {
    const data = {
      manager_comment: manager_comment,
      leave_status: Approved,
    };
    console.log("data", data);
    leaveService.patchManagerLeavecomment(id, data).then((_) => {
      setcomment("");
    });
    toast.showSuccess("Approved Succssfull");
  };

  const postManagercompoffcommentReject = (id) => {
    const data = {
      manager_comment: manager_comment,
      leave_status: Rejeted
    };
    console.log("data", data);
    leaveService.patchManagercompoffcomment(id, data).then(_ => {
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
      field: "3",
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

        console.log(cellvalues);
        if (status === "Requested") {
          return <TextField  onChange={e => setcomment(e.target.value)} />;
        }

        if (status === "Approved") {
          return <TextField  onChange={e => setcomment(e.target.value)} />;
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
              <button
                onClick={() => postManagercompoffcommentApprove(id)}
                style={{ width: "80px", position: "relative", right: "6px" }}
                value={Approved}
              >
                Approve
              </button>

              <button onClick={() => postManagercompoffcommentReject(id)}
                value={Rejeted}
               style={{ position: "relative", width: "80px" }}>
                Reject
              </button>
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
         style={{position:"relative",bottom:"80px"}}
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
