import React,{useState,useEffect,useRef, useLayoutEffect} from "react";

const Hkex6 = ()=>{
  const [count,setCount]=useState<number>(0);
  const ref1=useRef<HTMLHeadingElement>(null);

  useEffect(()=>{
    setTimeout(() => {
      ref1.current!.innerText=`Count Value : ${count}`;
    }, 5000);
  },[count])

  useEffect(()=>{
    return (
      ()=>{
        alert("Good Bye my component is unloading now....!");
      }
    )
  },[])

  useLayoutEffect(()=>{
    alert("Welcome my component is loading now.....!");
  },[])

  return(
    <>
      Count : {count}
      <br /><br />
      <button onClick={()=>{setCount(count+1)}}>+</button>
      <button onClick={()=>{setCount(count-1)}}>-</button>
      <br /><br />
      <h3 ref={ref1}>Plz wait for sometime.....!</h3>
    </>
  )
}

export default Hkex6;