import { useState } from "react";
import { Route, Routes } from "react-router-dom";
import Nav from "./components/Nav.jsx";
import Footer from "./components/Footer.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";
import Home from "./pages/Home.jsx";
import Books from "./pages/Books.jsx";
import BookInfo from "./pages/BookInfo.jsx";
import Cart from "./pages/Cart.jsx";
import { books } from "./data.js";

export default function App() {
  const [cart, setCart] = useState([]);

  function addToCart(book) {
    setCart((prev) =>
      prev.some((item) => item.id === book.id)
        ? prev
        : [...prev, { ...book, quantity: 1 }]
    );
  }

  function changeQuantity(item, quantity) {
    setCart((prev) =>
      prev.map((b) =>
        b.id === item.id
          ? { ...b, quantity: Math.max(0, Math.min(99, +quantity || 0)) }
          : b
      )
    );
  }

  function removeItem(item) {
    setCart((prev) => prev.filter((b) => b.id !== item.id));
  }

  const numberOfItems = () => cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="App">
      <ScrollToTop />
      <Nav numberOfItems={numberOfItems()} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/books" element={<Books books={books} />} />
        <Route
          path="/books/:id"
          element={<BookInfo books={books} addToCart={addToCart} cart={cart} />}
        />
        <Route
          path="/cart"
          element={
            <Cart cart={cart} changeQuantity={changeQuantity} removeItem={removeItem} />
          }
        />
        <Route path="*" element={<Home />} />
      </Routes>
      <Footer />
    </div>
  );
}
