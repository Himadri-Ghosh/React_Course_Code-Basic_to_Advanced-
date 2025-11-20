import React from "react";
import { BrowserRouter,Routes,Route } from "react-router-dom";
import Menu from "./Menu";
import Demo1 from "./Demo1";
import Demo2 from "./Demo2";
import Landing from "./Landing";
import GetId from "./GetId";
import GetInfo from "./GetInfo";
import GetData from "./GetData";
import Allinfo from "./Allinfo";
import Login from "./Login";
import Dashboard from "./Dashboard";
import Product from "./nested/Product";
import Contact from "./nested/Contact";

const Rules = () =>{
  return(
    <>
      <BrowserRouter>
      <Menu/>
          <Routes>
              <Route path="/" element={<Landing/>}/>
              <Route path="/test1" element={<Demo1/>}/>
              <Route path="/test2" element={<Demo2/>}/> 
              <Route path="/test3/:userid" element={<GetId/>} />
              <Route path="/details/name/:unm/loc/:uloc" element={<GetInfo/>} />
              <Route path="/profile" element={<GetData/>} />
              <Route path="/students" element={<Allinfo/>}/>
              <Route path="/login" element={<Login/>}/>
              <Route path="/dashboard" element={<Dashboard/>}>
                  <Route path="prod" element={<Product/>}/>
                  <Route path="contact" element={<Contact/>}/>
              </Route>
          </Routes>
      </BrowserRouter>
    </>
  )
}

export default Rules;