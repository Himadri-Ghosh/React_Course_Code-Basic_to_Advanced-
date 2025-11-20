import React,{useState, useEffect} from "react";
import axios from "axios";



const Work2 = () =>{

  const[info, setInfo] = useState<any[]>([]);
  const [load,setLoad] = useState<boolean>(false);


    useEffect(()=>{
        setTimeout(() => {
          axios.get('https://jsonplaceholder.typicode.com/users')
    .then(
      (res)=>{
        console.log(res.data);
        
        setInfo(res.data);
        setLoad(true);
        console.log(info);
      }
    ).catch(
      (err) =>{ console.log(err); }
    )
        }, 4000);
    }, [])
  

  return(
    <>
      <h3>User Details : </h3>
      
      <br />
      {
        load ? <ol>
          {
            info.map((v)=>{
              return <li>Name : {v.name}; Email : {v.email}; City : {v.address.city}; Company Name : {v.company.name} </li>
            })
          }
            
        </ol> : <h3>Plz wait for 4 sec</h3>
      }
      
    </>
  )
}

export  default Work2;