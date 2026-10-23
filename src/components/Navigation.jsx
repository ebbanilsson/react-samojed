function Navigation() {
  return (
    <nav className="site-nav" aria-label="Huvudmeny">
      <div className="inner nav-inner">
        <ul className="nav-list">
          <li><a href="/">Huvudsida</a></li>

          <li className="dropdown">
            <a href="#om-oss">Om oss ▾</a>

            <ul className="dropdown-menu">
              <li><a href="/historik">Historik</a></li>
              <li><a href="#kopa-valp">Köpa valp</a></li>
              <li><a href="#bruksomraden">Bruksområden</a></li>
            </ul>
          </li>

          <li><a href="/galleri">Galleri</a></li>
          <li><a href="/hundar">Våra hundar</a></li>
          <li><a href="#kullar">Kullar</a></li>
          <li><a href="/kontakt">Kontakt</a></li>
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