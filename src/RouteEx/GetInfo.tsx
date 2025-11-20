import React from "react";
import { useParams } from "react-router-dom";

const GetInfo = () =>{

  const {unm, uloc} = useParams();

  return (
    <>
        <h3>Welcome to GetInfo</h3>
        <ul>
          <li>Name : {unm}</li>
          <li>Location : {uloc}</li>
        </ul>
    </>
  )

}

export default GetInfo;