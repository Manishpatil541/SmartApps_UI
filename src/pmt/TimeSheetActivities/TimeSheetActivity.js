import * as React from 'react';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import TextField from '@mui/material/TextField';
import { FormControl, TableBody, TableCell, TableHead, TableRow, Typography } from '@mui/material';
import { Table } from 'react-bootstrap';
import { TableContainer } from "@mui/material";
import "./TimeSheet.css"
import Button from '@mui/material/Button';

export default function TimeSheetActivity() {

    const [activity, setActivity] = React.useState("")
    const [user, setUser] = React.useState("")


    const onSubmitHandle = () => {
        const data = {
            activity: activity,
            user: user
        }
    }


    const ITEM_HEIGHT = 48;
    const ITEM_PADDING_TOP = 8;
    const MenuProps = {
        PaperProps: {
            style: {
                maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
                width: 80,
            },
        },
    };
    return (
        <div>
            <Box sx={{ padding: "20px", backgroundColor: "#f5f5f5", marginTop: "20px" }}>
                <Grid container spacing={2} sx={{ padding: "15px" }}  >
                    <Grid item xs={2}>
                        <FormControl fullWidth size="small">
                            <InputLabel sx={{ textAlign: "center", alignContent: "center" }}
                                id="demo-simple-select-label"> User</InputLabel>
                            <Select
                                labelId="demo-simple-select-label"
                                sx={{ width: "200px" }}
                                size='small'
                                id="demo-simple-select"
                                value={user}
                                label="Employee"
                            // onChange={handleChange}
                            >
                                <MenuItem value={10}>HR</MenuItem>
                                <MenuItem value={20}>User</MenuItem>
                                <MenuItem value={30}>Delivery Head</MenuItem>
                                <MenuItem value={30}>Admin HR</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>
                    <Grid item xs={2}>
                        {/* <InputLabel sx={{ color: "#000000" }}
                            id="demo-simple-select-label"> Activity</InputLabel> */}
                        <TextField
                            size="small"
                            sx={{ width: "200px" }}
                            value={activity}
                            onChange={(e) => setActivity(e.target.value)}
                            id="outlined-basic"
                            label="Activity"
                            variant="outlined" />
                    </Grid>
                    <Grid item xs={2}>
                        <Button sx={{ marginTop: "5px" }}
                            onClick={onSubmitHandle} variant="contained"
                            color="primary" size="small">ADD</Button>
                    </Grid>

                </Grid>

            </Box>
            <div className="float" style={{ display: "flex", height: "fitContent" }}>
                <Typography
                    variant="h5"
                    // marginLeft="100px"
                    id="tableTitle"
                    padding="1px"
                    marginLeft="40%"
                    color="black"
                >
                    TimeSheet Activity
                </Typography>
            </div>

            <TableContainer sx={{ padding: "50px" }} component={Paper}>
                <Table  >
                    <TableHead>
                        <TableRow sx={{
                            "& .MuiTableCell-root": {
                                fontWeight: 600
                            }
                        }} style={{ backgroundColor: "#57C4BE" }}>
                            <TableCell sx={{ fontSize: "14px" }}> Sl.no</TableCell>
                            <TableCell sx={{ fontSize: "14px" }}>TimeSheet Activity</TableCell>
                            <TableCell sx={{ fontSize: "14px" }}>User </TableCell>
                            <TableCell sx={{ fontSize: "14px" }}>Created By</TableCell>
                            <TableCell sx={{ fontSize: "14px" }}>Action</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {/* {projectDetails.map((projectDetail) => ( */}
                        <TableRow>
                            <TableCell sx={{ fontSize: "16px" }}>1</TableCell>
                            <TableCell sx={{ fontSize: "16px" }} >Modelling</TableCell>
                            <TableCell sx={{ fontSize: "16px" }}  >User</TableCell>
                            <TableCell sx={{ fontSize: "16px" }}>Yogesh D V</TableCell>
                            <TableCell sx={{ fontSize: "16px" }}>
                                <Button variant="outlined" color="error" size="small">Delete</Button>
                            </TableCell>
                        </TableRow>

                        {/* } */}
                    </TableBody>
                </Table>

            </TableContainer>
        </div>

    );
}
