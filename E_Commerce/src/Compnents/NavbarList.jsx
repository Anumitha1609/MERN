function NavbarList({ cartCount }) {
  return (
    <nav className="navbar">
      <h2>🛍️ T-Shirt Store</h2>
      <p>Cart: {cartCount}</p>
    </nav>
  );
}

export default NavbarList;
