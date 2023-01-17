import { Card, Paper } from '@mui/material';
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
                        {index % 2 !== 0 && <marquee direction="left"  >
                            <Paper sx={{ width: '450px', textAlign: '', backgroundColor: '#CCF4F2' }} elevation={4}>
                                <img src={avatar} width="100px" height="100px"/>
                                <b style={{ position: "relative", left: "20px" }}>Name:-{username}</b>
                                <b style={{ position: "relative", left: "40px" }}>Department:-{department}</b>
                                {/* <b style={{ position: "relative", left: "60px" }}>{work_zone}</b> */}
                            </Paper>
                        </marquee>}
                        {index % 2 == 0 && <marquee direction="right" >
                            <Paper sx={{ width: '450px', textAlign: '', backgroundColor: '#CCF4F2' }} elevation={4}>
                                <img src={avatar} width="100px" height="100px"/>
                                <b style={{ position: "relative", left: "20px" }}>Name:-{username}</b>
                                <b style={{ position: "relative", left: "40px" }}>Department:-{department}</b>
                                {/* <b style={{ position: "relative", left: "60px" }}>{work_zone}</b> */}
                            </Paper>
                        </marquee>}
                    </>

                )
            })}
        </div>
    )
}

export default Newjoinees