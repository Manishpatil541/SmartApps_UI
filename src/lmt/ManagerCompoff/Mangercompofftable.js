import React, { useState, useEffect } from "react";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import Box from "@mui/material/Box";
import CompoffService from "../compoff/compoffservice";
import { TextField } from "@mui/material";
import { ToastContext } from "../../providers/ToastProvider";
import { useContext } from "react";
const compoffservice = new CompoffService();

function Mangercompofftable() {
  const [compoffDetails, setCompoffDetails] = useState([]);
  const [Approved, setApproved] = useState("Approved");
  const [Rejeted, setRejected] = useState("Rejected");
  const [manager_comment, setcomment] = React.useState("");
  const toast = useContext(ToastContext);
  useEffect(() => {
    compoffservice
      .getCompoffDetails()
      .then(res => setCompoffDetails(res))
      .catch(err => console.error(err));
  }, []);

  const data = compoffDetails.map(compoffDetail => {
    const date = new Date(compoffDetail.from_date);
    const date1 = new Date(compoffDetail.to_date);
    const totalseconds = Math.abs(date1 - date) / 1000;
    const total_leaves = Math.floor(totalseconds / (60 * 60 * 24)) + 1;
    return {
      ...compoffDetail,
      manager_comment: manager_comment,
      Total_Leavs: total_leaves
    };
  });

  const postManagercompoffcommentApprove = id => {
    const data = {
      manager_comment: manager_comment,
      level1_compoffc_status: Approved
    };
    console.log("data", data);
    compoffservice.patchManagercompoffcomment(id, data).then(_ => {
      setcomment("");
    });
    toast.showSuccess("Approved Succssfull");
  };

  const postManagercompoffcommentReject = id => {
    const data = {
      manager_comment: manager_comment,
      level1_compoffc_status: Rejeted
    };
    console.log("data", data);
    compoffservice.patchManagercompoffcomment(id, data).then(_ => {
      setcomment("");
    });
    toast.showError("Rejeted Succssfull");
  };
  const columns = [
    {
      field: "id",
      headerName: "Employee Id",
      width: 160,
      headerAlign: "center",
      align: "center"
    },
    {
      field: "from_date",
      headerName: "From Date",
      width: 140,
      headerAlign: "center",
      align: "center"
    },

    {
      field: "to_date",
      headerName: " To Date",
      width: 140,
      headerAlign: "center",
      align: "center"
    },
    {
      field: "employee_name_compoff",
      headerName: "Compoff Requested By",
      width: 220,
      headerAlign: "center",
      align: "center"
    },
    {
      field: "level1_compoffc_status",
      headerName: "CompOff Status",
      width: 200,
      headerAlign: "center",
      align: "center"
    },
    {
      field: "Total_Leavs",
      headerName: "  Total Leavs",
      width: 140,
      headerAlign: "center",
      align: "center"
    },
    {
      field: "comment",
      headerName: "User Comment",
      width: 180,
      headerAlign: "center",
      align: "center"
    },

    {
      field: "manager_comment",
      headerName: " Manager Comment",
      width: 200,
      headerAlign: "center",
      align: "center",
      renderCell: cellvalues => {
        const value = cellvalues.row.level1_compoffc_status;

        if (value === "Requested") {
          return (
            <TextField label="  " onChange={e => setcomment(e.target.value)} />
          );
        }

        if (value === "Approved") {
          return <p>{manager_comment}</p>;
        }
      }
    },
    {
      field: "Action",
      headerName: " Action",
      width: 140,
      headerAlign: "center",
      align: "center",
      renderCell: cellvalues => {
        const value = cellvalues.row.level1_compoffc_status;
        const id = cellvalues.row.id;

        console.log("id", id);
        if (value === "Requested") {
          return (
            <>
              {" "}
              <button
                onClick={() => postManagercompoffcommentApprove(id)}
                style={{ width: "80px", position: "relative", right: "10px" }}
                value={Approved}
              >
                Approve
              </button>
              <button
                onClick={() => postManagercompoffcommentReject(id)}
                value={Rejeted}
                style={{ position: "relative", width: "80px" }}
              >
                Reject
              </button>
            </>
          );
        }
      }
    }
  ];
  return (
    <div>
      <Box
        sx={{ height: 400, width: "100%", position: "relative", top: "78px" }}
      >
        <DataGrid
          components={{
            Toolbar: GridToolbar,
             
          }}
          rows={data}
          columns={columns}
          pageSize={4}
          rowsPerPageOptions={[1]}
        />
      </Box>
    </div>
  );
}

export default Mangercompofftable;
