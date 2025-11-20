import React,{Component} from "react";

interface Crick{
  currBat:number,
  bat:number,
  ball:number,
  total:number,
  totalBall:number,
  wkt:number,
  flag:boolean,
  list:{bat:number,ball:number}[]
}

export default class Cricket extends Component{
  state:Crick={currBat:1,bat:0,ball:0,total:0,totalBall:0,wkt:0,flag:false,list:[]};

  ref1=React.createRef<HTMLSelectElement>();

  score=()=>{
    let bt=(this.ref1.current!.value);
    
    if(bt=='1'||bt=='2'||bt=='3'||bt=='4'||bt=='6'){
      this.setState({bat:this.state.bat+Number(bt), ball:this.state.ball+1},this.totalScore);
    }
    else if(bt=='nb'||bt=='wb'){
      this.setState({bat:this.state.bat+1},this.totalScore);
    }
    else if(bt=='0'){
      this.setState({ball:this.state.ball+1},this.totalScore);
    }
    else if(bt=='out'){
      let l={bat:this.state.bat, ball:this.state.ball+1};
      this.setState({list:[...this.state.list,l],bat:0,ball:0,currBat:this.state.currBat+1},this.totalScore);
    }
  }

  totalScore=()=>{
    let outBats=this.state.list.reduce((acc,v)=>{
      acc=acc+v.bat;
      return acc;
    },0)

    let outBalls=this.state.list.reduce((prev,c)=>{
      prev=prev+c.ball;
      return prev;
    },0)

    let w=this.state.currBat-1;

    let ts=outBats+this.state.bat;
    let tb=outBalls+this.state.ball;
    this.setState({total:ts,totalBall:tb,wkt:w,flag:true});
  }

  render(){
    return(
      <>
        Batting :
        <select ref={this.ref1} onChange={this.score}>
          <option value="">Select</option>
          <option value="0">0</option>
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="6">6</option>
          <option value="nb">No ball</option>
          <option value="wb">Wide ball</option>
          <option value="out">Out</option>
        </select>

        

        <h3>Batsman{this.state.currBat} : {this.state.bat} runs {this.state.ball} balls</h3>
        
        <h3>Player's List : </h3>
        
        <ul>
          {this.state.list.map((v,i)=>{
            return (
              <li><h4>Batsman{i+1} : {v.bat} runs {v.ball} balls  <mark>OUT</mark></h4></li>
            )
            })}
        </ul>
        <h3>Total Score : {this.state.total} <br /> Total Played Ball : {this.state.totalBall} <br /> Fall Of Wicket : {this.state.wkt}</h3>
      </>
    )
  }
}