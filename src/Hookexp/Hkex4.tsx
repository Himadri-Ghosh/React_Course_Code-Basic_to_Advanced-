import React,{useRef,useLayoutEffect} from "react";

const Hkex4=()=>{
  const ref1=useRef<HTMLInputElement>(null);
  const ref2=useRef<HTMLHeadingElement>(null);
  const ref3=useRef<HTMLParagraphElement>(null);

  const chkval=()=>{
    let v=ref1.current!.value;
    alert(v);
    ref2.current!.innerText='Thank You';
    ref3.current!.innerText='Good Bye';
  }

  useLayoutEffect(()=>{
    alert("Welcome my component is loading now");
  },[])

  return(
    <>
      <input type="text" ref={ref1} />
      <br /><br />
      <h3 ref={ref2}>Welcome to my Ref example</h3>
      <br /><br />
      <p ref={ref3}>This is a testing paragraph</p>
      <br /><br />
      <button onClick={chkval}>CHECK</button>
    </>
  )
}

export default Hkex4;