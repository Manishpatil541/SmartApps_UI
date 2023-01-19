import { Button, TextareaAutosize } from '@mui/material';
import React, { useState } from 'react';

function Comment(props) {

    const[value,setValue]=useState()
    const[item,setItem]=useState([])
    const[visible,setVisible]=useState(false)
    const handle = ()=>{
        setItem([...item,value])
        setVisible(true)
    }
    return (
        <div>
            <TextareaAutosize value={value} onChange={(e)=>setValue(e.target.value)}/>
            <Button  variant="contained"onClick={handle}>add</Button>

           {visible&& item.map((d)=>{
            return <div>{d}</div>
           })}
        </div>
    );
}

export default Comment;
