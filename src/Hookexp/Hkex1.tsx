import React,{useState} from "react";
import "./style2.css";

const Hkex1=()=>{
  const [nm,setNm]=useState<string>("Himadri");
  const [ag,setAg]=useState<number>(23);
  const [loc,setLoc]=useState<string>("Kolkata");

  const valupd=()=>{
    setNm("Rahul");
    setAg(30);
    setLoc("Howrah");
  }

  return(
    <>
    <h3 style={{color:"blue",backgroundColor:"yellow",fontStyle:"italic",fontFamily:"cursive",textAlign:"center"}}>Welcome to my functional component</h3>
    <div id="d1">
      <ul>
        <li>Name : {nm}</li>
        <li>Age : {ag}</li>
        <li>Location : {loc}</li>
      </ul>
      <p className="text">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Rem accusantium reprehenderit totam odio, tempora ad a provident impedit mollitia corporis.</p>
    </div>
      <br />
      <br />
      <button onClick={valupd}>UPDATE</button>
    </>
  )
}

export default Hkex1;