import {  useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { Link } from "react-router-dom";
import './RegistrationPage.css'
import 'bootstrap/dist/css/bootstrap.min.css';

function RegistrationPage(){

const [usernamebox,setusernamebox]=useState("");
const [mailbox,setMailbox]=useState("");
const [pass1box,setPass1box]=useState("");
const [pass2box,setPass2box]=useState("");
const [error,setError]=useState("");    //error for empty fields
const [error1,setError1]=useState("");  // error1 for password mismatch
const [error2,setError2]=useState("");  // error2 for inalid email formate

const handleRegister = (e:React.FormEvent)=>{
  e.preventDefault();

        let hasError = false;
        setError("");
        setError1("");
        setError2("");
      
      if(!usernamebox|| !mailbox || !pass1box || !pass2box)
        {
          
        setError("All fields are required");
         hasError = true;
        
      }
      const emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if(!emailPattern.test(mailbox)){
        setMailbox("");
        setError2("invalid email formate");
         hasError = true;
      }

      if(pass1box !==pass2box){
        setPass1box("");     
        setPass2box(""); 
        setError1("Password not matching");
         hasError = true;
      }

      if(hasError) return;

      localStorage.setItem("SavedUserName", usernamebox);
      localStorage.setItem("SavedPassword", pass1box);
      alert("Signup success");
};

      


  return(

    <div className="container-fluid" id="maindiv">
        <div className="container" id="containerdiv">
          <form onSubmit={handleRegister}>
          <div className="form" ><br></br><br></br>
                 <h1 style={{fontSize: "30px",fontFamily:"Gill Sans', 'Gill Sans MT', Calibri, 'Trebuchet MS', sans-serif"}}><b>CREATE ACCOUNT</b></h1>
                 <input  type="text" placeholder={error&&!usernamebox?"This field is required":"User Name"} className= {error&&!usernamebox?"red_placeholder":""} value={usernamebox} id="name" onChange={(e)=>setusernamebox(e.target.value)} ></input>
                 <input  type="email" placeholder={error&&!mailbox?"This field is required":error2=="invalid email formate"?" Entered invalid mailid":"Your Email"} className= {(error&&!mailbox)||error2=="invalid email formate"?"red_placeholder":""}  value={mailbox} id="mail" onChange={(e)=>setMailbox(e.target.value)}></input>
                 <input  type="password" placeholder={error&&!pass1box?"This field is required":error1 ==="Password not matching" ? "Password not matching" : "Password"}  className= {error&&!pass1box||error1 ==="Password not matching" ? "red_placeholder":""}  value={pass1box} id="pass1" onChange={(e)=>setPass1box(e.target.value)}></input>
                 <input  type="password" placeholder={error&&!pass2box?"This field is required":error1 ==="Password not matching" ? "Password not matching" : "Repeat Password"} className= {(error&&!pass2box)|| error1 ==="Password not matching"?"red_placeholder":""} value={pass2box} id="pass2" onChange={(e)=>setPass2box(e.target.value)}></input>
                 <p>I agree all statements in <a href="#">Terms of service</a></p>
                 <button className="btn"  id="signup_btn">SIGN UP</button>
                  <p>Have already an account? <Link to="/login">Login here</Link></p>
          </div>    
          </form> 
        </div>
    </div>
     );
     
}
export default RegistrationPage;

