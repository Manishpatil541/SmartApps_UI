import React, { useState, useEffect } from "react";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import PaySlipService from "./service";
import DownloadForOfflineOutlinedIcon from "@mui/icons-material/DownloadForOfflineOutlined";
import moment from "moment";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";

const payslipservice = new PaySlipService();

export default function Payslip_Secondlastyear() {
  const [data, setData] = useState([]);

  useEffect(() => {
    payslipservice
      .getPayslipData()
      .then((res) => setData(res))
      .catch((err) => console.error(err));
  }, []);

  let lastYear = new Date().getFullYear() - 2;

  const result = data.filter((d) => {
    let dates = d.pay_month_year.substr(0, 4);
    if (dates == lastYear) {
      return {
        ...d,
      };
    }
  });

  // const downloadPdf = id => {
  //   payslipservice.downloadFile(id);
  // };
  const downloadPdf = (data) => {
    payslipservice.downloadFile(
      data.id,
      `${data.employee_name}_smartpayslip_${data.pay_month_year}`
    );
  };

  return (
    <div >
      <Grid
        container
        direction="column"
        justifyContent="center"
        alignItems="center"
      >
        <TableContainer>
          <Table aria-label="simple table">
            <TableHead>
              <TableRow sx={{ backgroundColor: "#eceff1" }}>
                <TableCell align="center"> SL.NO</TableCell>
                <TableCell align="center">Payslips</TableCell>
                <TableCell align="center">Download</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {result &&
                result.map((d, index) => {
                  let monthyDate = moment(d.pay_month_year).format(
                    "MMMM - YYYY"
                  );
                  return (
                    <>
                      <TableRow>
                        <TableCell align="center">{index + 1}</TableCell>
                        <TableCell key={d.id} align="center">
                          Salary Slip for the Month - {monthyDate}
                        </TableCell>
                        <TableCell align="center">
                          <Button
                            onClick={() => downloadPdf(d)}
                            variant="contained"
                            startIcon={<DownloadForOfflineOutlinedIcon />}
                          >
                            Download
                          </Button>
                        </TableCell>
                      </TableRow>
                    </>
                  );
                })}
            </TableBody>
          </Table>
        </TableContainer>
      </Grid>
    </div>
  );
}
