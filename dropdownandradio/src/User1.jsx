function User1({props}){///using props (We can also use de-structuring)
    // console.log(props);
    return(
        <>
        {/* <h1>User Component</h1> */}
        <h4>Name :: {props.name}</h4>
        <h4>Age :: {props.age}</h4>
        <h4>Email :: {props.email}</h4>
        <br/>
        </>
    )
}
export default User1;