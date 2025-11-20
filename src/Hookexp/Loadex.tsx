import React,{useState} from "react";
import Hkex6 from "./Hkex6";

const Loadex =()=>{
  const [load,setLoad]=useState<boolean>(false);


  return (
    <>
      <input type="button" value={(load)?'HIDE':'SHOW'} 
      onClick={()=>{setLoad(!load)}} />

      {
        load && <Hkex6/>
      }
    </>
  )
}

export default Loadex;
