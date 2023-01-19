import { Card, Grid, Paper } from '@mui/material';
import React, { useEffect } from 'react'
import { useState } from 'react'
import FrontpageService from './frontpageservice'

const frontpageservice = new FrontpageService();
function Newjoinees() {
    const [name, setName] = useState([])

    const getList = () => {
        frontpageservice
            .getNewEmployees(`/api/new_hires/`)
            .then((res) => setName(res))
            .catch((err) => console.log(err));
    }

    useEffect(() => {
        getList();
    }, [])

    console.log('name', name)
    return (

        <div>
            {name.map((person, index) => {
                const { avatar, department, work_zone, username, employee_id } = person;
                return (
                    <>
                        <Grid
                            container
                            direction="row"
                            justifyContent="center"
                            alignItems="center"
                        >
                            {index % 2 !== 0 && <marquee direction="left"  >
                                <Paper sx={{ width: '350px', textAlign: '', backgroundColor: '#CCF4F2' }} elevation={4}>
                                    <img src={avatar} width="100px" height="100px" />
                                    <b style={{ position: "relative", left: "20px", bottom: '25px' }}>Name :- {username}</b>
                                    <b style={{ position: "relative", right: '78px' }}>Department :- {department}</b>
                                    <b style={{ position: "relative", right: '280px', top: '25px' }}>Location :- {work_zone}</b>
                                </Paper>
                            </marquee>}
                        </Grid>
                        <Grid
                            container
                            direction="row"
                            justifyContent="center"
                            alignItems="center"
                        >
                        {index % 2 == 0 && <marquee direction="right" >
                            <Paper sx={{ width: '350px', textAlign: '', backgroundColor: '#CCF4F2' }} elevation={4}>
                                <img src={avatar} width="100px" height="100px"/>
                                <b style={{ position: "relative", left: "20px",bottom:'25px' }}>Name :- {username}</b>
                                <b style={{ position: "relative",right:'106px' }}>Department :- {department}</b>
                                <b style={{ position: "relative", right:'305px',top:'25px'  }}>Location :- {work_zone}</b>
                            </Paper>
                        </marquee>}
                        </Grid>
                    </>

                )
            })}
        </div>
    )
}

export default Newjoinees