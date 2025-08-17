import { useState } from "react";

function Skills(){
    const [skills,setSkills]=useState([]);
    const handleSkills=(event)=>{
        console.log(event.target.value,event.target.checked);

        if(event.target.checked){
                // spread operator
        setSkills([...skills,event.target.value]);
       }else{
        setSkills([...skills.filter((item)=>item!=event.target.value)]);
       }
    }
    return(
        <>
        <h3>Select Your Skills :</h3>
        <input  onChange={handleSkills} type="checkbox" id="php" value="PHP"/> 
        {/*the value will be go inside handleSkills, onChange={handleSkills} */}
        <label htmlFor="php">PHP</label><br /> <br />
        
        <input onChange={handleSkills} type="checkbox" id="css" value="CSS"/>
        <label htmlFor="css">CSS</label><br /><br />

        <input onChange={handleSkills} type="checkbox" id="java" value="JAVA"/>
        <label htmlFor="java">JAVA</label><br /><br />

        <input onChange={handleSkills} type="checkbox" id="js" value="JS"/>
        <label htmlFor="js">JS</label><br /><br />

        <h1>{skills}</h1>
        </>
    )
}
export default Skills;