import React,{useState,useMemo} from "react";

const Memoex=()=>{
  const[count,setCount]=useState<number>(1);
  const[task,setTask]=useState<string[]>([]);

  const result = useMemo(()=>sqval(count),[count]);

  const taskAdd=()=>{
    console.log("taskadd method is called");
    setTask([...task, "new task added"]);
  }

  return(
    <>
      <h3>Count : {count}</h3>
      <button onClick={()=>{setCount(count+1)}}>+</button>
      <h3>Required Result : {result}</h3>
      <br /><br />
      <button onClick={taskAdd}>ADD TASK</button>
      <br /><br />
      {
        (task.length>0) && <ol>
          {
            task.map((v)=>{
              return <li>{v}</li>
            })
          }
        </ol>
      }
    </>
  )
}

const sqval=(n:number):number=>{
  console.log("sqval method is called");
  return n*n;
}

export default Memoex;