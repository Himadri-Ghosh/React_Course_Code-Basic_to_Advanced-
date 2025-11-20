import React,{Component} from "react";

interface Props{
  l:{nm:string,roll:number,dp:string}[],
  g:{[key:string]:{nm:string;roll:number}[]}
}

export default class School extends Component<Props>{
  constructor (props:Props){
    super(props);
  }


  render(){
    
    return(
      <>
        <ol>
        {Object.keys(this.props.g).map((dept, i) => (
          <li>
            <h3>Dept : {dept}</h3>
            <ol>
              {this.props.g[dept].map((a, j) => (
                <li>
                  Name : {a.nm} ; Roll : {a.roll}
                </li>
              ))}
            </ol>
          </li>
        ))}
      </ol>
      </>
    )
  }

}