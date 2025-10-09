import PageHeader from "@/components/common/PageHeader";
import ReviewCard from "@/components/cards/ReviewCard";
import { REVIEWS } from "@/lib/constants";

export default function ReviewsPage() {
  return (
    <div>
      <PageHeader
        title="Patient Testimonials"
        subtitle="Hear from the families we've had the privilege to care for."
      />
      <div className="container mx-auto px-4 py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {REVIEWS.map((review, index) => (
            <ReviewCard key={index} review={review} />
          ))}
        </div>
      </div>
    </div>
  );
}
