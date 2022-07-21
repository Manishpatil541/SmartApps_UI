import React from 'react'
import '../data/nav.css'
 
import Sidebar from '../Components/Sidebar'

function Nav() {

    
    return (
        <div className="main">
        <Sidebar />
        <div className="container">
          <h1 className="title">Smart enovations</h1>
          {/* <p className="info">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p> */}
          {/* <button className="btn">Explore now</button> */}
        </div>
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