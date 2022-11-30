import { Alert, TextField, Button } from '@mui/material';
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

        <div style={{ backgroundColor: "blue" }}>
            {/* <div class="balloon"></div>
            <div class="balloon"></div>
            <div class="balloon"></div>
            <div class="balloon"></div>
            <div class="balloon"></div>
            <div class="balloon"></div>
            <div class="balloon"></div>
            <div class="balloon"></div>
            <div class="balloon"></div> */}


            {is && <Alert severity="success">{`today is ${name} ${dateConvert} birthday`}</Alert>}





            {/* <Comment /> */}
        </div>
    );
}

export default Birthday;