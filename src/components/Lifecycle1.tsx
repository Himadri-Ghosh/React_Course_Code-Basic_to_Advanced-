import React,{Component} from "react";

interface Exam5{
  nm:string,
  age:number,
  loc:string
}

export default class Lifecycle1 extends Component<{},Exam5>{
  constructor(props:{}){
    super(props);
    this.state={nm:'Himadri',age:22,loc:'kolkata'}
    console.log("Constructor is called");
  }

  componentWillMount(){
    console.log("ComponentWillMount is called");
    alert("Component is loading now....!");
  }

  valupd=()=>{
    this.setState({nm:'Sourav',age:30,loc:'pune'});
  }

  render(){
    return(
      <>
        <ul>
          <li>Name : {this.state.nm}</li>
          <li>Age : {this.state.age}</li>
          <li>Location : {this.state.loc}</li>
        </ul>
        <br /><br />
        <button onClick={this.valupd} >UPDATE</button>
      </>
    )
  }

  componentDidMount(){
    console.log("componentDidMount is called");
  }

  shouldComponentUpdate():boolean {
    console.log("shouldComponentMount is called");
    return true;
  }

  componentWillUpdate(){
    console.log("componentWillUpdate is called");
    alert("Update will be done now..!");
  }

  componentDidUpdate(){
    console.log("componentDidUpdate is called");
    alert("Update is over...!");
  }

  

}