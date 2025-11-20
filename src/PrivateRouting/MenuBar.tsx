import { Link } from "react-router-dom";

const MenuBar = ()=>{
  return(
    <>
  <nav>
    <div>
      <Link to="/">Home</Link>
    </div>
    <div>
      <Link to="/products">Product</Link>
    </div>
    <div>
      <Link to="/dashboard">Dashboard</Link>
    </div>
  </nav>
  </>
  )
}

export default MenuBar;