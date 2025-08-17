import { useState } from "react";
import User from "./User";
function ToggleAndShow(){
    const [display,setDisplay]=useState(true);
    return (
    <>
     <h1>Toggle in React JS</h1>
     <button onClick={()=>setDisplay(!display)}>Toggle</button>

     {
     display?<User/>:null //this condition will only works inside the jsx curly braces
     }
      <hr />
    </>
    )
}
export  default ToggleAndShow;