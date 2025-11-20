import React,{useState} from "react";


interface Test{
  nm:string,
  qty:number,
  desc:string,
  pr:number,
  list:{nm:string,desc:string,total:number}[]
}

const Itemlist=()=>{

  const [data,setData]=useState<Test>({nm:'',qty:0,desc:'',pr:0,list:[]});

  const valupd=(e:React.ChangeEvent<HTMLInputElement|HTMLSelectElement>)=>{
      const{name,value}=e.target;
      setData({...data,[name]:value});
    }

  const bill=()=>{
    let t=data.pr*data.qty;
    let l={nm:data.nm,desc:data.desc,total:t};
    setData({...data,list:[...data.list,l],nm:'',desc:'',pr:0,qty:0});
  }

  return(
    <>
      Item Name :
      <input type="text" name="nm" onChange={valupd} />
      <br /><br />
      Select Quantity :
      <select name="qty" onChange={valupd}>
        <option value="">select any</option>
        <option value="1">1</option>
        <option value="2">2</option>
        <option value="3">3</option>
        <option value="4">4</option>
        <option value="5">5</option>
      </select>
      <br /><br />
      Description :
      <input type="textarea" name="desc" onChange={valupd} />
      <br /><br />
      Price : 
      <input type="number" name="pr" onChange={valupd} />
      <br /><br />
      <button onClick={bill}>BILL</button>
      <br />
      {
        (data.list.length>0)? <ol>
          {
            data.list.map((v,i)=>{
              return <li>Item : {v.nm} ; Desc : {v.desc} ; Total : {v.total}</li>
            })
          }
        </ol>: <h3>Nothing is added....!</h3>
      }
    </>
  )
}

export default Itemlist;