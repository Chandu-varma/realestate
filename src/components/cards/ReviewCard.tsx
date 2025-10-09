import { Star } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import type { Review } from "@/lib/types";

type ReviewCardProps = {
  review: Review;
};

export default function ReviewCard({ review }: ReviewCardProps) {
  return (
    <Card className="flex flex-col h-full">
      <CardHeader>
        <div className="flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`h-5 w-5 ${i < review.rating ? "text-yellow-400 fill-yellow-400" : "text-muted-foreground"}`}
            />
          ))}
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="italic text-muted-foreground">"{review.quote}"</p>
      </CardContent>
      <CardFooter>
        <p className="font-bold text-foreground">{review.name}</p>
      </CardFooter>
    </Card>
  );
}
