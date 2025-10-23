import React from 'react';
import type { Product, User, Review } from '../App';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { ReviewList } from './review-list';
import { SubmitReviewForm } from './submit-review-form';
import { ReportDialog } from './report-dialog';

interface ProductDetailPageProps {
  product: Product;
  user: User | null;
  onBack: () => void;
  onReviewSubmitted: () => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ product, user, onBack, onReviewSubmitted }) => {
  const reviewCount = product.reviews.length;
  const avgRating = reviewCount > 0 
      ? (product.reviews.reduce((acc, r) => acc + r.rating, 0) / reviewCount).toFixed(1)
      : 'N/A';
  
  return (
    <div className="space-y-8">
      <div>
        <Button variant="ghost" onClick={onBack}>&larr; Back to all picks</Button>
      </div>
      
      <Card className="border-slate-800 bg-slate-900/50">
        <CardHeader className="flex flex-col md:flex-row items-start gap-6">
          <img src={product.logo_url} alt={`${product.name} logo`} className="w-24 h-24 rounded-lg object-cover border-2 border-slate-700" />
          <div className="flex-1">
            <div className="flex justify-between items-start">
              <div>
                <CardTitle className="text-3xl font-bold">{product.name}</CardTitle>
                <CardDescription className="text-base mt-2">{product.description}</CardDescription>
              </div>
              <a href={product.website_url} target="_blank" rel="noopener noreferrer">
                <Button>Visit Website</Button>
              </a>
            </div>
          </div>
        </CardHeader>
        <CardFooter className="text-sm text-slate-400 border-t border-slate-800 pt-4 flex justify-between items-center">
           <div>
              <span>⭐ {avgRating}</span>
              <span className="mx-2">·</span>
              <span>{reviewCount} {reviewCount === 1 ? 'review' : 'reviews'}</span>
          </div>
          {user && (
            <ReportDialog
                product={product}
                trigger={<Button variant="ghost" size="sm" className="text-xs text-slate-500 hover:text-red-500">Report this product</Button>}
             />
          )}
        </CardFooter>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
            <ReviewList reviews={product.reviews} />
        </div>
        <div>
            <SubmitReviewForm 
              product={product} 
              user={user} 
              onReviewSubmitted={onReviewSubmitted}
            />
        </div>
      </div>
    </div>
  );
};