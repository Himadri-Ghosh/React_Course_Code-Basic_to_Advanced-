import React,{Component} from "react";
import View from './View';

interface Exam{
  nm:string,
  roll:number,
  dp:string,
  flag:boolean
  list:{nm:string,roll:number,dp:string,}[]
}

export default class Student extends Component{
  state:Exam={nm:'',roll:0,dp:'',flag:false,list:[]}

  valupd=(e:React.ChangeEvent<HTMLInputElement>)=>{
    const {name,value}=e.target;
    this.setState({[name]:[value]});
  }

  disp=()=>{
    let a={nm:this.state.nm,roll:this.state.roll,dp:this.state.dp};
    this.setState({list:[...this.state.list,a],flag:true});
    // this.setState({flag:true});
  }

  render(){
    return (
      <>
        Enter Name: 
        <input type="text" name="nm" value={this.state.nm} onChange={this.valupd}/>
        <br /><br />
        Enter Roll: 
        <input type="number" name="roll" value={this.state.roll} onChange={this.valupd}/>
        <br /><br />
        Enter Dept:
        <input type="text" name="dp" value={this.state.dp} onChange={this.valupd}/>
        <br /><br />
        <button onClick={this.disp}>SHOW</button>
        {
          (this.state.flag)? <View  l={this.state.list} />: <h3>no list added yet...!</h3>
        }
      </>
    )
  }
}