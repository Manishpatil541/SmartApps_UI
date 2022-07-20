import React from 'react'
import { useNavigate } from "react-router-dom";
import Sidebar from '../Components/Sidebar';

function Nav() {

    const navigate = useNavigate();
    const items = [

         
       
        {
          label: " Leavessssss",
          command: () => navigate("/lmt/createLeaves"),
        },
         
        
        
      ];
    return (
        <div>
             <Sidebar/>

        </div>
    )
}

export default Nav



{/* <div className="aside">
<h1>LMT</h1> 
<div> 
 <h1>+Employee</h1>
 <p>Leaves</p>
 </div> 
</div> */}