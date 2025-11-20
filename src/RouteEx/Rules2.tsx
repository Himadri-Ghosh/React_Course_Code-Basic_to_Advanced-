import React from "react";
import { BrowserRouter,Routes,Route } from "react-router-dom";
import Details from "./Details";
import Profile from "./Profile";


const Rules2 = () =>{

  return(
    <>
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Details/>}/>
                <Route path="/profile/:id" element={<Profile/>}/>

            </Routes>

        </BrowserRouter>
    </>
  )
}
export default Rules2;