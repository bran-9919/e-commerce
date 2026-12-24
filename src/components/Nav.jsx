import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Icon from "./Icons.jsx";

export default function Nav({ numberOfItems }) {
  const [menuOpen, setMenuOpen] = useState(false);

  function openMenu() {
    setMenuOpen(true);
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.classList.toggle("menu--open", menuOpen);
    return () => document.body.classList.remove("menu--open");
  }, [menuOpen]);

  return (
    <nav>
      <div className="nav__container">
        <Link to="/">
          <img src="/assets/Library.svg" alt="Library" className="logo" />
        </Link>
        <ul className="nav__links">
          <li className="nav__list">
            <Link to="/" className="nav__link">Home</Link>
          </li>
          <li className="nav__list">
            <Link to="/books" className="nav__link">Books</Link>
          </li>
          <button className="btn__menu" onClick={openMenu} aria-label="Open menu">
            <Icon icon="bars" />
          </button>
          <li className="nav__icon">
            <Link to="/cart" className="nav__link" aria-label="Cart">
              <Icon icon="shopping-cart" />
            </Link>
            {numberOfItems > 0 && (
              <span className="cart__length">{numberOfItems}</span>
            )}
          </li>
        </ul>
        <div className="menu__backdrop">
          <button
            className="btn__menu btn__menu--close"
            onClick={closeMenu}
            aria-label="Close menu"
          >
            <Icon icon="times" />
          </button>
          <ul className="menu__links">
            <li className="menu__list">
              <Link to="/" className="menu__link" onClick={closeMenu}>Home</Link>
            </li>
            <li className="menu__list">
              <Link to="/books" className="menu__link" onClick={closeMenu}>Books</Link>
            </li>
            <li className="menu__list">
              <Link to="/cart" className="menu__link" onClick={closeMenu}>Cart</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
