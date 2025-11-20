import React,{Component} from "react";

interface Props {
  l:{nm:string,roll:number,dp:string}[]
}

export default class View extends Component<Props>{
  constructor(props:Props){
    super(props);
  }

  render() {
    return(
      <>
        <ol>
          {
            this.props.l.map((v,i)=>{
              return (
                <li>Name: {v.nm} ; Roll: {v.roll} ; Dept: {v.dp}</li>
              )
            })
          }
        </ol>
      </>
    )
  }
}