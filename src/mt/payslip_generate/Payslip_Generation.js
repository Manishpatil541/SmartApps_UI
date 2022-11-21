import React, { useState, useEffect } from 'react';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import PaySlipService from "./service";
import { PDFViewer, PDFDownloadLink } from '@react-pdf/renderer';
import { Page, Document, StyleSheet, View, Text } from "@react-pdf/renderer";
import MyDocument from './utils/pdfHeader';
import useStore from './payStore'

const payslipservice = new PaySlipService();

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: theme.palette.text.secondary,
}));

export default function Payslip_Generation() {
  const [data, setData] = useState([])

  useEffect(() => {
    payslipservice
      .getPayslipData()
      .then((res) => setData(res))
      .catch((err) => console.error(err));
  }, []);

  let finalDate = new Date().toLocaleString('en-in', { month: 'long', year: 'numeric' })

  return (
    <>
      {/* <Item>Salary Slip for {finalDate} Month</Item>
      <PDFViewer width="100%" height="1000">
        <MyDocument />
      </PDFViewer> */}

      <Box>
        <Grid
          container
          direction="column"
          justifyContent="center"
          alignItems="center"
          spcaing={2}
        >
          {
            data && data.map((d) => {
              return <>
                <Grid container spacing={2}>
                  <Grid item xs>

                  </Grid>
                  <Grid item xs={6}>
                    <Item key={d.id}>Salary Slip for the {finalDate}</Item>
                  </Grid>
                  <Grid item xs>
                    View
                  </Grid>
                  <Grid item xs>
                    <PDFDownloadLink key={d.id} document={<MyDocument />} fileName={`${d.employee_name}_smart_payslip_${finalDate}`}>
                      {({ loading }) =>
                        loading ? (
                          <Button>Loading Document</Button>
                        ) : (
                          <Button variant='contained'>Download</Button>
                        )
                      }
                    </PDFDownloadLink>
                  </Grid>

                </Grid>
              </>
            })
          }
        </Grid>
      </Box>
    </>
  );
}



