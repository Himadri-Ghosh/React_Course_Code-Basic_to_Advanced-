import React,{useState, useEffect} from "react";
import axios from "axios";


const Apiex3 = () =>{

  const[info, setInfo] = useState<any[]>([]);
  const [load,setLoad] = useState<boolean>(false);


    useEffect(()=>{
        setTimeout(() => {
          axios.get('https://dummyjson.com/users')
    .then(
      (res)=>{

        setInfo(res.data.users);
        
        setLoad(true);
      }
    ).catch(
      (err) =>{ console.log(err); }
    )
        }, 3000);
    }, [])
  

  return(
    <>
      <h3>User Details : </h3>
      
      <br />
      {
        load ? <ul>
          {
            info.slice(-5).map((v)=>{
                return <li>Id : {v.id}; First Name : {v.firstName}; LastName : {v.lastName}; Image : <img src={v.image} alt="image" />;  City : {v.address.city}; State : {v.address.state}; Country : {v.address.country}</li>
            })
              
          }
          
            
        </ul> : <h3>Plz wait for 3 sec</h3>
      }
      
    </>
  )
}

export  default Apiex3;