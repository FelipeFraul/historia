import { Card } from "@/components/ui/card";
import { Quote, BookOpen } from "lucide-react";
import StarRating from "./StarRating";

interface StoryHeaderProps {
  theme: string;
  genre: string;
  subject: string;
  storyExcerpt: string;
  rating: number;
  onRatingChange: (rating: number) => void;
  titleColor: string;
}

export default function StoryHeader({
  theme,
  genre,
  subject,
  storyExcerpt,
  rating,
  onRatingChange,
  titleColor,
}: StoryHeaderProps) {
  return (
    <Card className="p-6 md:p-8 space-y-6" data-testid="card-story-header">
      {/* Title and Rating */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-start gap-3 mb-2">
            <Quote className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
            <h1
              className="text-3xl md:text-4xl font-bold"
              style={{ color: titleColor }}
              data-testid="text-story-title"
            >
              {theme}
            </h1>
          </div>
          <p className="text-base text-muted-foreground ml-11" data-testid="text-genre-subject">
            {genre} – {subject}
          </p>
        </div>
        
        <div className="sm:ml-4">
          <StarRating
            rating={rating}
            onRatingChange={onRatingChange}
            titleColor={titleColor}
          />
        </div>
      </div>

      {/* Story Excerpt */}
      <div className="ml-11">
        <blockquote className="text-lg md:text-xl italic text-foreground border-l-4 border-primary pl-4 py-2">
          {storyExcerpt}
        </blockquote>
      </div>
    </Card>
  );
}
