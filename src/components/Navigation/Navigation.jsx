import { NavLink } from 'react-router-dom'; 
import './Navigation.css';

function Navigation() {
  return (
    <nav className="navigation">
      <ul className="navigation__list">
        <li className="navigation__item">
          <NavLink to="/" className="navigation__link">
            Home
          </NavLink>
        </li>

        <li className="navigation__item">
          <NavLink to="/about" className="navigation__link">
            About
          </NavLink>
        </li>

        <li className="navigation__item">
          <a
            href="https://openweathermap.org"
            className="navigation__link"
            target="_blank"
            rel="noreferrer"
          >
            OpenWeather
          </a>
        </li>
      </ul>
    </nav>
  );
}

export default Navigation;
