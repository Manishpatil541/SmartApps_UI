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
import PolicyService from "./policyservice";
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
import { connect } from "react-redux";
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';

const policyservice = new PolicyService();

function Policy({ user }) {

    const [policyDetails, setPolicyDetails] = useState([]);
    const [profileDetail, setProfileDetail] = useState({});

    const [open, setOpen] = useState(false);
    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);

    const [viewPolicy, setViewPolicy] = useState(false);
    const ViewHandleOpen = () => setViewPolicy(true)
    const ViewHandleClose = () => setViewPolicy(false);

    const [options, setOptions] = useState({
        user_type: { choices: [] },
        status: { choices: [] },
        created_by: { choices: [] }
    })

    const [policyName, setPolicyName] = useState()
    const [file,setFile] = useState()
    const [filepath, setFilePath] = useState({})
    const [userType, setUserType] = useState()
    const [status, setStatus] = useState()
    const [createdby, setCreatedBy] = useState()
    const [selectedUri, setSelectedUri] = useState("")

    const getProfile = useCallback(() => {
        if (user) {
            policyservice
                .getProfileDetails(user)
                .then((response) => setProfileDetail(response))
                .catch((err) => console.error(err));
        }
    }, [user]);

    let userRole = profileDetail.role
    console.log('userRole', userRole)

    useEffect(() => {
        getProfile();
    }, [getProfile]);

    const getOptions = () => {
        policyservice
            .getPolicyOptions()
            .then((data) => {
                setOptions(data.options);
            })
            .catch((error) => {
                console.log(error);
            });
    }

    useEffect(() => {
        getOptions();
    }, []) //eslint-disable-line react-hooks/exhaustive-deps

    const handleOnChange = e => {
        setFilePath(e.target.files[0]);
        setFile(e.target.files[0])
    };

    const handleOnSubmit = (e) => {
        e.preventDefault();
        let formData = new FormData()

        formData.append("filepath", filepath);
        formData.append("policy_name", policyName);
        formData.append("user_type", userType);
        formData.append("status", status);
        formData.append("created_by", createdby);

        policyservice
            .addPolicy(formData)
            .then((_) => {
                setPolicyName("");
                setFilePath("");
                setUserType("");
                setStatus("");
                setCreatedBy("");
                // handleClose("");
                // getPolicyList("");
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



    const getPolicyList = () => {
        policyservice
            .getPolicyDetails()
            .then((res) => setPolicyDetails(res))
            .catch((err) => console.error(err));
    }
    console.log(policyDetails)

    useEffect(() => {
        getPolicyList();
    }, []);


    const handleViewDoc = (filepath) => {
        setSelectedUri(filepath);
        ViewHandleOpen();
    }

    const docs = [
        { uri: selectedUri },
    ];

    const deleteRow = (id) => {
        policyservice.deletePolicy(id);
        // getPolicyList();
    };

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
                {
                    userRole === "CEO" || userRole === "HR Admin" || userRole === "Admin" ?
                        <Button
                            variant="contained"
                            onClick={handleOpen}>
                            Add Policy</Button> : null
                }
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
                        <Grid
                            container
                            direction="row"
                            justifyContent="center"
                            alignItems="center"
                        >
                            <Chip
                                label="Add Policies"
                                variant="outlined"
                                style={{
                                    backgroundColor: "#20ad96",
                                    color: "white",
                                    width: "340px",
                                    fontSize: "20px",
                                    fontWeight: "600",
                                }}
                            /></Grid>
                        {/* <FormControl fullWidth> */}
                        <TextField
                            label="Policy Name"
                            value={policyName}
                            onChange={(e) => setPolicyName(e.target.value)}
                        />
                        <FormControl fullWidth>
                            <InputLabel id="demo-simple-select-label">User Type</InputLabel>
                            <Select
                                labelId="demo-simple-select-label"
                                id="demo-simple-select"
                                label="User Type"
                                value={userType}
                                onChange={e => setUserType(e.target.value)}
                            >
                                {options.user_type.choices.map((name) => (
                                    <MenuItem key={name.value} value={name.value}>
                                        {name.display_name}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>

                        <FormControl fullWidth>
                            <InputLabel id="demo-simple-select-label">Status</InputLabel>
                            <Select
                                labelId="demo-simple-select-label"
                                id="demo-simple-select"
                                label="Status"
                                value={status}
                                onChange={e => setStatus(e.target.value)}
                            >
                                {options.status.choices.map((name) => (
                                    <MenuItem key={name.value} value={name.value}>
                                        {name.display_name}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                        <FormControl fullWidth>
                            <InputLabel id="demo-simple-select-label">Created By</InputLabel>
                            <Select
                                labelId="demo-simple-select-label"
                                id="demo-simple-select"
                                label="Created By"
                                value={createdby}
                                onChange={e => setCreatedBy(e.target.value)}
                            >
                                {options.created_by.choices.map((name) => (
                                    <MenuItem key={name.value} value={name.value}>
                                        {name.display_name}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                        <input
                            type="file"
                            name="file_path"
                            id="icon-button-photo"
                            accept=".doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,
                                application/vnd.ms-excel, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, text/html"
                            onChange={handleOnChange}
                        />
                        <FormControl >
                            <label htmlFor="icon-button-photo" style={{ justifyContent: "center", margin: "auto" }}>
                                Upload Files
                                <IconButton color="primary" component="span">
                                    <UploadFileIcon />
                                </IconButton>
                            </label>
                            <div style={{ display: 'flex', justifyContent: 'center' }}>
                                {file && `${file.name}`}
                            </div>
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
                                Add Policy
                            </Button>
                        </Grid>
                    </Box>
                </Card>
            </Modal>
            <Box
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
                                <TableCell
                                    align="center"
                                    sx={{ fontWeight: "600", color: "black", fontSize: "15px" }}
                                >
                                    Select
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
                                        <TableCell align="center">
                                            <Button
                                                onClick={() => deleteRow(PolicyDetail.id)}
                                                // sx={{widows:200}}
                                                variant="contained"
                                                color="error"
                                            >
                                                Delete</Button>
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
            </Box>
        </div >
    );
}

const mapStateToProps = (state) => {
    return {
        user: state.user,
    };
};


export default connect(mapStateToProps)(Policy);
