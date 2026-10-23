
import { Link } from "react-router-dom";

function Navigation() {
  return (
    <nav className="site-nav" aria-label="Huvudmeny">
      <div className="inner nav-inner">
        <ul className="nav-list">
          <li>
            <Link to="/">Huvudsida</Link>
          </li>

          <li className="dropdown">
            <button
              type="button"
              className="dropdown-trigger"
              aria-label="Om oss"
            >
              Om oss ▾
            </button>

            <ul className="dropdown-menu">
              <li>
                <Link to="/historik">Historik</Link>
              </li>
              <li><a href="#kopa-valp">Köpa valp</a></li>
              <li><a href="#bruksomraden">Bruksområden</a></li>
            </ul>
          </li>

          <li>
            <Link to="/galleri">Galleri</Link>
          </li>

          <li>
            <Link to="/hundar">Våra hundar</Link>
          </li>

          <li>
            <a href="#kullar">Kullar</a>
          </li>

          <li>
            <Link to="/kontakt">Kontakt</Link>
          </li>
        </ul>

        <button
          className="menu-btn"
          type="button"
          aria-label="Meny"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
}

export default Navigation;
