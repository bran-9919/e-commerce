import { Link } from "react-router-dom";
import { bookPrice } from "../data.js";

export default function Cart({ cart, changeQuantity, removeItem }) {
  const total = () =>
    cart.reduce((sum, item) => sum + bookPrice(item) * item.quantity, 0);

  return (
    <div id="books__body">
      <main id="books__main">
        <div className="books__container">
          <div className="row">
            <div className="book__selected--top">
              <h2 className="cart__title">Cart</h2>
            </div>
            <div className="cart">
              <div className="cart__header">
                <span className="cart__book">Book</span>
                <span className="cart__quantity">Quantity</span>
                <span className="cart__total">Price</span>
              </div>
              <div className="cart__body">
                {cart.map((item) => (
                  <div className="cart__item" key={item.id}>
                    <div className="cart__book">
                      <img src={item.url} className="cart__book--img" alt={item.title} />
                      <div className="cart__book--info">
                        <span className="cart__book--title">{item.title}</span>
                        <span className="cart__book--price">
                          ${bookPrice(item).toFixed(2)}
                        </span>
                        <button
                          className="cart__book--remove"
                          onClick={() => removeItem(item)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                    <div className="cart__quantity">
                      <input
                        type="number"
                        min={0}
                        max={99}
                        className="cart__input"
                        value={item.quantity}
                        onChange={(event) => changeQuantity(item, event.target.value)}
                        aria-label={`Quantity of ${item.title}`}
                      />
                    </div>
                    <div className="cart__total">
                      ${(bookPrice(item) * item.quantity).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>
              {cart.length === 0 && (
                <div className="cart__empty">
                  <img src="/assets/empty_cart.svg" alt="" className="cart__empty--img" />
                  <h2>You don't have any books in your cart!</h2>
                  <Link to="/books">
                    <button className="btn">Browse books</button>
                  </Link>
                </div>
              )}
            </div>
            {cart.length > 0 && (
              <div className="total">
                <div className="total__item total__sub-total">
                  <span>Subtotal</span>
                  <span>${(total() * 0.9).toFixed(2)}</span>
                </div>
                <div className="total__item total__tax">
                  <span>Tax</span>
                  <span>${(total() * 0.1).toFixed(2)}</span>
                </div>
                <div className="total__item total__price">
                  <span>Total</span>
                  <span>${total().toFixed(2)}</span>
                </div>
                <button
                  className="btn btn__checkout no-cursor"
                  onClick={() => alert("Haven't got around to doing this :(")}
                >
                  Proceed to checkout
                </button>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
