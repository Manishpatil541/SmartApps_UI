import { Alert } from '@mui/material';
import moment from 'moment';
import React, { useEffect, useState } from 'react';

import EmployeeSearchService from './EmployeeSearchService';
const service = new EmployeeSearchService()
function Yearcompleted(props) {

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
        return data.date_of_joining.substr(5, 8)
    })
    
    const name = profile.map((data) => {
        return data.username
    })
    const is = a.some((d) => d === dateConvert)
    return (
        <div>
            {is && <Alert>`${name} completed one Year Successfully`</Alert>}
        </div>
    );
}

export default Yearcompleted;