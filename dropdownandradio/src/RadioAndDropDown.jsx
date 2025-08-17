import { useState } from "react";

function RadioAndDropDown(){
  const[gender,setgender]=useState("male");
  const[city,setCity]=useState("Kamareddy");
    return(
        <>
        <h1>Handle Radio and Drop Down</h1>
     <h4>Select  Gender :</h4>
     <input type="radio" onChange={(event)=>setgender(event.target.value)} name="gender" checked={gender=="male"} id="male" value={"male"}/>
     <label htmlFor="male">Male</label>
     <input type="radio" onChange={(event)=>setgender(event.target.value)} name="gender" checked={gender=="female"} id="female" value={"female"}/>
     <label htmlFor="female">Female</label>
     <h2>Selected Gender : {gender}</h2>
     <br /><br />
     <h4>Select City :</h4>
     <select onChange={(event)=>setCity(event.target.value)} defaultValue={"Kamareddy"}>
      <option value="Hyderabad" >Hyderabad</option>
      <option value="Vizag">Vizag</option>
      <option value="Mumbai">Mumbai</option>
      <option value="Kamareddy">Kamareddy</option>
      <option value="Chennai">Chennai</option>
     </select>
    <h2>Selected City : {city}</h2>
    <br />
    <hr />
    </>
    )
}
export default RadioAndDropDown;