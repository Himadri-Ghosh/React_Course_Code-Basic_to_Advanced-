import React from "react";
import { useNavigate,Link,Outlet } from "react-router-dom";

const Dashboard = () =>{

  const nav = useNavigate();

  return(
    <>
        <ul className="nav nav-pills">
            <li className="nav-item">
              <Link className="nav-link" to="/dashboard/prod">Product</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/dashboard/contact">Contact Us</Link>
            </li>
          </ul>

        <h3>DashBoard Component</h3>
        <button onClick={()=>{nav("/login")}}>LOGOUT</button>
        <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Consequatur, optio placeat dicta recusandae mollitia velit modi nulla a necessitatibus facilis numquam hic, cupiditate non fugiat corrupti aperiam laudantium? Accusantium repellendus ad fugit nam est vero vitae harum dolores voluptatem ullam.</p>
        <br /><br />
        <div style={{color:'green',backgroundColor:'lightyellow',width:'50%',border:'2px solid red'}}>
          <Outlet/>
        </div>

    </>
  )
}

export default Dashboard;