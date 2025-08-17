import { useState } from "react";

function GetInputFieldValue(){
     const[val,setVal]=useState("V.Shiva Charan");
  return (
    <>
     <h1>Get Input Field Value :</h1>
     <input type="text" value={val} placeholder='Enter Somthing..' onChange={(event)=>setVal(event.target.value)}/>
     <h1>{val}</h1>
     <button onClick={()=>setVal("")}>Clear</button>
     {/* when we do change in the useState then it will re-render the component */}
     <hr />
    </> 
  )
}
export default GetInputFieldValue;