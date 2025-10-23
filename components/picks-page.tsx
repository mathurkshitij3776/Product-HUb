import React from 'react';
import type { Product } from '../App';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';

interface PicksPageProps {
  products: Product[];
  onProductClick: (product: Product) => void;
}

const ProductCard: React.FC<{ product: Product, onClick: () => void }> = ({ product, onClick }) => {
    const reviewCount = product.reviews.length;
    const avgRating = reviewCount > 0 
        ? (product.reviews.reduce((acc, r) => acc + r.rating, 0) / reviewCount).toFixed(1)
        : 'N/A';
    
    return (
        <Card 
            className="border-slate-800 bg-slate-900/50 flex flex-col hover:border-slate-700 transition-colors cursor-pointer"
            onClick={onClick}
        >
            <CardHeader className="flex flex-row items-start gap-4">
                <img src={product.logo_url} alt={`${product.name} logo`} className="w-16 h-16 rounded-lg object-cover border-2 border-slate-700" />
                <div className="flex-1">
                    <CardTitle className="text-xl font-bold">{product.name}</CardTitle>
                    <CardDescription className="line-clamp-2 mt-1">{product.description}</CardDescription>
                </div>
            </CardHeader>
            <CardContent className="flex-grow">
                 {/* Can add tags or other info here later */}
            </CardContent>
            <CardFooter className="flex justify-between items-center text-sm text-slate-400">
                <div>
                    <span>⭐ {avgRating}</span>
                    <span className="mx-2">·</span>
                    <span>{reviewCount} {reviewCount === 1 ? 'review' : 'reviews'}</span>
                </div>
                 <a href={product.website_url} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}>
                    <Button variant="ghost" size="sm">Visit</Button>
                </a>
            </CardFooter>
        </Card>
    );
};

const formatDateHeading = (dateString: string) => {
    const launchDate = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    
    // Reset time components for accurate date comparison
    launchDate.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);
    yesterday.setHours(0, 0, 0, 0);

    if (launchDate.getTime() === today.getTime()) {
        return 'Today';
    }
    if (launchDate.getTime() === yesterday.getTime()) {
        return 'Yesterday';
    }
    return new Intl.DateTimeFormat('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }).format(new Date(dateString));
};

export const PicksPage: React.FC<PicksPageProps> = ({ products, onProductClick }) => {
  const groupedProducts = products.reduce((acc, product) => {
    const date = product.launch_date;
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(product);
    return acc;
  }, {} as Record<string, Product[]>);

  const sortedDates = Object.keys(groupedProducts).sort((a, b) => new Date(b).getTime() - new Date(a).getTime());

  return (
    <div className="space-y-12">
      {sortedDates.map(date => (
        <section key={date}>
          <h2 className="text-2xl font-bold mb-6 border-b border-slate-800 pb-2">{formatDateHeading(date)}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {groupedProducts[date].map((product) => (
              <ProductCard key={product.id} product={product} onClick={() => onProductClick(product)} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};