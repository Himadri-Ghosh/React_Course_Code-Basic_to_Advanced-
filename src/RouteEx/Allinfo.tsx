
import React from "react";
import { useLocation } from "react-router-dom";
import type { User } from "./Menu";

const Allinfo = () =>{

  const loc=useLocation();
  const {lists} = loc.state;

  return (
    <>
        <ol>
          {
            lists.map((v:any,i:number)=>{
              return <li key={i}>Name : {v.nm} Age : {v.ag} Location : {v.loc}</li>
            })
          }
        </ol>
    </>
  )
}

export default Allinfo;