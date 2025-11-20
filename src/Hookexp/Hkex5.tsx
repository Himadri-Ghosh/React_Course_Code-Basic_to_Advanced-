import React,{useState,useEffect,useLayoutEffect} from "react";

interface Test6{
  nm:string,
  em:string,
  dp:string,
  msg:React.ReactNode
}

const Hkex5=()=>{
  const [info,setInfo]=useState<Test6>({nm:'Himadri',em:'him12@gmail.com',dp:'computer',msg:'plz wait for 5 sec'});

  useLayoutEffect(()=>{
    alert('Welcome my Component is loading now.');
  },[])

  useEffect(()=>{
    setTimeout(() => {
      let r= <ul>
                <li>Name : {info.nm}</li>
                <li>Email : {info.em}</li>
                <li>Dept : {info.dp}</li>
            </ul>;
            setInfo({...info,msg:r});
    },5000);
  },[])  

  return(
    <>
      <h3>{info.msg}</h3>
    </>
  )
}

export default Hkex5;