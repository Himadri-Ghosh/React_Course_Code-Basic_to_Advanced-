import React from "react";
import { useParams } from "react-router-dom";


const Profile = () =>{

  const {id} = useParams();
  
  const userList = JSON.parse(localStorage.getItem('userList') || '[]');
  let result = userList[parseInt(id || '0')]

  return (
    <>
      <h3>Profile Details : </h3>
      <ul>
        <li>Name : {result.nm}</li>
        <li>Dept : {result.dp}</li>
      </ul>
    </>
  )

}

export default Profile;