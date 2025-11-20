import React,{useState, useRef} from "react";
import axios from "axios";

interface User{
  unm:string,
  pwd:string
}

const Apipost=()=>{

  const [info,setInfo] = useState<User>({unm:'',pwd:''});
  const ref1 = useRef<HTMLHeadingElement>(null);

  const valupd=(e:React.ChangeEvent<HTMLInputElement>)=>{
      setInfo({...info,[e.target.name]:e.target.value});
  }

  const chkuser=()=>{
    if(info.unm=="" || info.unm==null || info.pwd=="" || info.pwd==null){
      alert("Provide username and password");
    }
    else{
      axios.post('https://dummyjson.com/user/login',{username:info.unm,password:info.pwd}).then(
        (res)=>{
          console.log(res.data);
          ref1.current!.innerHTML="<h3>Login Successfull</h3>"
        }
      ).catch(
        (err)=>{
          console.log(err);
          ref1.current!.innerHTML="<h3>Login Failed</h3>"
        }
      )
    }
  }

  return(
    <>
      <h3>Login Here : </h3>
      Username : 
      <input type="text" name="unm" onChange={valupd} />
      <br /><br />
      Password : 
      <input type="password" name="pwd" onChange={valupd} />
      <br /><br />
      <button onClick={chkuser}>LOGIN</button>   
      <br /><br />
      <h3 ref={ref1}></h3>   
    </>
  )
}

export default Apipost;


    // username: 'emilys',
    // password: 'emilyspass',