import React,{Component} from "react";

interface Exam4{
  nm:string,
  list:string[]
}

export default class Test7 extends Component{

  state:Exam4={nm:"",list:[]};

  valupd=(e:React.ChangeEvent<HTMLInputElement>)=>{
    this.setState({nm:e.target.value});
  }

  addnm=()=>{
    this.setState({list:[...this.state.list,this.state.nm],nm:""})
  }

  delitem=(id:number)=>{
    this.state.list.splice(id,1);
    this.setState({list:this.state.list});
  }

  render(){
    return(
      <>
        Enter Name : 
        <input type="text" name="nm" onChange={this.valupd} value={this.state.nm}/>
        <br /><br />
        <button onClick={this.addnm}>ADD</button>
        {
          (this.state.list.length>0)?<ol>
               {this.state.list.map((v,i)=>{
                  return <li>{v} <button onClick={()=>{this.delitem(i)}}>DELETE</button></li>
               })}
                </ol>: <h3>no names are added yet...!</h3>
        }
      </>
    )
  }

}