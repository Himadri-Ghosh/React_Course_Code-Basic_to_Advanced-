import React from "react";
import { useParams} from "react-router-dom";

const GetId = () =>{

  const {userid} = useParams();

  return (
    <>
        <h3>Welcome to GetId Component</h3>
        <h3>UserId Received : {userid}</h3>
    </>
  )
}

export default GetId;