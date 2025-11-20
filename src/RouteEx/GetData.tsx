import React from "react";
import { useLocation } from "react-router-dom";

const GetData = () =>{

  const loc = useLocation();
  const {info} = loc.state;

  return (
    <>
        <ul>
          <li>Id : {info.id}</li>
          <li>Name : {info.nm}</li>
          <li>Location : {info.loc}</li>
          <li>Skills : {info.skill.join(",")}</li>
          <li>Dept : {info.dp}</li>
        </ul>
    </>
  )
}

export default GetData;