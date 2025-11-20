import {useContext} from "react";
import context from "./Create";

const Details=()=>{

  const {nm,dp,loc}=useContext(context);

  return(
    <>
      <ul>
        <li>Name : {nm}</li>
        <li>Dept : {dp}</li>
        <li>Location : {loc}</li>
      </ul>
    </>
  )

}

export default Details;