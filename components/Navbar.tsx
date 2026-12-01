export default function Navbar() {
  return (
    <nav className="navbar">
      <a href="/" className="nav-logo">
        <span>94</span>
        <small>EQUESTRIAN</small>
      </a>

      <div className="nav-links">
  <a href="/">HOME</a>
  <a href="/#about">ABOUT</a>
  <a href="/#training">TRAINING</a>
  <a href="/#horses">OUR HORSES</a>
  <a href="/#contact">CONTACT</a>
</div>

      <a href="/#booking" className="nav-contact">
        GET IN TOUCH <span>↗</span>
      </a>
    </nav>
  );
}