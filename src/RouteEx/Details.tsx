import React,{ useState} from "react";
import { Link } from "react-router-dom";

interface Info{
  nm:string,
  dp:string,
  list:{nm:string,dp:string}[];
}

const  Details = () =>{

  const [data,setData] = useState<Info>(()=>{
    const saveData = localStorage.getItem('userList');
    const saveList = saveData ? JSON.parse(saveData) : [];
    return {nm:'',dp:'',list:saveList}
  });


  const valupd =(e:React.ChangeEvent<HTMLInputElement>)=>{
      const {name,value} = e.target;
      setData({...data,[name]:value});
  }

  const addItm = () =>{
      let l = {nm:data.nm, dp:data.dp};
      const newList = [...data.list,l]
      setData({...data,list:newList,nm:'',dp:''});
      localStorage.setItem("userList", JSON.stringify(newList));
  }

  return(
    <>
      Enter Name : 
      <input type="text" name="nm" value={data.nm} onChange={valupd}/>
      <br /><br />
      Enter Dept : 
      <input type="text" name="dp" value={data.dp} onChange={valupd}/>
      <br /><br />
      <button onClick={addItm}>ADD</button>
      <br /><br />
      {
        (data.list.length>0) && <ol>
            {
              data.list.map((v,i)=>{
                  return <li className="nav-item">Name : {v.nm} Dept : {v.dp}  <Link to={`/profile/${i}`} className="nav-link">VIEW</Link></li>
              })
            }
        </ol> 
      }
    </>
  )
}

export default Details;


