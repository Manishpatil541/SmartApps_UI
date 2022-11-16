import "bootstrap/dist/css/bootstrap.min.css";
import React, { useEffect, useState } from "react";
import Select from "@mui/material/Select";
import Box from "@mui/material/Box";
import InputLabel from "@mui/material/InputLabel";
import FormControl from "@mui/material/FormControl";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";


const userData = [
  { name: "Jeevan" },
  { name: "Manish" },
  { name: "Prince" },
  { name: "Arti" },
  { name: "rahul" },
];

function BlockApp() {
  const [users, setUsers] = useState([]);

  console.log(users);

  useEffect(() => {
    setUsers(userData);
  }, []);

  return (
    <div className="container my-4" style={{ width: "500px" }}>
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center ",
        }}
      >
        <InputLabel sx={{ fontWeight: "bold" }} id="demo-simple-select-label">
          Block TimeSheet For All Employees:
        </InputLabel>

        <Button
          sx={{ marginTop: "3%", marginLeft: "5%" }}
          variant="contained"
          color="error"
        >
           Block
        </Button>
      </div>
    </div>
  );
}

export default BlockApp;
