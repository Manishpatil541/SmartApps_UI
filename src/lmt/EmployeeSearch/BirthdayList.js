import React, { useEffect, useState } from 'react';
import EmployeeSearchService from './EmployeeSearchService';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { TextField } from '@mui/material';

const EmployeeSearchServices = new EmployeeSearchService()
function BirthdayList(props) {
    const [date, setDate] = useState([])
    const [search, setSerach] = useState([])
    useEffect(() => {
        EmployeeSearchServices.getProfile()
            .then((res) => setDate(res))
            .catch((err) => console.log(err))
    }, [])

 

    let result = date.filter((d) => d.username == search)
    console.log(result.length,'d')
   
    if(result.length===0)
    {
         result = date.map((d)=>{
            return {username:d.username,date_of_birth:d.date_of_birth};
        })
        console.log(result,'d')
    }
    return (
        <div  >
            <TextField value={search} onChange={e => setSerach(e.target.value)} />
            <TableContainer component={Paper} sx={{ overflowY: "scroll" }}>
                <Table sx={{ maxWidth: 400, overflowY: "scroll", height: 200 }} aria-label="simple table">
                    <TableHead>
                        <TableRow>
                            <TableCell>Name</TableCell>
                            <TableCell>DOB</TableCell>

                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {result.map((data) =>

                        (
                            <TableRow>
                                <TableCell>{data.username}</TableCell>
                                <TableCell>{data.date_of_birth}</TableCell>
                            </TableRow>
                        )
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
        </div>
    );
}

export default BirthdayList;