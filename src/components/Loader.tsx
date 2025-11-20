import React,{Component} from "react";
import Lifecase1 from "./Lifecase1";

export default class Loader extends Component{

  state:{load:boolean}={load:false};

  render(): React.ReactNode {
    return(
      <>
        <input type="button" value={this.state.load?'HIDE':'SHOW'}
        onClick={()=>this.setState({load:!this.state.load})} />
        {
          this.state.load?<Lifecase1/>:null
        }
      </>
    )
  }

}