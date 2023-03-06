import React, { useState, useContext } from "react";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import IconButton from "@mui/joy/IconButton";
import FormData from "form-data";
import Card from "@mui/material/Card";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import FormControl from "@mui/joy/FormControl";
import FormLabel from "@mui/material/FormLabel";
import Textarea from "@mui/joy/Textarea";
import "@fontsource/public-sans";
import Grid from "@mui/material/Grid";
import Chip from "@mui/material/Chip";
import { CardHeader, TextField } from "@mui/material";

import HRDService from "./hrdservice";
import { ToastContext } from "../../providers/ToastProvider";

const hrdservice = new HRDService();

function HRDForm() {
  // state for the form's input fields
  const [input, setInput] = useState({});
  const [filepath, setFilePath] = useState({});

  const toast = useContext(ToastContext);

  // handle input change
  const handleChange = (event) => {
    setInput({
      ...input,
      [event.target.name]: event.target.value,
    });
  };

  // selecting file path
  const handleOnChange = (e) => {
    setFilePath(e.target.files[0]);
  };

  // handle form submission and updating formData to convert file path into binary
  const handleSubmit = (event) => {
    let formData = new FormData();
    Object.entries(input).forEach(([k, v]) => {
      formData.append(k, v);
    }); // iterate through edited details to add in form data
    formData.append("filepath", filepath);

    // make API call
    hrdservice
      .PostHRDDetails(formData)
      .then((_) => {
        toast.showSuccess("saved");
      })
      .catch((err) => console.error(err));

    event.target.reset();
    event.preventDefault();
  };

  return (
    <div style={{position:'relative',top:'90px'}}>
      <CardHeader
        style={{ display: "Flex", textAlign: "center"}}
        title={
          <h3 style={{ color: "Blue" }}>Employer & Employee Discussions</h3>
        }
      ></CardHeader>
      <Card style={{ marginLeft: "30%", marginRight: "30%" }}>
        <form onSubmit={handleSubmit}>
          <Grid
            container
            direction="row"
            justifyContent="center"
            alignItems="center"
          >
            <Chip
              label="New Discussion"
              variant="outlined"
              style={{
                backgroundColor: "#20ad96",
                color: "white",
                width: "250px",
                fontSize: "25px",
                fontWeight: "600",
                margin: "auto",
              }}
            />
          </Grid>
          <FormControl style={{ margin: 10 }}>
            <TextField
              label="Discussion Topic"
              name="discussion_topic"
              type="text"
              onChange={handleChange}
            />
          </FormControl>
          <FormControl style={{ margin: 10 }}>
            <TextField
              label="Employee ID"
              name="employee_id"
              type="number"
              onChange={handleChange}
            />
          </FormControl>
          <FormControl style={{ margin: 10 }}>
            <TextField
              label="Employee Name"
              name="employee_name"
              type="text"
              onChange={handleChange}
            />
          </FormControl>
          <FormControl style={{ margin: 10 }}>
            <Textarea
              label="Description"
              name="description"
              minRows={3}
              onChange={handleChange}
              placeholder="Type Description here…"
            />
          </FormControl>
          <input
            type="file"
            name="file_path"
            id="icon-button-photo"
            accept=".doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,
                                application/vnd.ms-excel, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, text/html"
            onChange={handleOnChange}
          />
          <FormControl>
            <label
              htmlFor="icon-button-photo"
              style={{ justifyContent: "center", margin: "auto" }}
            >
              Upload Files
              <IconButton color="primary" component="span">
                <UploadFileIcon />
              </IconButton>
            </label>
          </FormControl>
          <Grid
            container
            direction="row"
            justifyContent="center"
            alignItems="center"
            paddingTop={5}
            paddingBottom={5}
          >
            <Button
              variant="contained"
              size="large"
              type="submit"
              style={{
                backgroundColor: "blue",
                color: "white",
                width: "230px",
                fontSize: "20px",
                fontWeight: "550",
                justifyContent: "center",
                margin: "auto",
              }}
            >
              Add Discussion
            </Button>
          </Grid>
        </form>
      </Card>
    </div>
  );
}

export default HRDForm;
