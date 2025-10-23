

import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Textarea } from './ui/textarea';
import { StarRating } from './star-rating';
import { submitReview } from '../lib/actions/reviews'; // We'll create this action
// FIX: The error "is not a module" typically happens when the target file is empty or malformed.
// With App.tsx now having valid content, this import should work.
import type { User, Product } from '../App';

interface SubmitReviewFormProps {
    product: Product;
    user: User | null;
    onReviewSubmitted: () => void; // Callback to refresh reviews list
}

export const SubmitReviewForm: React.FC<SubmitReviewFormProps> = ({ product, user, onReviewSubmitted }) => {
  const [rating, setRating] = useState(0);
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) {
      alert("Please select a rating.");
      return;
    }
    if (!user) {
        alert("You must be logged in to submit a review.");
        return;
    }

    setIsSubmitting(true);
    
    // Simulate calling the server action
    const result = await submitReview({
      rating,
      content,
      product_id: product.id,
    }, user.id);

    alert(result.message);

    if (result.success) {
      setRating(0);
      setContent('');
      onReviewSubmitted(); // Trigger parent component to refetch/update
    }

    setIsSubmitting(false);
  };

  if (!user) {
    return (
        <Card className="border-slate-800 bg-slate-900/50 text-center">
            <CardHeader>
                <CardTitle>Write a Review</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-slate-400">Please log in to share your thoughts on {product.name}.</p>
            </CardContent>
        </Card>
    )
  }

  return (
    <Card className="border-slate-800 bg-slate-900/50">
      <CardHeader>
        <CardTitle>Write a Review for {product.name}</CardTitle>
        <CardDescription>Share your experience with the community.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Your Rating</label>
            <StarRating rating={rating} onRatingChange={setRating} />
          </div>
          <div className="space-y-2">
             <label htmlFor="review-content" className="text-sm font-medium">Your Review</label>
            <Textarea
              id="review-content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder={`What did you like or dislike about ${product.name}?`}
              rows={4}
            />
          </div>
          <Button type="submit" disabled={isSubmitting} className="w-full">
            {isSubmitting ? 'Submitting...' : 'Submit Review'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};
