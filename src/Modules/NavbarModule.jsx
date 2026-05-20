import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import Cookies from "js-cookie";
import { useNavigate, Link } from "react-router-dom";
import logo from "../Assets/logo.png";
import { NavLink } from "react-router-dom";
import "./CustomStyles.css";

const NavbarModule = () => {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.clear();

    const tokenKey = process.env.REACT_APP_VIVA_TOKEN_KEY || "auth_token";

    Cookies.remove(tokenKey);

    navigate("/login", { replace: true });
  };
  return (
    <Navbar expand='lg' fixed='top' className='bg-body-tertiary shadow-sm'>
      <Container>
        <Navbar.Brand>
          <img src={logo} alt='logo' className='logo' />
        </Navbar.Brand>

        <Nav className='ms-auto align-items-center gap-4'>
          <Nav.Link
            as={NavLink}
            to='/dashboard'
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Home
          </Nav.Link>
          <Nav.Link
            as={NavLink}
            to='/upcoming-streams'
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Upcoming Streams
          </Nav.Link>
          <Nav.Link
            as={NavLink}
            to='/library'
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Library
          </Nav.Link>
          <Nav.Link
            as={NavLink}
            to='/profile'
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Profile
          </Nav.Link>

          {/* <div className='profile-avatar'>DS</div> */}
          <Nav.Link
            href='#'
            onClick={(e) => {
              e.preventDefault();
              handleLogout();
            }}
          >
            Logout
          </Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
};

export default NavbarModule;
