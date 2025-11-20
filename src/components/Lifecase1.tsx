import React,{Component} from "react";
export default class Lifecase1 extends Component{
  state:{nm:string,em:string,loc:string}={
    nm:'Himadri',
    em:'abc12@gmail.com',
    loc:'kolkata'
  }

  componentDidMount(){
    setTimeout(()=>{
      this.setState({nm:'Rohit',em:'xyz34@gmail.com',loc:'howrah'})
    },4000);
  }

  componentDidUpdate(){
    setTimeout(()=>{
      this.setState({nm:'Akash',em:'akash@gmail.com',loc:'delhi'})
    },4000);
  }

  componentWillMount(){
    alert('Welcome to my component.....loading!');
  }

  componentWillUnmount(){
    alert('Good bye from my component...unloading!')
  }

  render(){
    return(
      <>
        <ul>
          <li>Name : {this.state.nm}</li>
          <li>Email : {this.state.em}</li>
          <li>Location : {this.state.loc}</li>
        </ul>
      </>
    )
  }

}