import React,{useState,useRef} from "react";

export default function Fetchpost(){

  const[info,setInfo]=useState<{em:string,pwd:string}>({em:'',pwd:''});
  const ref1=useRef<HTMLHeadingElement>(null);

  const valchng = (e:React.ChangeEvent<HTMLInputElement>)=>{
    setInfo({...info,[e.target.name]:e.target.value});
  }

  const checklogin=()=>{
    fetch('https://dummyjson.com/user/login',{
      method:'POST',
      headers:{'Content-Type':'application/json'},
      mode:'cors',
      body:JSON.stringify({username:info.em,password:info.pwd})
    })
    .then(
      (res)=>{
        if(res.status>=400){
          throw new Error("Api call failed !");
        }
        return res.json();
      }
    )
    .then(
      (data)=>{
        console.log(data);
        ref1.current!.innerText="LOGIN Success";
      }
    )
    .catch(
      (err)=>{
        console.log(err);
        ref1.current!.innerText="LOGIN Failed";
      }
    )
  }

  return(
    <>
      <h3>Login Here : </h3>
      <br />
      Enter UserName : 
      <input type="text" name="em" onChange={valchng} />
      <br /><br />
      Enter Password : 
      <input type="password" name="pwd" onChange={valchng} />
      <br /><br />
      <button onClick={checklogin}>LOGIN</button>
      <br /><br />
      <h3 ref={ref1}></h3>
    </>
  )
}

    // username: emilys,
    // password: emilyspass,