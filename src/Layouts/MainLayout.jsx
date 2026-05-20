import { NavLink, Outlet, useLocation } from "react-router-dom";
import NavbarModule from "../Modules/NavbarModule";
// import logo from "../Assets/logo.png";
// import "../Modules/CustomStyles";

const Layout = () => {
  return (
    <div className='webpage'>
      <NavbarModule />
      <div className='content'>
        <Outlet />
      </div>
    </div>
  );
};

export default Layout;
