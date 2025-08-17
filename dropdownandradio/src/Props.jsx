import College from "./College"
import User1 from "./User1"
function Props(){
    // let name="v.shiva charan";

  // let name="V.Shiva Charan";
  // let age=22;
  // let email="shivacharanvadla92@gmail.com";

  let userObj1={
    name: "V.Shiva Charan",
    age: 22,
    email : "shivacharanvadla92@gmail.com"
  }

  let userObj2={
     name: "V.Ravinder",
     age: 53,
     email : "ravinder553@gmail.com"
  }

  let userObj3={
     name: "V.Krishnaveni",
     age: 43,
     email : "Veni827@gmail.com"
  }

  let college=["Kprit","ACE","Sreenidhi","VBIT","Malla Reddy"]
  
  return (
    <>
      <h1>Props in React Js</h1>
      {/* <User name="V.Shiva Charan" age={22} email="shivacharanvadla92@gmail.com"/> */}
      {/* <User name={name} age={age} email={email}/> */}
      <User1 props={userObj1}/>                {/* here we are passing data in the form of object. */}
      <User1 props={userObj2}/>
      <User1 props={userObj3}/>
      <College clg={college}/>
      <hr />
    </>
  )
}
export default Props;