import React,{useState,useEffect} from "react";
import axios from "axios";
import DataTable from "react-data-table-component";


const Apitab1 = () =>{
  const[info,setInfo] = useState<any[]>([]);

  useEffect(()=>{
    setTimeout(()=>{
      axios.get('https://dummyjson.com/products')
      .then(
        (res)=>{  setInfo(res.data.products); }
      ).catch(
        (err)=>{  console.log(err);  }
      )
    },5000)
  },[])

  const coldata:any=[
    {
      name:"ID",
      selector:(row:{id:number})=>{return row.id;},
      width:'10%',
      sortable:true
    },
    {
      name:"TITLE",
      selector:(row:{title:string})=>{return row.title;},
      width:'20%',
      wrap:true
    },
    {
      name:"PRICE",
      selector:(row:{price:number})=>{return row.price;},
      width:'10%',
      wrap:true
    },
    {
      name:"BRAND",
      selector:(row:{brand:string})=>{return row.brand;},
      width:'20%',
      wrap:true
    },
    {
      name:"THUMBNAIL",
      selector:(row:{thumbnail:string})=>{return <img src={row.thumbnail} alt="img" />;},
      width:'40%',
      wrap:true
    },
    
  ]

  return(
    <>
      <DataTable
          title="Product Information : "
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

export default Apitab1;
