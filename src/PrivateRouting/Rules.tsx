import { useState } from "react";
import { BrowserRouter,Routes,Route } from "react-router-dom";

import Home from "./Home";
import Dashboard from "./Dashboard";
import Product from "./Product";
import MenuBar from "./MenuBar";
import Protected from "./Protected";


const Rules = () =>{

  const [isSignedIn, setIsSignedIn] = useState<boolean>(false);

  const signin = () =>{
    setIsSignedIn(true);
  }

  const signout = () =>{
    setIsSignedIn(false);
  }

  return(
    <div>
      <h2>React Protected Route Example : </h2>
      <BrowserRouter>
        <MenuBar/>
          <Routes>
            <Route path="/" element={<Home/>}/>

            <Route path="/dashboard" element={<Protected isSignedIn={isSignedIn}><Dashboard/></Protected>}/>
         
          

          <Route path="/products" element={<Protected isSignedIn={isSignedIn}><Product/></Protected>}/>

           </Routes>
           <br /><br />
           {isSignedIn ? (
            <div>
              <button onClick={signout}>SIGNOUT</button>
            </div>
           ):(
            <div>
              <button onClick={signin}>SIGNIN</button>
            </div>
           )
          }
      </BrowserRouter>
    </div>
  )

}

export default Rules;