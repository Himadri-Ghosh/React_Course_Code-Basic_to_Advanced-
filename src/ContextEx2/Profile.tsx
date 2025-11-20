import React,{useState} from "react";
import context from "./Create";
import Details from "./Details";

interface Test{
  nm:string,
  dp:string,
  loc:string,
  flag:boolean
}

const Profile=()=>{

  const [data,setData]=useState<Test>({nm:'',dp:'',loc:'',flag:false});

  const valupd=(e:React.ChangeEvent<HTMLInputElement>)=>{
    const {name,value}=e.target;
    setData({...data,[name]:value});
  }

  const disp=()=>{
    setData({...data,flag:true});
  }

  return(
    <>
      Enter Name : 
      <input type="text" name="nm" onChange={valupd} />
      <br />
      Enter Dept : 
      <input type="text" name="dp" onChange={valupd} />
      <br />
      Enter Location :
      <input type="text" name="loc" onChange={valupd} />
      <br /><br />
      <button onClick={disp}>SHOW</button>
      {
        data.flag && <context.Provider value={{nm:data.nm,dp:data.dp,loc:data.loc}}>
                          <Details />
                      </context.Provider>
      }
    </>
  )

}

export default Profile;