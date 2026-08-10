type RatingProps = {
  rating: number;
  reviewCount: number;
};

export function Rating({ rating, reviewCount }: RatingProps) {
  return (
    <span className="rating" aria-label={`${rating} out of 5 from ${reviewCount} reviews`}>
      <span aria-hidden="true">★</span>
      <strong>{rating.toFixed(1)}</strong>
      <span className="rating__count">({reviewCount})</span>
    </span>
  );
}
