import { Outlet } from "react-router-dom";

export default function Index() {

  return (
    <div style={{position:"relative",top:"100px"}}>

      <Outlet />
    </div>
  );
}
