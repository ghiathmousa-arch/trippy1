import { NavLink } from "react-router-dom";
import "./NavBar.css";

const NavBar = ({ title, items, btn }) => {
  return (
    <nav>
      <h1>{title}</h1>
      <div className="divNav">
        <ul>
          {items?.map((item, index) => {
            return (
              <li key={index}>
                {item?.icon}
                <NavLink
                  to={item.path}
                  className={({ isActive }) => (isActive ? "active" : "")}
                >
                  <span>{item?.content}</span>
                </NavLink>
              </li>
            );
          })}
        </ul>
        <button>{btn}</button>
      </div>
    </nav>
  );
};

export default NavBar;
