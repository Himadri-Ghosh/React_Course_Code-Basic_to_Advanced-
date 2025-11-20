import React,{useState} from "react";
import { Link, NavLink } from "react-router-dom";

interface Exam6{
  id:number,
  nm:string,
  loc:string,
  skill:string[],
  dp:string
}

export  interface User{
  nm:string,ag:number,loc:string
}

const Menu = () =>{

  const [info, setInfo] = useState<Exam6>({id:20,nm:'Avishek Roy',loc:'kolkata',skill:['c','c++','java','php'],dp:'computer'})

  const [users, setUsers] = useState<User[]>([
    {nm:'Ravi',ag:22,loc:'kolkata'},
    {nm:'Raju',ag:28,loc:'pune'},
    {nm:'ayan',ag:30,loc:'delhi'},
    {nm:'Dip',ag:25,loc:'howrah'}
  ])

  return(
    <>
      <div className="container">
        <nav className="navbar navbar-expand-sm bg-dark navbar-dark">

          <div className="container-fluid">
            <ul className="navbar-nav">
              <li className="nav-item">
                <Link to="/test1" className="nav-link">USECASE1</Link>
              </li>
              
              <li className="nav-item">
                <Link to={`/test3/${info.id}`} className="nav-link">USECASE3</Link>
              </li>
              <li className="nav-item">
                <Link to={`/details/name/${info.nm}/loc/${info.loc}`} className="nav-link">USECASE4</Link>
              </li>
              <li className="nav-item">
                <Link to={`/profile`} state={{info}} className="nav-link">USECASE5</Link>
              </li>
              <li className="nav-item">
                <Link to={`/students`} state={{lists:users}} className="nav-link" >All User Info</Link>
              </li>

              <li>
                <NavLink to="/test2" 
                style={({isActive})=>({color:isActive?'green':'red',backgroundColor:isActive?'yellow':'lightblue',fontStyle:isActive?'italic':'normal',fontSize:isActive?'25px':'15px'})}>
                  USECASE2</NavLink>
              </li>
              <li className="nav-item">
                <Link to={`/login`} className="nav-link" >Login Here</Link>
              </li>

            </ul>
          </div>

        </nav>
      </div>
    </>
  )
}

export default Menu;