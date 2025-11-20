import React,{Component} from "react";

interface Exam3{
  nm:string,
  age:number,
  loc:string,
  dept:string
}

class Test5 extends Component{
    state: Exam3={nm:"",age:0,loc:"",dept:""};

    valupd=(e:React.ChangeEvent<HTMLInputElement>)=>{
        const {name,value}=e.target;
        this.setState({[name]:[value]});
    }

    render(){
      return(
        <>
          Enter Name : 
          <input type="text" name="nm" onChange={this.valupd}/>
          <br /><br />
          Enter Age :
          <input type="number" name="age" onChange={this.valupd}/>
          <br /><br />
          Enter Location :
          <input type="text" name="loc" onChange={this.valupd}/>
          <br /><br />
          Enter Department :
          <input type="text" name="dept" onChange={this.valupd}/>
          <br /><br />
          <ul>
            <li> Name : {this.state.nm}</li>
            <li> Age : {this.state.age}</li>
            <li> Location : {this.state.loc}</li>
            <li> Department : {this.state.dept}</li>
          </ul>
        </>
      )
    }
}

export default Test5;