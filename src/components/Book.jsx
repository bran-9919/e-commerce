import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Price from "./Price.jsx";
import Rating from "./Rating.jsx";

export default function Book({ book }) {
  const [img, setImg] = useState(null);

  // Preload the cover with new Image(); show skeletons until it is ready.
  useEffect(() => {
    let cancelled = false;
    let timer;

    const image = new Image();
    const finish = () => {
      timer = setTimeout(() => {
        if (!cancelled) setImg(image);
      }, 300);
    };
    image.onload = finish;
    // Never get stuck on the skeleton if a cover fails to load
    image.onerror = finish;
    image.src = book.url;
    if (image.complete) finish();

    return () => {
      cancelled = true;
      clearTimeout(timer);
      image.onload = null;
      image.onerror = null;
    };
  }, [book.url]);

  return (
    <div className="book">
      {img ? (
        <>
          <Link to={`/books/${book.id}`}>
            <figure className="book__img--wrapper">
              <img src={img.src} alt={book.title} className="book__img" />
            </figure>
          </Link>
          <div className="book__title">
            <Link to={`/books/${book.id}`} className="book__title--link">
              {book.title}
            </Link>
          </div>
          <Rating rating={book.rating} />
          <Price originalPrice={book.originalPrice} salePrice={book.salePrice} />
        </>
      ) : (
        <>
          <div className="book__img--skeleton"></div>
          <div className="skeleton book__title--skeleton"></div>
          <div className="skeleton book__rating--skeleton"></div>
          <div className="skeleton book__price--skeleton"></div>
        </>
      )}
    </div>
  );
}
