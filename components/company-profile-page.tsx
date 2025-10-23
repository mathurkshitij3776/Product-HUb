import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import type { User, Product } from '../App';

interface CompanyProfilePageProps {
  user: User;
  products: Product[];
  onProfileUpdate: (data: { fullName: string, email: string }) => void;
}

const statusBadge = (status: 'pending' | 'approved' | 'rejected') => {
    switch(status) {
        case 'approved':
            return <span className="px-2 py-1 text-xs font-medium text-emerald-400 bg-emerald-900/50 rounded-full">Approved</span>
        case 'pending':
            return <span className="px-2 py-1 text-xs font-medium text-yellow-400 bg-yellow-900/50 rounded-full">Pending</span>
        case 'rejected':
            return <span className="px-2 py-1 text-xs font-medium text-red-400 bg-red-900/50 rounded-full">Rejected</span>
    }
}

export const CompanyProfilePage: React.FC<CompanyProfilePageProps> = ({ user, products, onProfileUpdate }) => {
    const [fullName, setFullName] = useState(user.full_name || '');
    const [email, setEmail] = useState(user.email);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onProfileUpdate({ fullName, email });
    }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-1">
        <Card className="border-slate-800">
          <CardHeader>
            <CardTitle>Edit Profile</CardTitle>
            <CardDescription>Update your company's information.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name</Label>
                <Input id="fullName" value={fullName} onChange={(e) => setFullName(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
              <Button type="submit" className="w-full">Save Changes</Button>
            </form>
          </CardContent>
        </Card>
      </div>
      <div className="lg:col-span-2">
        <Card className="border-slate-800">
            <CardHeader>
                <CardTitle>My Submitted Products</CardTitle>
                <CardDescription>Here's a list of products you've submitted for review.</CardDescription>
            </CardHeader>
            <CardContent>
               {products.length > 0 ? (
                     <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Product</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {products.map(product => (
                                <TableRow key={product.id}>
                                    <TableCell className="font-medium">{product.name}</TableCell>
                                    <TableCell>{statusBadge(product.status)}</TableCell>
                                    <TableCell className="text-right">
                                        <Button size="sm" variant="outline">Edit</Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                ) : (
                    <div className="text-center py-8 text-slate-500">
                        <p>You haven't submitted any products yet.</p>
                    </div>
                )}
            </CardContent>
        </Card>
      </div>
    </div>
  );
};
