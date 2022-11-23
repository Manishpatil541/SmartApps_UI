import React, { useState } from 'react'
import axios from "../../axiosInstance";
import { styled } from '@mui/material/styles';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import PhotoCamera from '@mui/icons-material/PhotoCamera';
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';

const Input = styled('input')({
  display: 'none',
});

const UploadTemplate = () => {
  const [state_files, setState_Files] = useState(null);

  const UploadFiles = function (event) {
    setState_Files(event);
  };

  const InsertFiles = async function () {
    const formData = new FormData();
    for (let index = 0; index < state_files.length; index++) {
      formData.append("files", state_files[index]);
    }

    await axios
      .post("", formData)
      .then((response) => {
        console.log(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };
  return (
    <>
      <Grid
        container
        direction="row"
        justifyContent="center"
        alignItems="center"
        padding={10}
      >
        <Stack direction="row" alignItems="center" spacing={2}>
          <label htmlFor="contained-button-file">
            <Input accept="image/*" id="contained-button-file" multiple type="file" />
            <Button variant="contained" component="span">
              Upload All Files
            </Button>
          </label>
          <label htmlFor="icon-button-file">
            <Input accept="image/*" id="icon-button-file" type="file" />
            <IconButton color="primary" aria-label="upload picture" component="span">
              <PhotoCamera />
            </IconButton>
          </label>
        </Stack>
      </Grid>
    </>
  );
};

export default UploadTemplate

