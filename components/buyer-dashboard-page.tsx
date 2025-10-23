import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import type { User, Product, Subscription } from '../App';

type Page = 'picks' | 'product-detail' | 'submit-product' | 'deals' | 'admin' | 'login' | 'buyer-dashboard' | 'company-profile';


interface BuyerDashboardPageProps {
  user: User;
  subscriptions: Subscription[];
  products: Product[];
  onNavigate: (page: Page) => void;
}

const calculateTimeLeft = (expiresAt: string) => {
    const now = new Date();
    const expiryDate = new Date(expiresAt);
    const diffTime = expiryDate.getTime() - now.getTime();
    
    if (diffTime <= 0) {
        return <span className="text-red-500">Expired</span>;
    }

    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays <= 1) {
        const diffHours = Math.ceil(diffTime / (1000 * 60 * 60));
        return <span className="text-yellow-500">Expires in {diffHours} hours</span>;
    }
    
    return <span className="text-emerald-400">{diffDays} days left</span>;
};

export const BuyerDashboardPage: React.FC<BuyerDashboardPageProps> = ({ user, subscriptions, products, onNavigate }) => {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-bold">My Dashboard</h1>
        <p className="text-slate-400 mt-2">Manage your product subscriptions.</p>
      </div>

      {subscriptions.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {subscriptions.map((sub) => {
            const product = products.find(p => p.id === sub.product_id);
            if (!product) return null;

            return (
              <Card key={sub.id} className="border-slate-800 bg-slate-900/50">
                <CardHeader className="flex flex-row items-center gap-4">
                  <img src={product.logo_url} alt={`${product.name} logo`} className="w-12 h-12 rounded-lg object-cover border-2 border-slate-700" />
                  <div>
                    <CardTitle className="text-xl">{product.name}</CardTitle>
                    <CardDescription>{calculateTimeLeft(sub.expires_at)}</CardDescription>
                  </div>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" className="w-full">Manage Subscription</Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-16 border-2 border-dashed border-slate-800 rounded-lg">
          <h3 className="text-2xl font-semibold">No Subscriptions Yet</h3>
          <p className="text-slate-500 mt-2">Your purchased products will appear here.</p>
          <Button onClick={() => onNavigate('picks')} className="mt-4">Explore Products</Button>
        </div>
      )}
    </div>
  );
};