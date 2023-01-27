import * as React from 'react';
import Box from '@mui/material/Box';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import { Card, Chip, Grid, TextField } from '@mui/material';
import Button from "@mui/material/Button";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { useState } from 'react';
import ProjectService from "../service";
import { useEffect } from 'react';
import { ToastContext } from '../../providers/ToastProvider';
import { data } from 'jquery';
import DocViewer, { DocViewerRenderers } from "@cyntler/react-doc-viewer";
import Modal from "@mui/material/Modal";
import { CSVLink } from "react-csv";

const projectService = new ProjectService();
function EmployeeConfirmationDetails() {
    const [status, setStatus] = useState('');
    const [employeeDetails, setEmployeeDetails] = useState([]);
    const [comment, setComment] = useState('')
    const [visible, setVisible] = useState(false);

    const [selectedUri, setSelectedUri] = useState("");
    const [viewPolicy, setViewPolicy] = useState(false);
    const ViewHandleOpen = () => setViewPolicy(true);
    const ViewHandleClose = () => setViewPolicy(false);

    const [options, setOptions] = useState({
        status: { choices: [] },
    });

    const toast = React.useContext(ToastContext);

    function getList() {
        projectService
            .getConfirmationDataDetails(`/api/activity/confirm_request/?status=${status}`)
            .then((res) => setEmployeeDetails(res.data))
            .catch((err) => console.error(err));
    }

    useEffect(() => {
        getList();
    }, [status])

    // console.log(status, 'statsu')
    // console.log(employeeDetails, 'employeeDetails')
    const getOptions = () => {
        projectService
            .getEmployeeStatusOptions()
            .then((data) => {
                setOptions(data.options);
            })
            .catch((_) => "There was an error fetching data");
    };

    const patchLeaveManagerApprove = (id) => {
        if (!comment) {
            toast.showError("Please Enter the comment")
        }
        else {
            const data = {
                comment: comment,
            };

            projectService
                .patchManagerConfirmationcomment(id, data, "confirm_employee")
                .then((_) => {
                    setComment("");
                    getList();
                    toast.showSuccess("Confirm Successfully");
                });
        }
    };

    const patchLeaveManagerNotconfirm = (id) => {
        if (!comment) {
            toast.showError("Please Enter the comment")
        }
        else {
            const data = {
                comment: comment,
            };

            projectService
                .patchManagerConfirmationcomment(id, data, "not_confirm_employee")
                .then((_) => {
                    setComment("");
                    getList();
                    toast.showSuccess("Not Confirmed");
                });
        }
    };

    useEffect(() => {
        // getList();
        getOptions();
    }, [])


    let dt = employeeDetails.filter((value) => value.employee_id === visible);
    // console.log("dt", dt)
    const handleViewDoc = (confirmation_letter) => {
        setSelectedUri(confirmation_letter);
        ViewHandleOpen();
    };
    const docs = [{ uri: selectedUri }];
    console.log(selectedUri)
    return (
        <>
            <Grid
                container
                direction="row"
                justifyContent="center"
                alignItems="center"
            >
                <FormControl fullWidth size='small' sx={{ width: '200px', mt: 5 }}>
                    <InputLabel id="demo-simple-select-label">Status</InputLabel>
                    <Select
                        value={status}
                        label="status"
                        onChange={(e) => setStatus(e.target.value)}
                    >
                        {options.status.choices.map((name) => (
                            <MenuItem key={name.value} value={name.value}>
                                {name.display_name}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>
            </Grid>

            <Grid
                container
                direction="row"
                justifyContent="center"
                alignItems="center"
            >
                <Box sx={{ mt: 5, width: "80%", }}>
                    <TableContainer component={Paper}>
                        <Table sx={{ minWidth: 650 }} aria-label="simple table">
                            <TableHead>
                                <TableRow sx={{ backgroundColor: "#57C4BE" }}>
                                    <TableCell align="center" sx={{ fontWeight: 600, fontSize: "15px", }}>View</TableCell>
                                    <TableCell align="center" sx={{ fontWeight: 600, fontSize: "15px", }}>Employee Name</TableCell>
                                    <TableCell align="center" sx={{ fontWeight: 600, fontSize: "15px", }}>Status</TableCell>
                                    <TableCell align="center" sx={{ fontWeight: 600, fontSize: "15px", }}>Comment</TableCell>
                                    <TableCell align="center" sx={{ fontWeight: 600, fontSize: "15px", }}>Actions</TableCell>
                                    <TableCell align="center" sx={{ fontWeight: 600, fontSize: "15px", }}>View</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {employeeDetails.map((details) => {
                                    return (
                                        <>
                                            <TableRow>
                                                <TableCell align="center"><Button variant='outlined' onClick={() => setVisible(details.employee_id)} >{details.employee_id}</Button></TableCell>
                                                <TableCell align="center">{details.employee_name_user}</TableCell>
                                                <TableCell align="center">{details.status}</TableCell>
                                                <TableCell align="center">{details.status === 'PENDING' ?
                                                    <TextField
                                                        onChange={(e) => setComment(e.target.value)} /> : <p style={{ position: 'relative', top: '8px' }}>{details.comment}</p>}</TableCell>
                                                <TableCell align="center">{details.status === 'PENDING' ? <><Button
                                                    onClick={() => patchLeaveManagerApprove(details.id)}
                                                    // value={confirmed}
                                                    variant="contained"
                                                    color="success"
                                                    size="small"
                                                >
                                                    Confirm
                                                </Button>
                                                    <Button sx={{ position: 'relative', left: "10px" }}
                                                        onClick={() => patchLeaveManagerNotconfirm(details.id)}
                                                        // value={notconfirmed}
                                                        variant="contained"
                                                        color="error"
                                                        size="small"
                                                    >
                                                        NOt Confirm
                                                    </Button></> : ''}
                                                    {details.status === 'CONFIRMED' ? <Chip
                                                        label="CONFIRMED "
                                                        variant="outlined"
                                                        sx={{ border: "1px solid green", color: "green" }}
                                                    /> : ''} {details.status === 'NOT_CONFIRMED' ? <Chip
                                                        label="NOT CONFIRMED "
                                                        variant="outlined"
                                                        sx={{ border: "1px solid red", color: "red" }}
                                                    /> : ''}</TableCell>
                                                <TableCell align="center"><Button variant='contained' onClick={() =>handleViewDoc(details.confirmation_letter)}>Confirmation Letter</Button></TableCell>
                                            </TableRow>
                                        </>
                                    )
                                })}

                            </TableBody>
                        </Table>
                    </TableContainer>

                </Box>
            </Grid>

            {visible &&
                // <hr />
                <div >

                    <Grid sx={{ mt: 2 }}
                        container
                        // direction="coloumn"
                        justifyContent="center"
                        alignItems="center"
                    >

                        {dt.map((data) => {
                            return (<>
                                <Grid 
                                    container
                                    direction="row"
                                    justifyContent="center"
                                    alignItems="center"
                                >
                                <Chip
                                    label={data.employee_name_user}
                                    variant="outlined"
                                    sx={{ border: "2px solid black", fontSize: '24px', width: '350px' }}
                                /></Grid>
                                <Grid sx={{mt:2}}
                                    container
                                    direction="column"
                                    justifyContent="center"
                                    alignItems="center"
                                >
                                    <TextField sx={{mt: 1, }} value={data.employee_name_user} label='Employee'>{data.employee_name_user}</TextField>
                                    <TextField sx={{mt: 1 }} value={data.doj} label='DOJ'>{data.doj}</TextField>
                                    <TextField sx={{mt: 1 }} value={data.employee_grade} label='Grade'>{data.employee_grade}</TextField>
                                    <TextField sx={{mt: 1 }} value={data.period_on_probation} label='Period on Probation'>{data.period_on_probation}</TextField>
                                    <TextField sx={{mt: 1 }} value={data.confirmation_due_date} label='Due date'>{data.confirmation_due_date}</TextField>
                                    <TextField sx={{mt: 1 }} value={data.location} label='Location'>{data.location}</TextField>
                                    <TextField sx={{mt: 1 }} value={data.adherence_to_office_hour} label='Employee'>{data.adherence_to_office_hour}</TextField>
                                    <TextField sx={{mt: 1 }} value={data.overall_health} label='Overall Health'>{data.overall_health}</TextField>
                                </Grid>
                            </>
                            )
                        })}
                    </Grid>

                </div>}

            {visible &&
                <div>
                    <Grid
                        container
                        direction="row"
                        justifyContent="center"
                        alignItems="center"
                    >
                        {dt.map((table) => {
                            return (
                                <>
                                    <TableContainer
                                        sx={{
                                            width: "70%",
                                            // marginRight: "50px",
                                            // marginLeft: "80px",
                                            padding: "20px",
                                            overflow: "inherit",
                                        }}
                                    >
                                        <Table
                                            sx={{
                                                marginRight: "300px",
                                                padding: "50px",
                                                justifyContent: "center",
                                            }}
                                        >
                                            <TableHead>
                                                <TableRow
                                                    style={{
                                                        height: "50px",
                                                        backgroundColor: "#57C4BE",
                                                        fontWeight: "bold",
                                                    }}
                                                >
                                                    <TableCell align="center" sx={{ fontWeight: "600", fontSize: "0.8rem" }}>
                                                        KRA Parameter
                                                    </TableCell>
                                                    <TableCell align="center"
                                                        sx={{
                                                            fontWeight: "600",
                                                            fontSize: "0.8rem",
                                                        }}
                                                    >
                                                        KRA Description
                                                    </TableCell>
                                                    <TableCell align="center" sx={{ fontWeight: "600", fontSize: "0.8rem", position: 'relative' }}>
                                                        Action
                                                    </TableCell>
                                                </TableRow>
                                            </TableHead>
                                            <TableBody>
                                                <TableRow>
                                                    <TableCell align="center">Customer Orientation</TableCell>
                                                    <TableCell align="center">
                                                        Adaptability to work in new project,processes and domains
                                                    </TableCell>
                                                    <TableCell align="center">{table.kra_employee_name.customer_orientation_1}</TableCell>
                                                </TableRow>
                                            </TableBody>

                                            <TableBody>
                                                <TableRow>
                                                    <TableCell align="center">Customer Orientation</TableCell>
                                                    <TableCell align="center">
                                                        Appreciations from the client
                                                    </TableCell>
                                                    <TableCell align="center">{table.kra_employee_name.customer_orientation_2}</TableCell>
                                                </TableRow>
                                            </TableBody>
                                            <TableBody>
                                                <TableRow>
                                                    <TableCell align="center">Customer Orientation</TableCell>
                                                    <TableCell align="center">
                                                        Handling of client communiation
                                                    </TableCell>
                                                    <TableCell align="center">{table.kra_employee_name.customer_orientation_3}</TableCell>
                                                </TableRow>
                                            </TableBody>
                                            <TableBody>
                                                <TableRow>
                                                    <TableCell align="center">Operational Excellence </TableCell>
                                                    <TableCell align="center">
                                                        Maintaining the defined FTR,EV & SV during the excution of the projects
                                                    </TableCell>
                                                    <TableCell align="center">{table.kra_employee_name.operational_excellence_1}</TableCell>
                                                </TableRow>
                                            </TableBody>

                                            <TableBody>
                                                <TableRow>
                                                    <TableCell align="center">Operational Excellence </TableCell>
                                                    <TableCell align="center">
                                                        Maintaining 95% productivity
                                                    </TableCell>
                                                    <TableCell align="center">{table.kra_employee_name.operational_excellence_2}</TableCell>
                                                </TableRow>
                                            </TableBody>
                                            <TableBody>
                                                <TableRow>
                                                    <TableCell align="center">Self Development</TableCell>
                                                    <TableCell align="center">
                                                        Ability to work independently and suggest process improvements
                                                    </TableCell>
                                                    <TableCell align="center">{table.kra_employee_name.self_development_1}</TableCell>
                                                </TableRow>
                                            </TableBody>
                                            <TableBody>
                                                <TableRow>
                                                    <TableCell align="center">Self Development</TableCell>
                                                    <TableCell align="center">
                                                        Learning one additional CANDIDATE tool for gain exposure in a domain
                                                    </TableCell>
                                                    <TableCell align="center">{table.kra_employee_name.self_development_2}</TableCell>
                                                </TableRow>
                                            </TableBody>
                                            <TableBody>
                                                <TableRow>
                                                    <TableCell align="center">People Management</TableCell>
                                                    <TableCell align="center">
                                                        Maintaining cardial working relation among the team
                                                    </TableCell>
                                                    <TableCell align="center">{table.kra_employee_name.people_management_1}</TableCell>
                                                </TableRow>
                                            </TableBody>
                                            <TableBody>
                                                <TableRow>
                                                    <TableCell align="center">People Management</TableCell>
                                                    <TableCell align="center">
                                                        Guiding,Supervising & Helping others at work
                                                    </TableCell>
                                                    <TableCell align="center">{table.kra_employee_name.people_management_2}</TableCell>
                                                </TableRow>
                                            </TableBody>
                                        </Table>
                                    </TableContainer>
                                    <Card
                                        sx={{
                                            boxShadow: "5px 10px 18px #888888",
                                            width: "40%",
                                            position: "absolute",
                                            left: "450px",
                                            top: "10%",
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
                                                    maxWidth: 1000,
                                                    display: "flex",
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
                                </>
                            )
                        })}
                    </Grid>
                </div>}
            {visible &&
                <>
                    <Grid
                        container
                        direction="row"
                        justifyContent="center"
                        alignItems="center"
                    >
                        {dt.map((data1) => {
                            return (
                                <>

                                    <Paper sx={{ width: "300px", padding: 3 }}>
                                        <Grid
                                            container
                                            direction="row"
                                            justifyContent="center"
                                            alignItems="center"
                                        >
                                            <Grid>
                                                <TextField multiline style={{ width: 220 }} value={data1.reason_for_recomendation}>{data1.reason_for_recomendation}</TextField>
                                            </Grid>

                                            <Grid sx={{ mt: 2 }}>
                                                <TextField multiline style={{ width: 220 }} value={data1.recomended_for}>{data1.recomended_for}</TextField>
                                            </Grid></Grid></Paper>
                                </>
                            )
                        })} </Grid></>}
        </>
    )

}

export default EmployeeConfirmationDetails;