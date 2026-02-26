import { Navigate } from "react-router-dom";
const Login = ({onUpdateMessage}) =>{

    const handleClick = () => {
    // Call the parent's function with data from the child
    onUpdateMessage(true);

  };

    return(
        <>
           <h1>login page page</h1>
           <button onClick={handleClick} >Submit</button>
        {/* contain multiple components to create the dasboard UI */}
        </>
    )
}

export default Login;