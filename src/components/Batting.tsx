import React,{Component} from "react";

interface Crick{
  bat:number,
  ball:number,
  
}

export default class Batting extends Component{
  state:Crick={bat:0,ball:0};

  ref1=React.createRef<HTMLSelectElement>();

  score=()=>{
    let bt=this.ref1.current!.value;
    
    if(bt=='1'){this.setState({ bat:this.state.bat+1, ball:this.state.ball+1}) }
    else if(bt=='2'){ this.setState({bat:this.state.bat+2,  ball:this.state.ball+1})}
    else if(bt=='3'){this.setState({bat:this.state.bat+3,  ball:this.state.ball+1})}
    else if(bt=='4'){this.setState({bat:this.state.bat+4,  ball:this.state.ball+1})}
    else if(bt=='6'){this.setState({bat:this.state.bat+6, ball:this.state.ball+1})}
    else if(bt=="nb"||bt=="wb"){this.setState({bat:this.state.bat+1})}
  }

  render(){
    return(
      <>
        Batting :
        <select ref={this.ref1} onChange={this.score}>
          <option value="0">0</option>
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="6">6</option>
          <option value="nb">No ball</option>
          <option value="wb">Wide ball</option>
        </select>

        <h3>ScoreBord : {this.state.bat} runs {this.state.ball} balls</h3>
        
      </>
    )
  }
}