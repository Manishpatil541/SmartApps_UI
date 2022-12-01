import React, { useState, useEffect } from "react";
import { styled } from "@mui/material/styles";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import PaySlipService from "./service";
import {
  PDFViewer,
  PDFDownloadLink,
  Page,
  Document,
  StyleSheet,
  View,
  Text,
} from "@react-pdf/renderer";
import DownloadForOfflineOutlinedIcon from "@mui/icons-material/DownloadForOfflineOutlined";
import MyDocument from "./utils/pdfHeader";
import moment from "moment";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";

const payslipservice = new PaySlipService();

export default function Payslip_Generation() {
  const [data, setData] = useState([]);

  useEffect(() => {
    payslipservice
      .getPayslipData()
      .then((res) => setData(res))
      .catch((err) => console.error(err));
  }, []);

  let currentYear = new Date().getFullYear();
  let previousYear = currentYear - 1;
  let nextYear = currentYear + 1;

  const result = data.filter((month) => {
    let dates = month.pay_month_year.substr(0, 4);
    if (dates == previousYear) {
      return {
        ...data,
      }
    }

  })
  console.log(result)

  return (
    <>
      <Grid
        container
        direction="column"
        justifyContent="center"
        alignItems="center"
        paddingLeft={30}
        paddingRight={30}
      >
        <TableContainer>
          <Table aria-label="simple table">
            <TableHead>
              <TableRow sx={{ backgroundColor: "#eceff1", }}>
                <TableCell align='center'> SL.NO</TableCell>
                <TableCell align='center'>Payslips</TableCell>
                <TableCell align='center'>Download</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {

                data && data.map((d, index) => {
                  let monthyDate = moment(d.pay_month_year).format("MMMM - YYYY")
                  return <>
                    <TableRow>
                      <TableCell align='center'>{index + 1}</TableCell>
                      <TableCell key={d.id} align='center'>
                        Salary Slip for the Month - {monthyDate}
                      </TableCell>
                      <TableCell align='center'>
                        <PDFDownloadLink document={<MyDocument data={d} />} fileName={`${d.employee_name}_smart_payslip_${monthyDate}`}>
                          <Button variant='contained' style={{ borderRadius: 28 }} startIcon={<DownloadForOfflineOutlinedIcon />}>Download </Button>
                        </PDFDownloadLink>
                      </TableCell>
                    </TableRow>
                  </>
                })
              }
            </TableBody>
          </Table>
        </TableContainer>
      </Grid>
    </>
  );
}

// react-pdf view pdf document on button click?
