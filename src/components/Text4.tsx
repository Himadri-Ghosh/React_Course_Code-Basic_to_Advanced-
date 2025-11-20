import React,{ Component } from "react";
interface Exam{
  len:number,
  bred:number,
  hgt:number,
  ar:number,
  vol:number,
  show:boolean
}

class Test4 extends Component{
  state:Exam={len:10, bred:15,hgt:20,ar:0,vol:0,show:false};

  showres=()=>{
    let a=this.state.len*this.state.bred;
    let v=this.state.len*this.state.bred*this.state.hgt;
    this.setState({ar:a,vol:v,show:true});
  }

  render(){
    return (
      <>
        <button onClick={this.showres}>RESULT</button>
        {
          (this.state.show)? <h3>Area : {this.state.ar}  Volume : {this.state.vol}</h3> : null
        }
      </>
    )
  }
}

export default Test4;