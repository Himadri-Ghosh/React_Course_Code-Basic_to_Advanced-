import React,{Component} from "react";
import Result from "./Result";

interface Exam{
  len:number,
  bred:number,
  hgt:number
}

export default class Dimention extends Component{

  state:Exam={len:20,bred:5,hgt:15};

  render(){
    return (
      <>
        <h3>Props Concept : </h3>
        <Result l={this.state.len} b={this.state.bred} h={this.state.hgt} msg="Welcome to props concept" />
      </>
    )
  }
}