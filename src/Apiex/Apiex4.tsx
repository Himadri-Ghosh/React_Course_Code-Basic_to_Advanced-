import React,{useState, useEffect} from "react";
import axios from "axios";

interface Test {
  st:string
}

const Apiex4 = () =>{

  const[info, setInfo] = useState<any[]>([]);
  const [load,setLoad] = useState<boolean>(false);
  const [state,setState] = useState<Test>({st:''})


    useEffect(()=>{
        setTimeout(() => {
          axios.get('https://dummyjson.com/users')
    .then(
      (res)=>{
          console.log(res.data.users);
          
        setInfo(res.data.users);
        
        setLoad(true);
      }
    ).catch(
      (err) =>{ console.log(err); }
    )
        }, 3000);
    }, [])
  
    const valupd = (e:React.ChangeEvent<HTMLSelectElement>) =>{
        const {name,value} = e.target;
        setState({...state,[name]:value});
    }

  return(
    <>
      Select State : 
      
      {
        load ? <select name="st" onChange={valupd}>
                  <option value="">Choose Any</option>
                  {
                    info.map((v)=>{
                      return <option value={v?.address?.stateCode}>{v?.address?.state}</option>
                    })
                  }
              </select> : <h3>Plz wait for 3 sec</h3>

      }
      <h3>State Code is : {state.st}</h3>
      
    </>
  )
}

export  default Apiex4;