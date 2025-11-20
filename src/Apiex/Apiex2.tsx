import React,{useState} from "react";
import axios from "axios";

const Apiex2 = () =>{

  const[info, setInfo] = useState<any>(null);

  const chkapi = () =>{
    axios.get('https://jsonplaceholder.typicode.com/users/1')
    .then(
      (res)=>{
        console.log(res.data);
        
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
          <li>Name : {info.name}</li>
          <li>Email : {info.email}</li>
          <li>City : {info.address.city}</li>
          <li>Street : {info.address.street}</li>
          <li>Lat : {info.address.geo.lat}</li>
          <li>Lng : {info.address.geo.lng}</li>
          <li>Company Name : {info.company.name}</li>
        </ul>
      }
    </>
  )
}

export  default Apiex2;