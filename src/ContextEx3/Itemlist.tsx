import React,{useState} from "react";
import context1 from "./Create";
import Cartdetails from "./Cartdetails";

interface Product{
  items:{id:number,nm:string,pr:number,qty:number}[],
  cart:{nm:string,total:number}[],
  flag:boolean
}

const Itemlist =()=>{
  const [data, setData] = useState<Product>({
    items:[{id:1,nm:'TSHIRT',pr:500,qty:0},{id:2,nm:'JEANS',pr:1000,qty:0},{id:3,nm:'SHIRT',pr:1200,qty:0}],cart:[],flag:false
  })

  const qtyinc = (i:number) =>{
    let obj1 = [...data.items];
    obj1[i].qty += 1;
    setData({...data, items:obj1})
  }

  const qtydec = (i:number) =>{
    let obj2 = [...data.items];
    if(obj2[i].qty>0){
      obj2[i].qty -= 1;
    }
    setData({...data, items:obj2});
  }

  const cartItm = (i:number) => {
      let item = data.items[i];
      let tl = item.qty * item.pr;
      let l = {nm:item.nm, total:tl};
      setData({...data,cart:[...data.cart,l],flag:true});
  }


  return(
    <>
      <table>
        <thead>
          <tr>
            <th>Sl No.</th>
            <th>Item Name</th>
            <th>Price</th>
            <th>Quantity</th>
          </tr>
        </thead>
        <tbody>
          {
            data.items.map((v,i)=>{
              return <tr>
                        <td>{v.id}</td>
                        <td>{v.nm}</td>
                        <td>{v.pr}</td>
                        <td>
                          <button onClick={()=>{qtydec(i)}}>-</button><b className="fs-4 px-2">{v.qty}</b><button onClick={()=>{qtyinc(i)}}>+</button>
                        </td>
                        <td><button onClick={()=>{cartItm(i)}}>ADD CART</button></td>
                        
                    </tr>
            })
          }
        </tbody>
      </table>
          <h3>Cart Items :</h3>
          {
              data.flag && <context1.Provider value={{cart:data.cart}}>
                              <Cartdetails/>
                            </context1.Provider>
          }
    </>
  )
}

export default Itemlist;