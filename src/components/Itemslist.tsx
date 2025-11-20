import React,{Component} from "react";
import Cart from "./Cart";

interface Item{
  nm:string,
  qty:number,
  pr:number,
  gd:number,
  flag:boolean,
  chk:boolean,
  
  list:{nm:string,qty:number,pr:number,total:number}[],
  c:{nm:string,total:number}[]
}

export default class Example1 extends Component{
  state:Item={nm:'',qty:0,pr:0,gd:0,flag:false,chk:false,list:[],c:[]}

  valupd=(e:React.ChangeEvent<HTMLInputElement>)=>{
      const {name,value}=e.target;
      this.setState({[name]:[value]});
  }

  disp=()=>{
    let p=this.state.pr;
    let q=this.state.qty;
    let t=p*q;
    let a={nm:this.state.nm,qty:q,pr:p,total:t};
    this.setState({list:[...this.state.list,a],flag:true});
  }
  
  cart=(id:number)=>{
    let product = this.state.list[id];
    let p=product.pr;
    let q=product.qty;
    let t=p*q;
    let a={nm:product.nm,total:t,};
    
    this.setState({c:[...this.state.c,a],chk:true},this.grand);
  }

  
  grand=()=>{
    let g=this.state.c.map((d,i)=>{
        return d.total;
    })

    let t = g.reduce((prev,curr,i)=>{
      prev=prev+curr;
      return prev;
    })

    this.setState({gd:t});
    
  }

  // handleBtn=()=>{
  //   this.setState({db:true})
  // }

  render(){
    return(
      <>
        Item Name :
        <input type="text" name="nm" onChange={this.valupd} />
        <br />
        Item Price :
        <input type="number" name="pr" onChange={this.valupd} />
        <br />
        Quantity :
        <input type="number" name="qty" onChange={this.valupd} />
        <br />
        <br />
        <button onClick={this.disp} >ADD</button>
        {
          (this.state.flag)?<ol>
            {
              this.state.list.map((v,i:number)=>{
                return (
                  <li>Item : {v.nm} ; Qty : {v.qty} ; Price : {v.pr} ; Total Price : {v.total}  <button onClick={()=>{this.cart(i)}} >ADD CART{i}</button></li>
                )
              })
            }
          </ol>: <h3>Nothing is added yet.......!</h3>
        }

        {
          (this.state.chk)?<Cart c={this.state.c} /> : null 
        }
        
        {
          (this.state.chk)? <h3>Grand Total : {this.state.gd}</h3> : null
        }
      </>
    )
  }

}