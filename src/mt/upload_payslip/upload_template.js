import React, { useState, useEffect, useCallback } from "react";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import {
  Card,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import MenuItem from "@mui/material/MenuItem";
import Button from "@mui/material/Button";
import UploadService from "./uploadservice";
import IconButton from '@mui/material/IconButton';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import Modal from '@mui/material/Modal';
import FormData from 'form-data';
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import DocViewer, { DocViewerRenderers } from "@cyntler/react-doc-viewer";
import Grid from '@mui/material/Grid';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';

const uploadservice = new UploadService();

function Upload_CSVTemplate() {

  const [policyDetails, setPolicyDetails] = useState([]);
  const [profileDetail, setProfileDetail] = useState({});

  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const [viewPolicy, setViewPolicy] = useState(false);
  const ViewHandleOpen = () => setViewPolicy(true)
  const ViewHandleClose = () => setViewPolicy(false);

  const [name, setName] = useState("")
  const [filepath, setFilePath] = useState({})
  const [paymonthyear, setPayMonthYear] = useState("")
  const [empid, setEmpid] = useState("")
  const [grade, setgrade] = useState("")
  const [joining_date, setjoining_date] = useState("")
  const [basic_stipend, setbasicstipend] = useState()
  const [acc_no, setacc_no] = useState("")
  const [hra, setHra] = useState()
  const [conveyance, setconveyance] = useState()
  const [special_pay, setspecial_pay] = useState()
  const [others, setothers] = useState()
  const [others_non_taxable, setothers_non_taxable] = useState()
  const [professional_tax, setprofessional_tax] = useState()
  const [pf, setPf] = useState()
  const [esic, setesic] = useState({})
  const [total_earning, settotal_earning] = useState()
  const [others_deduction, setothers_deduction] = useState()
  const [total_deduction, settotal_deduction] = useState()
  const [netpay, setnetpay] = useState("")
  // const [selectedUri, setSelectedUri] = useState("")

  const handleOnChange = e => {
    setFilePath(e.target.files[0]);
  };

  const handleOnSubmit = (e) => {
    e.preventDefault();
    let formData = new FormData()
    
    formData.append("employee_name", name);
    formData.append("pay_month_year", paymonthyear);
    formData.append("employee_id", empid);
    formData.append("grade", grade);
    formData.append("joining_date", joining_date);
    formData.append("basic_stipend", basic_stipend);
    formData.append("acc_no", acc_no);
    formData.append("hra", hra);
    formData.append("conveyance", conveyance);
    formData.append("special_pay", special_pay);
    formData.append("others", others);
    formData.append("others_non_taxable", others_non_taxable);
    formData.append("professional_tax", professional_tax);
    formData.append("pf", pf);
    formData.append("esic", esic);
    formData.append("total_earning", total_earning);
    formData.append("others_deduction", others_deduction);
    formData.append("total_deduction", total_deduction);
    formData.append("netpay", netpay);


    uploadservice
      .uploadPayslip(formData)
      .then((_) => {
        setName("");
        setFilePath("");
        setPayMonthYear("");
        setEmpid("");
        setgrade("");
        setjoining_date("")
        setbasicstipend("")
        setacc_no("")
        setHra("")
        setconveyance("")
        setspecial_pay("")
        setothers("")
        setothers_non_taxable("")
        setprofessional_tax("")
        setPf("")
        setesic("")
        settotal_earning("")
        setothers_deduction("")
        settotal_deduction("")
        setnetpay("")
      })
  }

  const style = {
    position: 'relative',
    left: '1%',
    width: 200,
    bgcolor: '#20ad96',
    color: 'white',
    border: '2px solid #000',
    boxShadow: 24,
  }

  // const handleViewDoc = (filepath) => {
  //   setSelectedUri(filepath);
  //   ViewHandleOpen();
  // }

  // const docs = [
  //   { uri: selectedUri },
  // ];

  return (
    <div>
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
          onClick={handleOpen}>
          Add Payslip
        </Button>

      </Grid>
      <Modal
        style={{
          justifyContent: "center",
          alignItems: "center"
        }}
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Card
          style={{

            marginTop: "10%",
            marginLeft: "25%",
            marginRight: "25%",
            boxShadow: "5px 10px 18px #888888",
          }}
        >
          <Box
            component="form" //#f3e5f5
            sx={{

              "& > :not(style)": {
                m: 0,
                width: "96%",
                marginLeft: "2.5ch",
                marginTop: "2ch",
              },
            }}
          >

            <input
              type="file"
              name="file_path"
              id="icon-button-photo"
              accept=".doc,.text/csv"
              onChange={handleOnChange}
            />
            <FormControl >
              <label htmlFor="icon-button-photo" style={{ justifyContent: "center", margin: "auto" }}>
                Upload Monthly Excel Payslip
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
                onClick={handleOnSubmit}
                style={{
                  backgroundColor: "blue",
                  color: "white",
                  width: "320px",
                  fontSize: "20px",
                  fontWeight: "550",
                  justifyContent: "center",
                  margin: "auto"
                }}
              >
                Upload Payslip
              </Button>
            </Grid>
          </Box>
        </Card>
      </Modal>
      {/* <Box
        style={{
          marginLeft: "15%",
          marginRight: "15%",
          boxShadow: "5px 10px 18px #888888",
        }}
      >
        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 550, justifyContent: "center", margin: "auto" }} aria-label="simple table">
            <TableHead>
              <TableRow sx={{ backgroundColor: "#eceff1" }}>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                >
                  SL.NO
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                >
                  Policy Name
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                >
                  Date
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                >
                  View
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {policyDetails.map((PolicyDetail, index) => {
                const moment = require('moment');
                let date = PolicyDetail.created_time
                let formateDate = moment(date).format('DD-MM-YYYY');

                return (
                  <TableRow>
                    <TableCell align="center">{index + 1}</TableCell>
                    <TableCell align="center">{PolicyDetail.policy_name}</TableCell>
                    <TableCell align="center">{formateDate}</TableCell>
                    <TableCell align="center">
                      <Button
                        onClick={() => handleViewDoc(PolicyDetail.filepath)}
                        sx={style}
                        variant="contained"
                        color="success"
                      >
                        View</Button>
                    </TableCell>
                    <Card
                      sx={{
                        boxShadow: "5px 10px 18px #888888",
                        width: "40%",
                        position: "absolute",
                        left: "450px",
                        top: '10%'
                      }}
                    >
                      <Modal
                        open={viewPolicy}
                        onClose={ViewHandleClose}
                        aria-labelledby="modal-modal-title"
                        aria-describedby="modal-modal-description"
                      >
                        <Box
                          sx={{
                            width: "90%",
                            height: "98%",
                            maxWidth: 900,
                            position: "relative",
                            // right: "200px",
                            left: "650px",
                            justifyContent: "center",
                            margin: "auto",
                            top: "10px",
                            bottom: "10px",
                            boxShadow: "5px 10px 18px #888888",
                          }}
                        >
                          <DocViewer
                            documents={docs}
                            pluginRenderers={DocViewerRenderers}
                          />
                        </Box>
                      </Modal>
                    </Card>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </TableContainer>
      </Box> */}
    </div >
  );
}




export default Upload_CSVTemplate;
