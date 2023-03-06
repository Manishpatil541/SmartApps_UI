import React, { useState, useContext } from 'react';
import axios from '../../axiosInstance';
import FormControl from '@mui/material/FormControl';
import IconButton from '@mui/material/IconButton';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import { ToastContext } from "../../providers/ToastProvider";
import Grid from '@mui/material/Grid';
import Button from "@mui/material/Button";

export default function PayslipImport() {
  const [file, setFile] = useState()
  const toast = useContext(ToastContext);

  function handleChange(e) {
    setFile(e.target.files[0])
  }

  function handleSubmit(e) {
    e.preventDefault()
    const url = 'http://127.0.0.1:8000/payslip/upload/';
    const formData = new FormData();
    formData.append('file', file);
    // formData.append('fileName', file.name);
    const config = {
      headers: {
        'content-type': 'multipart/form-data',
      },
    };
    axios.post(url, formData, config)
      .then((response) => {
        toast.showSuccess("File Uploaded Successfully!");
      })
      .catch((err) => {
        console.log(err)
        toast.showError('Error In Uploading File!')
      })

  }

  return (
    <div className="App" style={{position:'relative',top:'90px'}}>
      <Grid
        container
        direction="row"
        justifyContent="center"
        alignItems="center"
        paddingTop={5}
        paddingBottom={5}
      >
        <form>
          <h3>Payslip Upload Template</h3>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <input
              type="file"
              name="file"
              id="icon-button-photo"
              accept=" .csv, .xls, .xlsx"
              onChange={handleChange}
            />
            <FormControl>
              <label htmlFor="icon-button-photo" >
                Click Here To Upload Files
                <IconButton color="primary" component="span">
                  <UploadFileIcon />
                </IconButton>
              </label>
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                {file && `${file.name}`}
              </div>
            </FormControl>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '10px' }}>
            <Button
              variant="contained"
              size="medium"
              onClick={handleSubmit}
            >
              Submit
            </Button>
          </div>
        </form>
      </Grid>
    </div >
  );
}