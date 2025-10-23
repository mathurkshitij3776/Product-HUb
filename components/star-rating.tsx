
import React from 'react';
import { cn } from '../lib/utils';

interface StarRatingProps {
  rating: number;
  onRatingChange?: (rating: number) => void;
  readOnly?: boolean;
  className?: string;
  starClassName?: string;
}

export const StarRating: React.FC<StarRatingProps> = ({
  rating,
  onRatingChange,
  readOnly = false,
  className,
  starClassName
}) => {
  const stars = [1, 2, 3, 4, 5];
  const [hoverRating, setHoverRating] = React.useState(0);

  const handleStarClick = (star: number) => {
    if (onRatingChange && !readOnly) {
      onRatingChange(star);
    }
  };

  const handleMouseEnter = (star: number) => {
    if (!readOnly) {
      setHoverRating(star);
    }
  };

  const handleMouseLeave = () => {
    if (!readOnly) {
      setHoverRating(0);
    }
  };

  return (
    <div className={cn("flex items-center gap-1", className)}>
      {stars.map((star) => (
        <svg
          key={star}
          onClick={() => handleStarClick(star)}
          onMouseEnter={() => handleMouseEnter(star)}
          onMouseLeave={handleMouseLeave}
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={cn(
            "cursor-pointer transition-colors",
            (hoverRating >= star || rating >= star)
              ? "text-yellow-400 fill-yellow-400"
              : "text-slate-600",
            readOnly && "cursor-default",
            starClassName
          )}
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
        </svg>
      ))}
    </div>
  );
};
