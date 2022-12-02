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
import styles from "./Employee.module.css"
import Yearcompleted from './anniversary';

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
            {is && <>
                <div className={styles.card}>
                    <div className={styles.back} ></div>
                    <div className={styles.front} >
                        <div className={styles.imgset} >
                            <img width="100%" src="https://1.bp.blogspot.com/-Mgj9-rbs65E/XfMoPSD5gtI/AAAAAAAAURk/NBokE2gSS2cTSJ2em5lZ5hJDuTtRN7UVwCLcBGAsYHQ/s1600/2713997.png"></img>
                        </div>
                    </div>
                    <div className={styles.textcontainer}>
                        <p className={styles.head}>Happy Birthday!</p>
                        <p style={{ color: "green" }}>{`Today is ${name} birthday`}</p>
                        <p>I hope your special day will bring you lots of happiness, love, and fun. You deserve them a lot. Enjoy!</p>
                        <p>Hope your day goes great!</p>
                    </div>
                </div></>}

                <Yearcompleted/>
        </>
    );
}

export default Birthday;