import React,{Component} from "react";


export default class Batting2 extends Component{
  state:{bat:number,ball:number}={bat:0,ball:0};

  ref1=React.createRef<HTMLSelectElement>();

  componentDidMount(){
    
    setTimeout(()=>{
      let bt=this.ref1.current!.value;
      console.log(bt);
      if(bt=='1'||bt=='2'||bt=='3'||bt=='4'||bt=='6'){
        this.setState({bat:this.state.bat+Number(bt), ball:this.state.ball+1});
      }
      else if(bt=='nb'||bt=='wb'){
        this.setState({bat:this.state.bat+1});
      }
      this.ref1.current!.value='';
    },5000);
  }

  componentDidUpdate(){
    
    setTimeout(()=>{
      let bt=this.ref1.current!.value;
      console.log(bt);
      if(bt=='1'||bt=='2'||bt=='3'||bt=='4'||bt=='6'){
        this.setState({bat:this.state.bat+Number(bt), ball:this.state.ball+1});
      }
      else if(bt=='nb'||bt=='wb'){
        this.setState({bat:this.state.bat+1});
      }
      this.ref1.current!.value='';
    },5000);
  }

  render(){
    return(
      <>
        Batting :
        <select ref={this.ref1} >
          <option value="">Select</option>
          <option value="0">0</option>
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="6">6</option>
          <option value="nb">No ball</option>
          <option value="wb">Wide ball</option>
        </select>
        <br /><br />
        <h3>ScoreBord : {this.state.bat} runs {this.state.ball} balls</h3>
      </>
    )
  }
}