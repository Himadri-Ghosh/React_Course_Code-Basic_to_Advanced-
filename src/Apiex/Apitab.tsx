import React,{useState,useEffect} from "react";
import axios from "axios";
import DataTable from "react-data-table-component";


const Apitab = () =>{
  const[info,setInfo] = useState<any[]>([]);

  useEffect(()=>{
    setTimeout(()=>{
      axios.get('https://jsonplaceholder.typicode.com/posts')
      .then(
        (res)=>{  setInfo(res.data); }
      ).catch(
        (err)=>{  console.log(err);  }
      )
    },5000)
  },[])

  const coldata:any=[
    {
      name:"USERID",
      selector:(row:{userId:number})=>{return row.userId;},
      width:'10%',
      sortable:true
    },
    {
      name:"POSTID",
      selector:(row:{id:number})=>{return row.id;},
      width:'10%',
      sortable:true
    },
    {
      name:"TITLE",
      selector:(row:{title:string})=>{return row.title;},
      width:'30%',
      wrap:true
    },
    {
      name:"BODY",
      selector:(row:{body:string})=>{return row.body;},
      width:'40%',
      wrap:true
    }
  ]

  return(
    <>
      <DataTable
          title="Post Data Information"
          data={info}
          columns={coldata}
          pagination
          highlightOnHover
          dense
          pointerOnHover
          responsive
          paginationPerPage={5}
      />
    </>
  )

}

export default Apitab;