
import React,{ Component } from "react";
interface Exam{
  nm:string,
  age:number,
  loc:string,
  dept:string
}

class Test3 extends Component{
  state:Exam={nm:'Himadri', age:24,loc:'kolkata',dept:'computer'};

  valupd=()=>{
    this.setState({age:34,loc:'Howrah'})
  }

  render(){
    return (
      <>
        <ul>
          <li>Name : {this.state.nm}</li>
          <li>Age : {this.state.age}</li>
          <li>Loc : {this.state.loc}</li>
          <li>Dept : {this.state.dept}</li>
        </ul>
        <br /><br />
        <input type="button" value="UPDATE" onClick={this.valupd}/>
      </>
    )
  }
}

export default Test3;