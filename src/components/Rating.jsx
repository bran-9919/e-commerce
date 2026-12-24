import Icon from "./Icons.jsx";

export default function Rating({ rating }) {
  const stars = [];
  for (let i = 0; i < Math.floor(rating); i++) {
    stars.push(<Icon icon="star" key={i} />);
  }
  if (!Number.isInteger(rating)) {
    stars.push(<Icon icon="star-half-alt" key="half" />);
  }
  return (
    <div className="book__ratings" aria-label={`${rating} out of 5 stars`}>
      {stars}
    </div>
  );
}
