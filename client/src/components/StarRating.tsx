import { Star } from "lucide-react";
import { useState } from "react";

interface StarRatingProps {
  rating: number;
  onRatingChange: (rating: number) => void;
  titleColor: string;
}

export default function StarRating({ rating, onRatingChange, titleColor }: StarRatingProps) {
  const [hover, setHover] = useState(0);

  return (
    <div className="flex flex-col items-center gap-4 p-6 md:p-8 rounded-2xl bg-card">
      <h3 className="text-xl md:text-2xl font-display font-bold" style={{ color: titleColor }}>
        O que você achou dessa história?
      </h3>
      <div className="flex gap-2" data-testid="rating-stars">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            onClick={() => {
              onRatingChange(star);
              console.log(`Rated ${star} stars`);
            }}
            onMouseEnter={() => setHover(star)}
            onMouseLeave={() => setHover(0)}
            data-testid={`button-star-${star}`}
            className="transition-transform hover:scale-110 active:scale-95"
          >
            <Star
              className={`w-10 h-10 md:w-12 md:h-12 transition-colors ${
                star <= (hover || rating)
                  ? "fill-yellow-400 text-yellow-400"
                  : "text-muted-foreground"
              }`}
            />
          </button>
        ))}
      </div>
      {rating > 0 && (
        <p className="text-lg text-primary font-semibold animate-in fade-in" data-testid="text-rating-thanks">
          Obrigado pela sua avaliação! ⭐
        </p>
      )}
    </div>
  );
}
