import React,{Component} from "react";

interface Exam{
  nm:string,
  dp:string,
  ag:number
  list:{nm:string,dp:string,ag:number}[]
}

export default class Test8 extends Component{

  state:Exam={nm:'',dp:'',ag:0,list:[]};

  valupd=(e:React.ChangeEvent<HTMLInputElement|HTMLSelectElement>)=>{
          const {name,value}=e.target;
          this.setState({[name]:[value]});
      }

  addinfo=()=>{
    let v={nm:this.state.nm,dp:this.state.dp,ag:this.state.ag}
    this.setState({list:[...this.state.list,v],nm:'',dp:'',ag:''});
  }

  render(){
    return(
      <>
        Enter Name : 
        <input type="text" name="nm" onChange={this.valupd} value={this.state.nm}/>
        <br />
        Enter Depertment :
        <select name="dp" onChange={this.valupd} value={this.state.dp}>
          <option value="">select dept</option>
          <option value="Computer">Computer</option>
          <option value="Math">Math</option>
          <option value="Biology">Biology</option>
          <option value="History">History</option>
          <option value="Physics">Physics</option>
        </select>
        <br />
        Enter Age :
        <input type="number" name="ag" onChange={this.valupd} value={this.state.ag}/>
        <br /><br />
        <button onClick={this.addinfo}>ADD</button>
        <br /><br />
        {
          (this.state.list.length>0)?<ol>
            {
              this.state.list.map((v,i)=>{
                return <li>Name : {v.nm}  Dept : {v.dp}  Age : {v.ag}</li>
              })
            }
          </ol>: <h3>no info is added yet......!</h3>
        }
      </>
    )
  }
}