import React,{Component} from "react";

interface Exam{
  nm:string,
  roll:number,
  phy:number,
  chem:number,
  bio:number
  tmrk:number,
  grd:string,
  show:boolean
}

class Homework1 extends Component{

  state:Exam={nm:'',roll:0,phy:0,chem:0,bio:0,tmrk:0,grd:'',show:false};

  valupd=(e:React.ChangeEvent<HTMLInputElement>)=>{
        const {name,value}=e.target;
        this.setState({[name]:[value]});
    }

  showres=()=>{
    let p=Number(this.state.phy);
    let c=Number(this.state.chem);
    let b=Number(this.state.bio);
    let t=p+c+b;
    let a=t/3;
    let g;
    if(a>=80){
      g='Excellent';
    }else if(a<80 && a>=60){
      g='Very Good';
    }else if(a<60 && a>=40){
      g='Good';
    }else if(a<40){
      g='Fail';
    }

    this.setState({tmrk:t,grd:g,show:true});
  }

  render() {
    return(
      <>
        Enter Name : 
        <input type="text" name="nm" onChange={this.valupd}/>
        <br />
        Enter Roll No : 
        <input type="number" name="roll" onChange={this.valupd}/>
        <br />
        Enter Physics Marks :
        <input type="number" name="phy" onChange={this.valupd}/>
        <br />
        Enter Chemistry Marks :
        <input type="number" name="chem" onChange={this.valupd} />
        <br />
        Enter Biology Marks :
        <input type="number" name="bio" onChange={this.valupd} />
        <br />
        <br />
        <button onClick={this.showres}>RESULT</button>
        {
          (this.state.show)?<ul>
                              <li>Name : {this.state.nm}</li>
                              <li>ROLL No : {this.state.roll}</li>
                              <li>Total Marks : {this.state.tmrk}</li>
                              <li>Grade : {this.state.grd}</li>
                            </ul>:null
        }
      </>
    )
  }
}

export default Homework1;