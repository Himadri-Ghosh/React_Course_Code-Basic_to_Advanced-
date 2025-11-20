import { useState,useEffect } from "react";
import democontext from "./Create";
import Child from "./Child";

const Parent=()=>{
  const [msg,setMsg]=useState<string>("Hello from parent component");
  const[data,setData]=useState<{nm:string,loc:string}[]>([{nm:'raju',loc:'howrah'},
    {nm:'avi',loc:"kolkata"},
    {nm:'ayan',loc:'pune'}
  ]);

  useEffect(()=>{
    setTimeout(()=>{
      setMsg("Thank you for visiting my site");
      setData([...data,{nm:'avishek',loc:'howrah'}]);
    },6000);
  },[])

  return(
    <>
      <h3>Parent Component</h3>
      <democontext.Provider value={{info:msg,empinfo:data}}>
        <Child/>
      </democontext.Provider>
    </>
  )
}

export default Parent;