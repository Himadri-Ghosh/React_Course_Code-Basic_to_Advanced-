import React,{Component} from "react";

interface Props{
  l:number,
  b:number,
  h:number,
  msg:string
}

export default class Result extends Component<Props>{
  //initialise the props
  constructor(props:Props){
    super(props)
  }

  render(){
    return(
      <>
        <h3>{this.props.msg}</h3>
        <ul>
          <li>Area : {this.props.l*this.props.b}</li>
          <li>Volume : {this.props.l*this.props.b*this.props.h}</li>
        </ul>
      </>
    )
  }
}