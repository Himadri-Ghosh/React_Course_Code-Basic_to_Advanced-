import React,{useState, useRef} from "react";
import axios from "axios";

const Apiex5 = () =>{

  const[info, setInfo] = useState<any>(null);
  const [load,setLoad] = useState<boolean>(false);
  const ref1 = useRef<HTMLInputElement>(null);
  const [error,setError] = useState<string>('');

  const chkApi = () =>{
    setError('');
    let v = ref1.current!.value;
    axios.get(`https://dummyjson.com/users/${v}`)
    .then(
      (res)=>{
        console.log(res.data);
      
        setInfo(res.data);
        setLoad(true);
        console.log(v);
        
      }
    ).catch((err) => {
        setInfo(null);
        setError('Invalid UserId');
        setLoad(false);
      })
  }
  

  return(
    <>
        Enter UserId : 
        <input type="number" name="uid" ref={ref1} />
        <br /><br />
        <button onClick={chkApi}>SEARCH</button>
        <br /><br />
        {
          load  && <ul>
            <li>Id : {info.id}</li>
            <li>Firstname : {info.firstName}</li>
            <li>LastName : {info.lastName}</li>
            <li>Email : {info.email}</li>
            <li>Comapany City : {info.address.city}</li>
            <li>Company State : {info.address.state}</li>
          </ul>
        }
        {error && <p style={{ fontSize:'40px'}}>{error}</p>}
    </>
  )
}

export  default Apiex5;