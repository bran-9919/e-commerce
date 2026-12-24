import { useState } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Nav from "./components/Nav.jsx";
import Footer from "./components/Footer.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";
import Home from "./pages/Home.jsx";
import Books from "./pages/Books.jsx";
import BookInfo from "./pages/BookInfo.jsx";
import Cart from "./pages/Cart.jsx";
import { books } from "./data.js";

function App() {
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
      prev.map((cartItem) =>
        cartItem.id === item.id ? { ...cartItem, quantity: +quantity } : cartItem
      )
    );
  }

  function removeItem(item) {
    setCart((prev) => prev.filter((cartItem) => cartItem.id !== item.id));
  }

  function numberOfItems() {
    let counter = 0;
    cart.forEach((item) => {
      counter += item.quantity;
    });
    return counter;
  }

  return (
    <Router basename={import.meta.env.BASE_URL}>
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
              <Cart
                cart={cart}
                changeQuantity={changeQuantity}
                removeItem={removeItem}
              />
            }
          />
          <Route path="*" element={<Home />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
