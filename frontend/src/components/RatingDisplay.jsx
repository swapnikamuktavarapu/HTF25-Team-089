import { FaStar, FaStarHalfAlt } from 'react-icons/fa';

const RatingDisplay = ({ rating, totalRatings, size = 'text-sm', showDetails = false, aspects = null }) => {
  const filledStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - filledStars - (hasHalfStar ? 1 : 0);

  const getRatingColor = (rating) => {
    if (rating >= 4.5) return 'text-green-500';
    if (rating >= 3.5) return 'text-blue-500';
    if (rating >= 2.5) return 'text-yellow-500';
    if (rating >= 1.5) return 'text-orange-500';
    return 'text-red-500';
  };

  const getRatingText = (rating) => {
    if (rating >= 4.5) return 'Excellent';
    if (rating >= 3.5) return 'Very Good';
    if (rating >= 2.5) return 'Good';
    if (rating >= 1.5) return 'Fair';
    return 'Poor';
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center space-x-2">
        <div className="flex">
          {[...Array(filledStars)].map((_, i) => (
            <FaStar key={`filled-${i}`} className={`${size} text-yellow-400`} />
          ))}
          {hasHalfStar && (
            <FaStarHalfAlt className={`${size} text-yellow-400`} />
          )}
          {[...Array(emptyStars)].map((_, i) => (
            <FaStar key={`empty-${i}`} className={`${size} text-gray-300`} />
          ))}
        </div>
        <span className={`${size} font-semibold ${getRatingColor(rating)}`}>
          {rating.toFixed(1)}
        </span>
        {totalRatings > 0 && (
          <span className={`${size} text-gray-500`}>
            ({totalRatings} {totalRatings === 1 ? 'review' : 'reviews'})
          </span>
        )}
      </div>
      
      {showDetails && (
        <div className="space-y-1">
          <p className={`text-xs font-medium ${getRatingColor(rating)}`}>
            {getRatingText(rating)}
          </p>
          
          {aspects && (
            <div className="grid grid-cols-2 gap-2 text-xs">
              {Object.entries(aspects).map(([key, value]) => (
                <div key={key} className="flex justify-between">
                  <span className="text-gray-600 capitalize">
                    {key.replace(/([A-Z])/g, ' $1').trim()}:
                  </span>
                  <span className="font-medium">{value.toFixed(1)}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default RatingDisplay;

