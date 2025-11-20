import React,{Component} from "react";

export default class Test9 extends Component{
  
  state: {nm:string,flag:boolean}={nm:'',flag:false};

  render(){
    return(
      <>
        Enter Name : 
        <input type="text" name="nm" onChange={(e:React.ChangeEvent<HTMLInputElement>)=>{this.setState({nm:e.target.value})}}/>
          <br /><br />
          <input type="button" value={(this.state.flag)?'HIDE':'SHOW'} onClick={()=>{this.setState({flag:!this.state.flag})}} />
          {
            this.state.flag?(<h3>{this.state.nm}</h3>):null
          }
      </>
    )
  }
}