import React,{useState} from "react";

interface Info{
  nm:string,
  dp:string,
  list:{nm:string,dp:string}[],
  math:{nm:string,dp:string}[],
  phy:{nm:string,dp:string}[],
  chem:{nm:string,dp:string}[],
  comp:{nm:string,dp:string}[],
}

const Assign1 = () =>{

  const[data,setData] = useState<Info>({nm:'',dp:'',list:[],math:[],phy:[],chem:[],comp:[]});

  const valupd = (e:React.ChangeEvent<HTMLInputElement| HTMLSelectElement>) =>{
      const {name,value} = e.target;
      setData({...data, [name]:value});
  }

  const disp = () =>{
      let l = {nm:data.nm, dp:data.dp};

      if(l.dp=="Math"){
        setData({...data,math:[...data.math,l]});
      }
      else if(l.dp=="Physics"){
        setData({...data,phy:[...data.phy,l]});
      }
      else if(l.dp=="Chemistry"){
        setData({...data,chem:[...data.chem,l]});
      }      
      else if(l.dp=="Computer"){
        setData({...data,comp:[...data.comp,l]});
      }


      // setData({...data,list:[...data.list,l]})
  }
  
  return (
    <>
        Enter Name : 
        <input type="text" name="nm" onChange={valupd}/>
        <br /><br />
        Select Dept : 
        <select name="dp" onChange={valupd}>
          <option value="">Choose Dept</option>
          <option value="Math">Math</option>
          <option value="Physics">Physics</option>
          <option value="Chemistry">Chemistry</option>
          <option value="Computer">Computer</option>
          
        </select>

        <br /><br />
        <button onClick={disp}>ADD</button>
        <br /><br />
        
          <h3>Math :</h3>
          {
            <ol>
            {  
              data.math.map((v,i)=>{
                  return <li>Name : {v.nm} Dept : {v.dp}</li>
                })
              }
            </ol>
          }
          <h3>Physics :</h3>
          {
            <ol>
            {  
              data.phy.map((v,i)=>{
                  return <li>Name : {v.nm} Dept : {v.dp}</li>
                })
              }
            </ol>
          }
          <h3>Chemistry</h3>
          {
            <ol>
            {  
              data.chem.map((v,i)=>{
                  return <li>Name : {v.nm} Dept : {v.dp}</li>
                })
              }
            </ol>
          }
          <h3>Computer :</h3>
          {
            <ol>
            {  
              data.comp.map((v,i)=>{
                  return <li>Name : {v.nm} Dept : {v.dp}</li>
                })
              }
            </ol>
          }
    </>
  )
}

export default Assign1;