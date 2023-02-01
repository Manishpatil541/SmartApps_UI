import * as React from 'react';
import Box from '@mui/material/Box';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import { Card, Chip, Grid, NativeSelect, TextField } from '@mui/material';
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
import { useCallback } from 'react';
import { connect } from "react-redux";

const projectService = new ProjectService();
function EmployeeConfirmationDetails({ user }) {
    // const initialValues = {
    //     employee_name_user: "",
    //     doj: " ",
    //     period_on_probation: " ",
    //     location: "",
    //     adherence_to_office_hour: "",
    //     overall_health: "",

    // }
    const [status, setStatus] = useState('');
    const [employeeDetails, setEmployeeDetails] = useState([]);
    const [comment, setComment] = useState('')
    const [visible, setVisible] = useState(false);
    const [profileDetail, setProfileDetail] = useState({});
    // const [formValues, setFormvalues] = useState(initialValues);
    const [employeeName, setEmployeeName] = useState('');
    const [recommended, setRecommended] = React.useState('');

    const [options, setOptions] = useState({
        status: { choices: [] },
        reason_for_recomendation: { choices: [] },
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
        getOptions();
    }, [])

    const getProfile = useCallback(() => {
        if (user) {
            projectService
                .getProfileDetails(user)
                .then((response) => setProfileDetail(response))
                .catch((err) => console.error(err));
        }
    }, [user]);

    let userRole = profileDetail.role;

    useEffect(() => {
        getProfile();
    }, [getProfile]);

    let dt = employeeDetails.filter((value) => value.employee_id === visible);


    const patchConfirm = (id) => {

        const data = {
            // employee_grade: employeeName,
            reason_for_recomendation: recommended,
        }
        projectService.patchConfirm(id, data)
            .then((res) => {

                toast.showSuccess("Approved Successfull");
            })
            .catch((err) => console.log(err))
    }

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
                                    <TableCell align="center" sx={{ fontWeight: 600, fontSize: "15px", }}>Approve/Rejected By</TableCell>
                                    <TableCell align="center" sx={{ fontWeight: 600, fontSize: "15px", }}>Actions</TableCell>
                                    {userRole === "CEO" || userRole === "HR Admin" || userRole === "Admin" ?
                                        <TableCell align="center" sx={{ fontWeight: 600, fontSize: "15px", }}>View</TableCell> : ''}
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
                                                <TableCell align="center">{details.level_3_approved_by}</TableCell>
                                                <TableCell align="center">{details.status === 'PENDING' ? <><Button
                                                    onClick={() => patchLeaveManagerApprove(details.id)}
                                                    variant="contained"
                                                    color="success"
                                                    size="small"
                                                >
                                                    Confirm
                                                </Button>
                                                    <Button sx={{ position: 'relative', left: "10px" }}
                                                        onClick={() => patchLeaveManagerNotconfirm(details.id)}
                                                        variant="contained"
                                                        color="error"
                                                        size="small"
                                                    >
                                                        NOt Confirm
                                                    </Button></> : ''}

                                                    {details.status === 'CONFIRMED' && <Chip
                                                        label="CONFIRMED "
                                                        variant="outlined"
                                                        sx={{ border: "1px solid green", color: "green" }}
                                                    />} {details.status === 'NOT_CONFIRMED' && <Chip
                                                        label="NOT CONFIRMED "
                                                        variant="outlined"
                                                        sx={{ border: "1px solid red", color: "red" }}
                                                    />}</TableCell>
                                                {userRole === "CEO" || userRole === "HR Admin" || userRole === "Admin" ?
                                                    <TableCell align="center"><Button variant='contained' onClick={() => window.open(details.confirmation_letter)}>Confirmation Letter</Button>
                                                        <Button sx={{ mt: 1 }} variant='contained' onClick={() => window.open(details.confirmation_report)}>Confirmation Report</Button></TableCell> : ''}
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
                <div >
                    <hr />
                    <Grid sx={{ mt: 2 }}
                        container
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
                                        sx={{ border: "2px solid black", fontSize: '20px', width: '300px', backgroundColor: "#57C4BE" }}
                                    /></Grid>
                                <Paper elevation={2} sx={{ width: '350px', mt: 3, padding: 1 }}>
                                    <Grid sx={{ mt: 2 }}
                                        container
                                        direction="column"
                                        justifyContent="center"
                                        alignItems="center"
                                    >
                                        <TextField sx={{ mt: 1 }} value={data.employee_name_user} label='Employee Name'>{data.employee_name_user}</TextField>
                                        <TextField sx={{ mt: 1, }} value={data.doj} label='DOJ'>{data.doj}</TextField>
                                        <TextField sx={{ mt: 1, }} value={data.employee_grade}  label="Employee Grade">{data.employee_grade}</TextField>
                                        <TextField sx={{ mt: 1 }} value={data.period_on_probation} label='Period on Probation'>{data.period_on_probation}</TextField>
                                        <TextField sx={{ mt: 1 }} value={data.confirmation_due_date} label="Confirmation Due date">{data.confirmation_due_date}</TextField>
                                        <TextField sx={{ mt: 1 }} value={data.location} label='Location'>{data.location}</TextField>
                                        <TextField sx={{ mt: 1 }} value={data.adherence_to_office_hour} label='Adherence to office hour'>{data.adherence_to_office_hour}</TextField>
                                        <TextField sx={{ mt: 1 }} value={data.overall_health} label='Overall Health'>{data.overall_health}</TextField>
                                    </Grid></Paper>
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
                                                    <TableCell align="center" >{table.kra_employee_name.people_management_2}</TableCell>
                                                </TableRow>
                                            </TableBody>
                                        </Table>
                                    </TableContainer>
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
                                                {/* <TextField label="Recommended For" multiline style={{ width: 220 }} value={data1.reason_for_recomendation}>{data1.reason_for_recomendation}</TextField> */}

                                                <FormControl sx={{ width: "260px", mt: 1 }}>
                                                    {/* <InputLabel>Recommended For</InputLabel> */}
                                                    <label style={{position:'relative',top:'13px',fontSize:'13px'}}>Recommended For</label>
                                                    <NativeSelect
                                                        defaultValue={data1.reason_for_recomendation}
                                                        // label="Recommended For"
                                                        sx={{ width: "260px" }}
                                                        value={recommended}
                                                        onChange={(e) => setRecommended(e.target.value)}

                                                    >
                                                        {options.reason_for_recomendation.choices.map((name) => (
                                                            <option key={name.value} value={name.value}> {name.display_name}</option>
                                                        ))}

                                                    </NativeSelect>
                                                </FormControl>
                                            </Grid>

                                            <Grid sx={{ mt: 3 }}>
                                                <TextField label="Reason for Recommendation" multiline style={{ width: 260 }} value={data1.recomended_for}>{data1.recomended_for}</TextField>
                                            </Grid></Grid>
                                        <Grid sx={{ mt: 2 }}
                                            container
                                            direction="row"
                                            justifyContent="center"
                                            alignItems="center"
                                        >
                                            <Button variant='contained' onClick={() => patchConfirm(data1.id)}>save</Button></Grid>
                                    </Paper>
                                </>
                            )
                        })} </Grid></>}

        </>
    )

}
const mapStateToProps = (state) => {
    return {
        user: state.user,
    };
};
export default connect(mapStateToProps)(EmployeeConfirmationDetails);

// export default EmployeeConfirmationDetails;