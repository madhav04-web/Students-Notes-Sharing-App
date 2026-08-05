import React, { useState } from 'react';
import { Star } from 'lucide-react';

export default function RatingWidget({ currentRating, ratingCount, onRate }) {
  const [hoverRating, setHoverRating] = useState(0);
  const [userRating, setUserRating] = useState(0);
  const [hasRated, setHasRated] = useState(false);

  const handleSelectStar = (rating) => {
    setUserRating(rating);
    setHasRated(true);
    if (onRate) onRate(rating);
  };

  return (
    <div className="rating-widget">
      <div className="rating-score-badge">
        <span className="big-rating">{currentRating}</span>
        <div className="stars-column">
          <div className="stars-row">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                size={18}
                className={`star-icon ${
                  (hoverRating || userRating || Math.round(currentRating)) >= star 
                    ? 'filled' 
                    : ''
                }`}
                onMouseEnter={() => !hasRated && setHoverRating(star)}
                onMouseLeave={() => !hasRated && setHoverRating(0)}
                onClick={() => handleSelectStar(star)}
              />
            ))}
          </div>
          <span className="rating-count-text">Based on {ratingCount} student ratings</span>
        </div>
      </div>
      {hasRated && (
        <span className="rated-success-tag">✓ Thanks for rating ({userRating} Stars)!</span>
      )}
    </div>
  );
}
