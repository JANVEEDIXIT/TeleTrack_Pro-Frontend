import logo from "../../images/logo.png";
import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <nav className="sidebar-nav">
        <img
          className="logo-img"
          src={logo}
          alt="Logo"
          height="70px"
          width="230px"
        />
        <ul className="sb-nav-list">
          <li>
            <NavLink className="sb-nav-item" to={"/"}>
              Dashboard
            </NavLink>
          </li>
          <li>
            <NavLink className="sb-nav-item" to={"/countries"}>
              Countries
            </NavLink>
          </li>
          <li>
            <NavLink className="sb-nav-item" to={"/districts"}>
              Districts
            </NavLink>
          </li>
          <li>
            <NavLink className="sb-nav-item" to={"/muncipalities"}>
              Muncipalities
            </NavLink>
          </li>
        </ul>
      </nav>
    </div>
  );
}
