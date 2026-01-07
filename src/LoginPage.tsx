import {  useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { Link } from "react-router-dom";
import './LoginPage.css'
import 'bootstrap/dist/css/bootstrap.min.css';

function LoginPage(){

const [usernamebox,setUserNamebox]=useState("");
const [passbox,setPassbox]=useState("");
const [error,setError]=useState("");    //error for empty fields
const [error1,setError1]=useState("");  // error1 for password mismatch 

const handlelogin = (e:React.FormEvent)=>{
  e.preventDefault();

setError("");
setError1("");

if(!usernamebox||!passbox){
  setError("All Fields are Required");
  return;
}

const SavedUserName = localStorage.getItem("SavedUserName");
const SavedPassword = localStorage.getItem("SavedPassword");

if(usernamebox==SavedUserName && passbox==SavedPassword){
  alert("Login Successful")
}
else{
  setError1("Incorrect Username or Password");
  setPassbox("");
}

};

  return(

    <div className="container-fluid" id="maindiv">
        <div className="container" id="containerdiv">
          <form onSubmit={handlelogin}>
          <div className="form" ><br></br><br></br>
                 <h1 style={{fontSize: "30px",fontFamily:"Gill Sans', 'Gill Sans MT', Calibri, 'Trebuchet MS', sans-serif"}}><b>LOGIN HERE</b></h1>
                 <input  type="text" placeholder={error&&!usernamebox?"This field is required":"User Name"} className= {error&&!usernamebox?"red_placeholder":""} value={usernamebox} id="name" onChange={(e)=>setUserNamebox(e.target.value)} ></input>
                  <input  type="password" placeholder={error&&!passbox?"This field is required": "Password"}  className= {error&&!passbox ? "red_placeholder":""}  value={passbox} id="pass" onChange={(e)=>setPassbox(e.target.value)}></input>
                   <p>I agree all statements in <a href="#">Terms of service</a></p>
                 <button className="btn"  id="login_btn">LOGIN HERE</button>
                  <p>Don't have an account?  <Link to="/">Create Account</Link></p>
                  {error1 && <p style={{ color: "red" }}><b>{error1}</b></p>}  
          </div> 
          </form>
            
        </div>
    </div>
     );
     
}
export default LoginPage;

