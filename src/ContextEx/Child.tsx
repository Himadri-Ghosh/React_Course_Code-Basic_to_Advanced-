import {useContext} from "react";
import Subchild from "./Subchild";;
import democontext from "./Create";

const Child=()=>{
  const {empinfo}=useContext(democontext);

  return(
    <>
      <h3>Child Component</h3>
      <ol>
        {
          empinfo.map((v)=>{
            return <li>Name : {v.nm} Loc : {v.loc}</li>
          })
        }
      </ol>
      <Subchild/>
    </>
  )
}

export default Child;