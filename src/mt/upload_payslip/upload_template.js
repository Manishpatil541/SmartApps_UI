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
import Papa from 'papaparse'

const Input = styled('input')({
  display: 'none',
});

const UploadTemplate = () => {
  const [userJSON, setUserJSON] = useState()
  const [uploadedCSV, setUploadedCSV] = useState(null)

    const handleCSVSubmit = (e) => {
        e.preventDefault()

        Papa.parse(uploadedCSV, {
            header: true,
            complete: (results) => {
                console.log({ results })
                setUserJSON(results)
            },
        })
    }

    const handleCSVUpload = (e) => {
        console.log(e.target.files[0])
        setUploadedCSV(e.target.files[0])
    }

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
            <Button variant="contained" component="span" onChange={handleCSVSubmit}>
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


