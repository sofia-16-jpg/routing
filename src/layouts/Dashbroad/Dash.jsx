import React from "react";
import { Outlet, Link } from "react-router-dom";

const Dash = () => {
  return (
    <div>
      <ul>
        <li>
          <Link to="/dash/profil">profile</Link>
          {""}
        </li>
        <li>
          <Link to="/dash/setting">settings</Link>
        </li>
      </ul>
      <Outlet />
    </div>
  );
};

export default Dash;
