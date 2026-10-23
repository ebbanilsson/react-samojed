function Header() {
  return (
    <div className="topbar">
      <div className="inner">

        <a className="logo-link" href="/">
          <img
            className="logo"
            src="/img/tecknad_samojed.png"
            alt="Samojed"
          />
        </a>

        <div className="brand">
          <h1 className="site-title">
            <span className="title-top">Zyklonens</span>
            <span className="title-bottom">Samojedkennel</span>
          </h1>
        </div>

        <form
          className="site-search"
          onSubmit={(event) => event.preventDefault()}
        >
          <button
            className="search-pill"
            type="button"
            aria-label="Sök"
          >
            <span className="search-text">Sök</span>
            <span className="search-icon" aria-hidden="true">
              🔍
            </span>
          </button>
        </form>

      </div>
    </div>
  );
}

export default Header;