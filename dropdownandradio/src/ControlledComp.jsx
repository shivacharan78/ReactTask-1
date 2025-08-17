import { useState } from "react";

function ControlledComp(){
     const [name,setName]=useState("");
  const[pass,setPass]=useState("");
  const[email,setEmail]=useState("");
  return (
    <>
      <h1>Controlled Component</h1>
      <form action="" method="get">
          <input type="text" value={name} placeholder='Enter User Name' onChange={(event)=>setName(event.target.value)}/> <br /><br />
          <input type="text" value={pass} placeholder='Enter Password' onChange={(event)=>setPass(event.target.value)}/> <br /> <br />
          <input type="text" value={email} placeholder='Enter Email' onChange={(event)=>setEmail(event.target.value)}/> <br /> <br />
          <button >Submit</button>
          <button onClick={()=>{setName("");setPass("");setEmail("")}}>Clear</button>
          <h1>{name}</h1>
          <h1>{pass}</h1>
          <h1>{email}</h1>
      </form>
      <hr />
    </>
  )
}
export default ControlledComp