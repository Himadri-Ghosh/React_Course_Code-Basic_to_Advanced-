import React,{useState} from "react";
interface Info{
  nm:string,
  dept:string,
  gen:string
}

const Hkex3=()=>{
  const[data,setData]=useState<Info>({nm:'',dept:'',gen:''});

  const valupd=(e:React.ChangeEvent<HTMLInputElement|HTMLSelectElement>)=>{
    const{name,value}=e.target;
    setData({...data,[name]:value});
  }

  return (
    <>
      Enter Name :
      <input type="text" name="nm" onChange={valupd} />
      <br /><br />
      Enter Dept :
      <select name="dept" onChange={valupd}>
        <option value="">Select Dept</option>
        <option value="HR">HR</option>
        <option value="IT">IT</option>
        <option value="Finance">Finance</option>
      </select>
      <br /><br />
      Select Gender :
      <input type="radio" name="gen" value="male" onChange={valupd}/>M
      <input type="radio" name="gen" value="female" onChange={valupd}/>F
      <br /><br />
      <ul>
        <li>Name : {data.nm}</li>
        <li>Dept : {data.dept}</li>
        <li>Gender : {data.gen}</li>
      </ul>
    </>
  )
}

export default Hkex3