import React,{useState,useEffect} from "react";

export default function FetchgetEx1(){
  const [items,setItems]=useState<any[]>([]);

  useEffect(()=>{
    setTimeout(() => {
      fetch("https://jsonplaceholder.typicode.com/users")
      .then((res)=>{
        if(res.status>=400){
          throw new Error("Server responds with error!");
        }
        return res.json()
      })
      .then((data)=>{
        setItems(data);
      })
      .catch(
        (err)=>{console.log("Error : "+err)}
      )
    }, 5000);
  },[])

  return (
    <>
      <h3>Details : </h3>
      {
        items.map((val,index)=>{
          return(
            <ul>
              <li>{val.id}</li>
              <li>{val.email}</li>
            </ul>
          )
        })
      }
    </>
  )
}