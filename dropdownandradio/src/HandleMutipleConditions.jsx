import { useState } from "react";

  function HandleMultipleConditions(){

      const [count,setCount]=useState(0);
      return (
          <>
    <h1>Handle Multi Conditions</h1>
    <div>
     count {count}
    </div>
    <button onClick={()=>setCount(count+1)}>Count</button>
     {
         count==0 ? <h1>Condition 0</h1>
         : count==1 ? <h1>Condition 1</h1>
         : count==2 ? <h1>Condition 2</h1>
         : count==3 ? <h1>Condition 3</h1>
         : count==4 ? <h1>Condition 4</h1>
         : count==5 ? <h1>Condition 5</h1>
        //  :null
        :<h1>Other Condition</h1>
     }
     <hr />
    </>
  )
}
export default HandleMultipleConditions;