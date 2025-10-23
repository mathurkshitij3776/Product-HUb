

import React from 'react';
// FIX: The error "is not a module" typically happens when the target file is empty or malformed.
// With App.tsx now having valid content, this import should work.
import type { Review } from '../App';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { StarRating } from './star-rating';

interface ReviewListProps {
  reviews: Review[];
}

const getInitials = (name?: string) => {
    if (!name) return 'U';
    const names = name.split(' ');
    if (names.length > 1) {
        return `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
}

const timeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    let interval = seconds / 31536000;
    if (interval > 1) {
        return Math.floor(interval) + " years ago";
    }
    interval = seconds / 2592000;
    if (interval > 1) {
        return Math.floor(interval) + " months ago";
    }
    interval = seconds / 86400;
    if (interval > 1) {
        return Math.floor(interval) + " days ago";
    }
    interval = seconds / 3600;
    if (interval > 1) {
        return Math.floor(interval) + " hours ago";
    }
    interval = seconds / 60;
    if (interval > 1) {
        return Math.floor(interval) + " minutes ago";
    }
    return Math.floor(seconds) + " seconds ago";
}

export const ReviewList: React.FC<ReviewListProps> = ({ reviews }) => {
  if (!reviews || reviews.length === 0) {
    return (
      <div className="text-center py-8 text-slate-500">
        <p>No reviews yet.</p>
        <p>Be the first one to share your thoughts!</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold">Reviews</h3>
      {reviews.map((review) => (
        <Card key={review.id} className="border-slate-800 bg-slate-900/50">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
              <div className="flex items-center gap-4">
                <Avatar>
                    <AvatarImage src={review.user.avatar_url} alt={review.user.full_name} />
                    <AvatarFallback>{getInitials(review.user.full_name)}</AvatarFallback>
                </Avatar>
                <div>
                    <CardTitle className="text-base font-medium text-white">{review.user.full_name}</CardTitle>
                    <p className="text-xs text-slate-400">{timeAgo(review.created_at)}</p>
                </div>
              </div>
            <StarRating rating={review.rating} readOnly={true} />
          </CardHeader>
          <CardContent>
            <p className="text-slate-300">{review.content}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};
