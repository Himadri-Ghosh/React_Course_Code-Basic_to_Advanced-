import React,{useState} from "react";
import axios from "axios";

const Apiex1 = () =>{

  const[info, setInfo] = useState<any>(null);

  const chkapi = () =>{
    axios.get('https://jsonplaceholder.typicode.com/posts/1')
    .then(
      (res)=>{
        console.log(res.data);
        // console.log(res.data.body);
        // console.log(res.data.title);
        // console.log(res.data.id);
        // console.log(res.data.userId);
        
        setInfo(res.data);
        
      }
    ).catch(
      (err) =>{ console.log(err); }
    )
  }

  return(
    <>
      <h3>Api Testing Example</h3>
      <button onClick={chkapi}>CALLAPI</button>
      <br /><br />
      {
        info && <ul>
          <li>Id : {info.id}</li>
          <li>UserId : {info.userId}</li>
          <li>Title : {info.title}</li>
          <li>Body : {info.body}</li>
        </ul>
      }
    </>
  )
}

export  default Apiex1;