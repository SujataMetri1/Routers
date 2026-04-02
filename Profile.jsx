import React from 'react'
import { useParams, Outlet, Link } from "react-router-dom";

function Profile() {
     const { username } = useParams();
  


  return (
    <div>
         <div>
      <h2>Profile: {username}</h2>

      <Link to="details">View Details</Link>

      <Outlet />
    </div>
    </div>
  );
}

export default Profile