import React,{Component} from "react";

interface Props{
  c:{nm:string,total:number}[]
}

export default class Cart extends Component<Props>{
  constructor(props:Props){
    super(props);
  }


  render(){
    return(
      <>
        <table >
          <tr>
            <th>Serial No</th>
            <th>Item Name</th>
            <th>Total Price</th>
          </tr>
            {
              this.props.c.map((v,i)=>{
                return (
                  <tr>
                    <td>{i+1}</td>
                    <td>{v.nm}</td>
                    <td>{v.total}</td>
                  </tr>
                )
              })
            }
          </table>
      </>
    )
  }
}