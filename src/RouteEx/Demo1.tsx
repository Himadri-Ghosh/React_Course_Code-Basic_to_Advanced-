import React,{useLayoutEffect,useEffect} from "react";

const Demo1 = () =>{

  useLayoutEffect(()=>{
    alert("Welcome to my component is loading......!");
  },[])

  useEffect(()=>{
    return(()=>{
      alert("Thank You Component is unloading now.....!");
    })
  },[])

  return(
    <>
      <h3>Welcome to my demo Component</h3>
    </>
  )
}

export default Demo1;