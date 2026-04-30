function Header() {
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary mb-3">
      <div className="container-fluid">

        <a className="navbar-brand" href="#">Navbar</a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <a className="nav-link active" href="#">Home</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">Link</a>
            </li>
          </ul>

          <form className="d-flex">
            <input className="form-control me-2" placeholder="Search" />
            <button className="btn btn-outline-success">Search</button>
          </form>
        </div>

      </div>
    </nav>
  );
}

export default Header;