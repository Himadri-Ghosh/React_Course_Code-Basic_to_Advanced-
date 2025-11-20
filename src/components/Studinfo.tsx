import React,{Component} from "react";
import School from "./School";

interface Exam{
  nm:string,
  roll:number,
  dp:string,
  flag:boolean,
  list:{nm:string,roll:number,dp:string}[],
  grouped:{[key:string]:{nm:string;roll:number}[]}
}

export default class Studinfo extends Component{
  state:Exam={nm:'',roll:0,dp:'',flag:false,list:[],grouped:{}};

  valupd=(e:React.ChangeEvent<HTMLInputElement>)=>{
    const {name,value}=e.target;
    this.setState({[name]:[value]});
  }

  disp=()=>{
    let l={nm:this.state.nm,roll:this.state.roll,dp:this.state.dp};
    this.setState({list:[...this.state.list,l],flag:true},this.groupedData);
  }

  groupedData=()=>{
    const group=this.state.list.reduce((acc:{[key:string]:{nm:string;roll:number}[]},stu)=>{
      if(!acc[stu.dp]){
        acc[stu.dp]=[];
      }
      acc[stu.dp].push({nm:stu.nm,roll:stu.roll});
      return acc;
    },{})

    this.setState({grouped:group});
  }

  render(){
    return(
      <>
        Enter Name : 
        <input type="text" name="nm" onChange={this.valupd} />
        <br />
        Enter Roll :
        <input type="number" name="roll" onChange={this.valupd} />
        <br />
        Enter Dept :
        <input type="text" name="dp" onChange={this.valupd} />
        <br />
        <br />
        <button onClick={this.disp}>ADMISSION</button>
        {
          this.state.flag? <School l={this.state.list} g={this.state.grouped}/> : null
        }
      </>
    )
  }

}