import React,{useState,useEffect} from "react";

export default function FetchgetEx2(){
  const [items,setItems]=useState<any[]>([]);

  useEffect(()=>{
    setTimeout(() => {
      fetch("https://dummyjson.com/products")
      .then((res)=>{
        if(res.status>=400){
          throw new Error("Server responds with error!");
        }
        return res.json()
      })
      .then((data)=>{
        setItems(data.products);
      })
      .catch(
        (err)=>{console.log("Error : "+err)}
      )
    }, 3000);
  },[])

  return (
    <>
      <h3>Item Details : </h3>
      <thead>
        <tr>
          <th>Category</th>
          <th>Dimensions</th>
          <th>Image</th>
        </tr>
      </thead>
      <tbody>
        {
          items.slice(-10).map((v,i)=>{
            return(
              <tr>
                <td>{v.category}</td>
                <td><ul>
                  <li>Width:{v.dimensions.width}</li>
                  <li>Height:{v.dimensions.height}</li>
                  <li>Depth:{v.dimensions.depth}</li>
                </ul></td>
                <td>
                  {
                    v.images.map((url:any)=>{
                      return <img src={url} alt="image" width="100px" height="100px"/>
                    })
                  }
                </td>
              </tr>
            )
          })
        }
      </tbody>
    </>
  )
}