import { useState } from "react";
import StarRating from "../StarRating";

export default function StarRatingExample() {
  const [rating, setRating] = useState(0);

  return (
    <div className="p-6">
      <StarRating rating={rating} onRatingChange={setRating} />
    </div>
  );
}
