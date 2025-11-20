import React,{Component} from "react";
import Display from "./Display";

export default class Counter extends Component{
  state:{count:number}={count:0};

  inccnt=():void=>{
    this.setState({count:this.state.count+1});
  }

  deccnt=():void=>{
    this.setState({count:this.state.count-1});
  }

  render(){
    return(
      <>
        <h3>Counter Example</h3>
        <Display c={this.state.count} finc={this.inccnt} fdec={this.deccnt}/>
      </>
    )
  }

}