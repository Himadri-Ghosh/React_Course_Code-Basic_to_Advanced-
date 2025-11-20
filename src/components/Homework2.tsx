import React,{Component} from "react";



export default class Homework2 extends Component{


  valupd=(e:React.ChangeEvent)=>{

  }

  vote=()=>{

  }

  render(){
    return(
      <>
        <h2>Please Cast Your Vote : </h2>
        <br />
        Candidate A <input type="radio" name="vt" value="A" onChange={valupd}/>
        <br />
        Candidate B <input type="radio" name="vt" value="B" onChange={valupd}/>
        <br />
        Candidate C <input type="radio" name="vt" value="C" onChange={valupd}/>
        <br /><br />
        <button onClick={this.vote}>VOTE</button>
      </>
    )
  }
}