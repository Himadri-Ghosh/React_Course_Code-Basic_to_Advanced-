import React,{Component} from "react";

interface Items{
  itm:string,
  pr:number,
  qty:number,
  all:{itm:string,total:number}[]
}

export default class Test9 extends Component{

  state:Items={itm:'',pr:0,qty:0,all:[]};

  valupd=(e:React.ChangeEvent<HTMLInputElement|HTMLSelectElement>)=>{
            const {name,value}=e.target;
            this.setState({[name]:[value]});
        }

  bill=()=>{
    let p=this.state.pr;
    let q=this.state.qty;
    let t=p*q;
    let a={itm:this.state.itm,total:t}
    this.setState({all:[...this.state.all,a],itm:'',pr:'',qty:''})
  }

  render(){
    return (
      <>
        Item Name : 
        <input type="text" name="itm" onChange={this.valupd} />
        <br /><br />
        Item Price :
        <input type="number" name="pr" onChange={this.valupd} />
        <br /><br />
        Order Qty :
        <select name="qty" onChange={this.valupd}>
          <option value="">Select Qty</option>
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5">5</option>
        </select>
        <br /><br />
        <button onClick={this.bill}>ADD</button>
        <br /><br />
        {
          (this.state.all.length>0)?<ol>
              {
                this.state.all.map((v,i)=>{
                  return <li>Name : {v.itm}   Total Price : {v.total}</li>
                })
              }
          </ol>: <h3>No Item Orderd.....!</h3>
        }
      </>
    )
  }
}