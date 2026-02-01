interface ReviewSummaryProps {
  rating: number;
  numReviews: number;
}

const ReviewSummary: React.FC<ReviewSummaryProps> = ({ rating, numReviews }) => {
  return (
    <div className="flex items-center space-x-2">
      <div className="flex">
        {[1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            className={`text-sm ${
              star <= rating ? 'text-yellow-500' : 'text-gray-300'
            }`}
          >
            ★
          </span>
        ))}
      </div>
      <span className="text-sm text-gray-600">
        {rating.toFixed(1)} ({numReviews} reviews)
      </span>
    </div>
  );
};

export default ReviewSummary;