import React from 'react';
import type { Deal, Product } from '../App';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';

interface DealsPageProps {
    deals: Deal[];
    products: Product[];
}

export const DealsPage: React.FC<DealsPageProps> = ({ deals, products }) => {
    const getProductForDeal = (deal: Deal): Product | undefined => {
        return products.find(p => p.id === deal.product_id);
    }
    
    return (
        <div>
            <div className="mb-8">
                <h1 className="text-4xl font-bold">Exclusive Deals</h1>
                <p className="text-slate-400 mt-2">Special offers on top products, just for our community.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {deals.map(deal => {
                    const product = getProductForDeal(deal);
                    if (!product) return null;
                    
                    return (
                        <Card key={deal.id} className="border-slate-800 bg-slate-900/50 flex flex-col">
                           <CardHeader className="flex flex-row items-start gap-4">
                                <img src={product.logo_url} alt={`${product.name} logo`} className="w-16 h-16 rounded-lg object-cover border-2 border-slate-700" />
                                <div className="flex-1">
                                    <CardTitle className="text-lg font-bold">{product.name}</CardTitle>
                                    <CardDescription className="text-emerald-400 font-semibold mt-1">{deal.description}</CardDescription>
                                </div>
                            </CardHeader>
                            <CardContent className="flex-grow">
                                <div className="text-sm text-slate-400">
                                    <p>Expires: {new Date(deal.expires_at).toLocaleDateString()}</p>
                                </div>
                            </CardContent>
                            <CardFooter>
                                 <Button className="w-full">Get Deal</Button>
                            </CardFooter>
                        </Card>
                    )
                })}
            </div>
        </div>
    )
}