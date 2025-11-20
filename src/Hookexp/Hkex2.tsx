import React,{use,useState} from "react";

interface Test6{
  nm:string,
  em:string,
  age:number,
  skill:string[];
}

const Hkex2=()=>{
  const [info,setInfo]=useState<Test6>({nm:"raj",em:"raj123@gmail.com",age:22,skill:["java","c","php"]})

  return (
    <>
      <div className="container mt-3 bg-warning">
        <ul className="list-group w-50">
          <li className="bg-success text-dark">Name : {info.nm}</li>
          <li className="bg-success text-dark">Email : {info.em}</li>
          <li className="bg-success text-dark">Age : {info.age}</li>
          <li className="bg-success text-dark">Skill : {info.skill.join(",")}</li>
        </ul>
      </div>
    </>
  )
}

export default Hkex2;