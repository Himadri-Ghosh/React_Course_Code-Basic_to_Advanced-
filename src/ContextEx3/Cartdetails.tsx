import {useContext} from "react";
import context1 from "./Create";

const Cartdetails=()=>{

  const {cart}=useContext(context1);
  

  return(
    <>
      <ol>
          {
            cart.map((v,i)=>{
              return <li>Name : {v.nm} ; Total Price : {v.total}</li>
            })
          }
      </ol>
    </>
  )

}

export default Cartdetails;