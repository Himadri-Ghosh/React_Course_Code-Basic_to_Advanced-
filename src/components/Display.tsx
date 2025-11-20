import React,{Component} from "react";

interface Props{
  c:number,
  finc:()=>void,
  fdec:()=>void
}
 
export default class Display extends Component<Props>{
  constructor(props:Props){
    super(props);
  }

  render(): React.ReactNode {
    return(
      <>
        <h3>Counter : {this.props.c}</h3>
        <button onClick={this.props.finc}>+</button>
        <button onClick={this.props.fdec}>-</button>
      </>
    )
  }
}