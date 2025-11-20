import React,{useState, useEffect} from "react";
import axios from "axios";

const Work1 = () =>{

  const[info, setInfo] = useState<any>(null);
  const [load,setLoad] = useState<boolean>(false);


    useEffect(()=>{
        setTimeout(() => {
          axios.get('https://jsonplaceholder.typicode.com/users/1')
    .then(
      (res)=>{
        console.log(res.data);
        
        setInfo(res.data);
        setLoad(true);
        
      }
    ).catch(
      (err) =>{ console.log(err); }
    )
        }, 2000);
    }, [])
  

  return(
    <>
      <h3>Api Testing Example</h3>
      <br />
      {
        load ? <ul>
          <li>Name : {info.name}</li>
          <li>Email : {info.email}</li>
          <li>City : {info.address.city}</li>
          <li>Street : {info.address.street}</li>
          <li>Lat : {info.address.geo.lat}</li>
          <li>Lng : {info.address.geo.lng}</li>
          <li>Company Name : {info.company.name}</li>
        </ul> : <h3>Plz wait for 3 sec</h3>
      }
      
    </>
  )
}

export  default Work1;