
function Navbar() {
  return (
    <nav className="navbar">

      <h2 className="logo">Horizon Courts</h2>

      <div className="navLinks">
        <a href="#about">About Us</a>
        <a href="#services">Services</a>
        <a href="#coaches">Coaches</a>
        <a href="#events">Events</a>
        <a href="#contacts">Contacts</a>
      </div>

      <button className="bookButton">
        Book now ↗
      </button>

    </nav>
  );
}

export default Navbar;
