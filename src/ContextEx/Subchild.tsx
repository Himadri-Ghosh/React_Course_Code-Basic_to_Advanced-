import {useContext} from "react";
import democontext from "./Create";

const Subchild=()=>{
  const {info}=useContext(democontext);

  return(
    <>
      <h3>Subchild Component</h3>
      <h3>Required Massege : {info}</h3>
      </>
  )
}

export default Subchild