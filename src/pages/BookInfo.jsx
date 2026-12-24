import { Link, useParams } from "react-router-dom";
import Book from "../components/Book.jsx";
import Icon from "../components/Icons.jsx";
import Price from "../components/Price.jsx";
import Rating from "../components/Rating.jsx";

export default function BookInfo({ books, addToCart, cart }) {
  const { id } = useParams();
  const book = books.find((b) => +b.id === +id);

  if (!book) {
    return (
      <div id="books__body">
        <main id="books__main">
          <div className="books__container">
            <div className="row row__column">
              <h2>Sorry, we couldn't find that book.</h2>
              <Link to="/books">
                <button className="btn">Browse books</button>
              </Link>
            </div>
          </div>
        </main>
      </div>
    );
  }

  const bookExistsInCart = cart.some((item) => item.id === book.id);

  return (
    <div id="books__body">
      <main id="books__main">
        <div className="books__container">
          <div className="row">
            <div className="book__selected--top">
              <Link to="/books" className="book__link" aria-label="Back to books">
                <Icon icon="arrow-left" />
              </Link>
              <Link to="/books" className="book__link">
                <h2 className="book__selected--title--top">Books</h2>
              </Link>
            </div>
            <div className="book__selected">
              <figure className="book__selected--figure">
                <img src={book.url} alt={book.title} className="book__selected--img" />
              </figure>
              <div className="book__selected--description">
                <h2 className="book__selected--title">{book.title}</h2>
                <Rating rating={book.rating} />
                <div className="book__selected--price">
                  <Price originalPrice={book.originalPrice} salePrice={book.salePrice} />
                </div>
                <div className="book__summary">
                  <h3 className="book__summary--title">Summary</h3>
                  <p className="book__summary--para">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Perferendis nisi culpa totam. Laudantium iusto praesentium
                    tempora consequatur repellat aperiam, minima nulla, omnis ex
                    ipsa architecto magnam, qui eligendi sit deleniti?
                  </p>
                  <p className="book__summary--para">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Perferendis nisi culpa totam. Laudantium iusto praesentium
                    tempora consequatur repellat aperiam, minima nulla, omnis ex
                    ipsa architecto magnam, qui eligendi sit deleniti?
                  </p>
                </div>
                {bookExistsInCart ? (
                  <Link to="/cart" className="book__link">
                    <button className="btn">Checkout</button>
                  </Link>
                ) : (
                  <button className="btn" onClick={() => addToCart(book)}>
                    Add to Cart
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
        <div className="books__container">
          <div className="row">
            <div className="book__selected--top">
              <h2 className="book__selected--title--top">Recommended Books</h2>
            </div>
            <div className="books">
              {books
                .filter((b) => b.rating === 5 && +b.id !== +id)
                .slice(0, 4)
                .map((b) => (
                  <Book book={b} key={b.id} />
                ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
