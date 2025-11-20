import React,{useState} from "react";
import { useNavigate } from "react-router-dom";

const Login = () =>{
  const[info,setInfo] = useState<{em:string,pwd:string}>({em:'',pwd:''})

  const nav = useNavigate();

  const valupd = (e:React.ChangeEvent<HTMLInputElement>) =>{
      setInfo({...info,[e.target.name]:e.target.value});
  }

  const logchk = () =>{
    if(info.em=="sk123@gmail.com" && info.pwd =="sk123"){
      nav("/dashboard");
    }
    else{
      alert("Invalid Credential");
    }
  }

  return(
    <>
      <h3>Login Here :</h3>
      Enter Email : 
      <input type="email" name="em" onChange={valupd} />
      <br /><br />
      Enter Password : 
      <input type="password" name="pwd" onChange={valupd} />
      <br /><br />
      <button onClick={logchk}>LOGIN</button> 
    </>
  )
}

export default Login;