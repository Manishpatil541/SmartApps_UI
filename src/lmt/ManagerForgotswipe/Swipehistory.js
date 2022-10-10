import React, { useState, useEffect } from "react";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import Chip from "@mui/material/Chip";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import useMediaQuery from "@mui/material/useMediaQuery";
import LeaveService from "../lmtservices";
import DeleteIcon from "@mui/icons-material/Delete";
import IconButton from "@mui/material/IconButton";
import axios from "../../axiosInstance";
import Tooltip from "@mui/material/Tooltip";
import ForgotSwipeSevice from "../Forgotswipe/ForgotSwipeSevice";
import ClearIcon from "@mui/icons-material/Clear";
import { TextField } from "@mui/material";
const ForgotSwipeSevices = new ForgotSwipeSevice();
export default function MforgotSwipehistory() {
  const [managerForgotswipe, setMangerforgotswipe] = useState([]);
  const [manager_comment, setcomment] = useState("");
  const [Approved, setApproved] = useState("Approved");
  const [Rejeted, setRejected] = useState("Rejected");
  let outime, outdate, intime, indate;
  useEffect(() => {
    getList();
  }, []);
  function getList() {
    ForgotSwipeSevices.getfotgotswipe()
      .then(res => setMangerforgotswipe(res))
      .catch(err => console.error(err));
  }

  const data = managerForgotswipe.map(forgotswipe => {
    if (forgotswipe.intime === null) {
      intime = forgotswipe.intime;
    } else {
      indate = forgotswipe.intime.substr(0, 10);
      intime = forgotswipe.intime.substr(11, 8).split("+05:30");

      if (
        forgotswipe.swipe_type === "In Time" ||
        forgotswipe.swipe_type === "Out time"
      ) {
        outdate = "";
        outime = "";
      }
    }
    if (forgotswipe.outtime === null) {
      outime = forgotswipe.outtime;
    } else {
      outdate = forgotswipe.outtime.substr(0, 10);
      outime = forgotswipe.outtime.substr(11, 8).split("+05:30");
      if (
        forgotswipe.swipe_type === "In Time" ||
        forgotswipe.swipe_type === "Out time"
      ) {
        indate = "";
        intime = "";
      }
    }
    return {
      ...forgotswipe,
      intime: intime,
      indate: indate,
      outime: outime,
      outdate: outdate
    };
  });

  const postManagercomment = id => {
    const data = {
      status: "Canceled"
    };

    console.log(data);
    ForgotSwipeSevices.patchCancelForgotSwipe(id, data).then(_ => {
      return alert("Canceled");
    });
  };
  const columns = [
    {
      field: "id",
      headerName: "ID",
      width: 100,
      headerAlign: "center",
      align: "center"
    },

    {
      field: "employee_name_user",
      headerName: "Employee name",
      width: 200,
      headerAlign: "center",
      align: "center"
    },
    {
      field: "swipe_type",
      headerName: "Swipe Type",
      width: 160,
      headerAlign: "center",
      align: "center"
    },

    {
      field: "indate",
      headerName: "In Date",
      width: 140,
      headerAlign: "center",
      align: "center"
    },
    {
      field: "intime",
      headerName: "In Time",
      width: 140,
      headerAlign: "center",
      align: "center"
    },
    {
      field: "outdate",
      headerName: "Out Date",
      width: 140,
      headerAlign: "center",
      align: "center"
    },
    {
      field: "outime",
      headerName: "Out Time",
      width: 140,
      headerAlign: "center",
      align: "center"
    },
    {
      field: "user_comment",
      headerName: "User Comment",
      width: 180,
      headerAlign: "center",
      align: "center"
    },
    {
      field: "status",
      headerName: "Status",
      width: 140,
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
        const status = cellvalues.row.status;

        if (status === "Requested") {
          return (
            <TextField label=" comment here " onChange={e => setcomment(e.target.value)} />
          );
        }

        if (status === "Approved") {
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
        const value = cellvalues.row.status;
        const id = cellvalues.row.id;

        console.log("id", id);
        if (value === "Requested") {
          return (
            <>
              
              <button
                style={{ width: "80px", position: "relative", right: "10px" }}
                value={Approved}
              >
                Approve
              </button>
              <button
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
            Toolbar: GridToolbar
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
