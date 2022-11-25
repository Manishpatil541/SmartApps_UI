import { Alert, TextField } from '@mui/material';
import moment from 'moment';
import React, { useEffect, useState } from 'react';
import Comment from './Comment';
import EmployeeSearchService from './EmployeeSearchService';
import { styled } from '@mui/material/styles';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import ButtonBase from '@mui/material/ButtonBase';


const service = new EmployeeSearchService()
function Birthday() {
    const [profile, setProfile] = useState([])
    useEffect(() => {
        service.
            getProfile()
            .then(res => setProfile(res))
            .catch(err => console.log(err))
    }, [])

    const today = new Date()
    const dateConvert = moment(today).format("MM-DD")
    const a = profile.map((data) => {
        return data.date_of_birth.substr(5, 8)
    })

    const name = profile.map((data) => {
        return data.username
    })
    const is = a.some((d) => d === dateConvert)

    return (
        <>

            <Paper
                sx={{
                    p: 2,
                    margin: 'auto',
                    maxWidth: 500,
                    flexGrow: 1,
                    backgroundColor: (theme) =>
                        theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
                }}
            >
                <Grid container spacing={2}>
                    <Grid item xs={12} sm container>
                        <Grid item xs container direction="column" spacing={2}>
                            <Grid item xs>
                                <Typography gutterBottom variant="subtitle1" component="div">
                                    {is && <Alert severity="success">{`today is ${name} ${dateConvert} birthday`}</Alert>}
                                </Typography>

                                <Grid item xs>
                                    <TextField placeholder='send msg' />
                                </Grid>

                            </Grid>
                        </Grid>
                    </Grid>
                </Grid>
            </Paper>
            {/* <Comment /> */}
        </>
    );
}

export default Birthday;