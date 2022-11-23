 import { add } from "date-fns";
import * as React from "react";

 function Dynamic()
 {
const [a,setA]=React.useState()
const [b,setB]=React.useState()
const [c,setC]=React.useState()
 
function add(a,b)
{
  console.log("running")
  return a+b;
}
  
 const r  = React.useMemo(()=>add(2,2),[])
 console.log(r)
  return (
     <>
     
     <input value={a} onChange={(e)=>setA(e.target.value)}/>
     <input value={b} onChange={(e)=>setB(e.target.value)}/>

     <input value={c} onChange={(e)=>setC(e.target.value)}/>
     </>
  )
}
export default Dynamic
