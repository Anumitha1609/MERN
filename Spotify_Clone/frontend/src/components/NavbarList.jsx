import "./NavbarList.css";

function NavbarList() {
  return (
    <div className="navbar">
      <h2 className="logo">Spotify</h2>

      <ul className="nav-links">
        <li>🏠 Home</li>
        <li>🔍 Search</li>
        <li>🎵 Your Library</li>
      </ul>
    </div>
  );
}

export default NavbarList;
