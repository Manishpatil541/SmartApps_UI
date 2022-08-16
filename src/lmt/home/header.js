
import React from "react";
import { useNavigate } from "react-router-dom";
import { Menubar } from "primereact/menubar";
import { InputText } from "primereact/inputtext";
import { Link } from "react-router-dom";
import "./header.css"
import logo from "../../../src/assets/smartenovations.png"; 
  
// import VerticalTabs from '../Components/vertical'
// import MiniDrawer from '../Components/sidebar'
 
import ButtonAppBar from "../Components/Appbar";
const Header = () => {
  // const navigate = useNavigate();
  // const items = [

  //   {
  //     label: "Home",
  //     command: () => navigate("/"),
  //   },
  //   // {
  //   //   label: "Create Project",
  //   //   command: () => navigate("/pmt/createproject"),
  //   // },
   
  //   {
  //     label: " Leaves",
  //     command: () => navigate("/lmt/CreateLeaves"),
  //   },
  //   {
  //     label: "Comp-Off",
  //     command: () => navigate("/lmt/Applycompoff"),
  //   },
  //   {
  //     label: "Forgot-Swipe",
  //     command: () => navigate("/lmt/Swipe"),
  //   },
  //   {
  //     label: "Timesheet",
  //     command: () => navigate("/lmt/Timesheet"),
  //   },
  //   {
  //     label: "Holidays",
  //     command: () => navigate("/lmt/India")
  //   },
  //   {
  //     label: "Employee-Search",
  //     command: () => navigate("/lmt/EmpolyeeSearch")
  //   },
  //   {
  //     label: "Manager",
   
  //     items: [
  //       {
  //         label: "M_Employee Leaves",
           
  //         command: () => navigate("/lmt/Leaveapproval"),
  //       },
  //       {
  //         label: "M_ForgotSwipe",
           
  //         command: () => navigate("/lmt/MForgotSwipe"),
  //       },
  //       {
  //         label: "M_Employee CompOff",
         
  //         command: () => navigate("/lmt/Mcompoff"),
  //       },
  //     ],
  //   },
  // ];

  // const start = (
  //   <>
  //     <img
  //       alt="logo"
  //       src={logo}
  //       height="40"
  //       id="header-logo"s
  //       className="mr-2"
  //     ></img>
  //     <Link className="nav-bar-link" to="/">
  //       SMART LMT
  //     </Link>
  //   </>
  // );

  // const end = <InputText placeholder="Search" type="text" />;

  return (
    <div  >
       
        {/* <Menubar model={items} start={start}  /> */}
 
 <ButtonAppBar/>
 {/* <PersistentDrawerLeft/> */}
   {/* <Sidebar/> */}
   {/* <VerticalTabs/> */}
   {/* <MiniDrawer/> */}
    </div>
  );
};

export default Header;