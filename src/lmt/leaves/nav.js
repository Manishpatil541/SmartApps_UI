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
