import React,{Component} from "react";

export default class Refex extends Component{
  ref1=React.createRef<HTMLInputElement>();
  ref2=React.createRef<HTMLHeadingElement>();
  ref3=React.createRef<HTMLParagraphElement>();

  disp=()=>{
    let v=this.ref1.current!.value;
    alert(v);
    this.ref2.current!.innerHTML="Thank You For Visit";
    this.ref3.current!.innerHTML="Good Bye";
  }

  render(): React.ReactNode {
    return(
      <>
        <input type="text" ref={this.ref1} />
        <br /><br />
        <h3 ref={this.ref2}>welcome to my ref concept</h3>
        <br /><br />
        <p ref={this.ref3}></p>
        <br /><br />
        <button onClick={this.disp}>CHECK</button>
      </>
    )
  }
}