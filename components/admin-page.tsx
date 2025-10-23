import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import type { Product, Report, AuditLog, Deal } from '../App';
import { mockUsers } from '../lib/mock-data';


interface AdminPageProps {
    products: Product[];
    reports: Report[];
    auditLogs: AuditLog[];
    onProductStatusChange: (productId: string, status: 'approved' | 'rejected') => void;
    onAddDeal: (dealData: Omit<Deal, 'id'>) => void;
    onReportAction: (reportId: string, action: 'dismiss' | 'delist') => void;
}

const AddDealForm: React.FC<{ products: Product[], onAddDeal: (dealData: Omit<Deal, 'id'>) => void }> = ({ products, onAddDeal }) => {
    const [productId, setProductId] = useState('');
    const [description, setDescription] = useState('');
    const [discountCode, setDiscountCode] = useState('');
    const [expiresAt, setExpiresAt] = useState('');
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if(!productId || !description || !expiresAt) {
            alert('Please fill out all required fields.');
            return;
        }
        onAddDeal({
            product_id: productId,
            description,
            discount_code: discountCode,
            expires_at: new Date(expiresAt).toISOString(),
        });
        // Reset form
        setProductId('');
        setDescription('');
        setDiscountCode('');
        setExpiresAt('');
    };

    const liveProducts = products.filter(p => p.status === 'approved');

    return (
         <form onSubmit={handleSubmit} className="space-y-4 max-w-lg">
              <div className="space-y-2">
                <Label htmlFor="product">Product</Label>
                 <Select onValueChange={setProductId} value={productId}>
                    <SelectTrigger id="product">
                        <SelectValue placeholder="Select a product" />
                    </SelectTrigger>
                    <SelectContent>
                        {liveProducts.map(p => (
                            <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Deal Description</Label>
                <Textarea id="description" value={description} onChange={e => setDescription(e.target.value)} placeholder="e.g., 50% off for 3 months" />
              </div>
               <div className="space-y-2">
                <Label htmlFor="discount_code">Discount Code (Optional)</Label>
                <Input id="discount_code" value={discountCode} onChange={e => setDiscountCode(e.target.value)} placeholder="e.g., LAUNCH50" />
              </div>
               <div className="space-y-2">
                <Label htmlFor="expires_at">Expiration Date</Label>
                <Input id="expires_at" type="date" value={expiresAt} onChange={e => setExpiresAt(e.target.value)} />
              </div>
              <Button type="submit">Add Deal</Button>
            </form>
    )
}

export const AdminPage: React.FC<AdminPageProps> = ({ products, reports, auditLogs, onProductStatusChange, onAddDeal, onReportAction }) => {
    const pendingProducts = products.filter(p => p.status === 'pending');
    
    const getUserById = (id: string) => mockUsers.find(u => u.id === id);
    const getProductById = (id: string) => products.find(p => p.id === id);

    return (
        <Card className="border-slate-800">
            <CardHeader>
                <CardTitle>Admin Dashboard</CardTitle>
                <CardDescription>Manage submissions, deals, reports, and system activity.</CardDescription>
            </CardHeader>
            <CardContent>
                <Tabs defaultValue="submissions">
                    <TabsList className="grid w-full grid-cols-4 bg-slate-800">
                        <TabsTrigger value="submissions">Submissions ({pendingProducts.length})</TabsTrigger>
                        <TabsTrigger value="add-deal">Add Deal</TabsTrigger>
                        <TabsTrigger value="report-queue">Report Queue ({reports.length})</TabsTrigger>
                        <TabsTrigger value="audit-log">Audit Log</TabsTrigger>
                    </TabsList>

                    <TabsContent value="submissions" className="mt-6">
                         {pendingProducts.length > 0 ? (
                             <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Product</TableHead>
                                        <TableHead>Submitted By</TableHead>
                                        <TableHead className="text-right">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {pendingProducts.map(product => (
                                        <TableRow key={product.id}>
                                            <TableCell className="font-medium">{product.name}</TableCell>
                                            <TableCell>{getUserById(product.vendor_id)?.full_name || 'Unknown'}</TableCell>
                                            <TableCell className="text-right space-x-2">
                                                <Button size="sm" variant="outline">View</Button>
                                                <Button size="sm" onClick={() => onProductStatusChange(product.id, 'approved')} className="bg-emerald-600 hover:bg-emerald-700">Approve</Button>
                                                <Button size="sm" variant="destructive" onClick={() => onProductStatusChange(product.id, 'rejected')}>Reject</Button>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        ) : (
                            <p className="text-slate-500 text-center py-8">No pending submissions.</p>
                        )}
                    </TabsContent>
                    
                    <TabsContent value="add-deal" className="mt-6">
                        <AddDealForm products={products} onAddDeal={onAddDeal} />
                    </TabsContent>

                    <TabsContent value="report-queue" className="mt-6">
                        {reports.length > 0 ? (
                             <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Product</TableHead>
                                        <TableHead>Reason</TableHead>
                                        <TableHead>Reported By</TableHead>
                                        <TableHead className="text-right">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {reports.map(report => (
                                        <TableRow key={report.id}>
                                            <TableCell className="font-medium">{getProductById(report.product_id)?.name || 'N/A'}</TableCell>
                                            <TableCell className="text-sm text-slate-400 max-w-sm truncate">{report.reason}</TableCell>
                                            <TableCell>{getUserById(report.user_id)?.full_name || 'Unknown'}</TableCell>
                                            <TableCell className="text-right space-x-2">
                                                <Button size="sm" variant="outline" onClick={() => onReportAction(report.id, 'dismiss')}>Dismiss</Button>
                                                <Button size="sm" variant="destructive" onClick={() => onReportAction(report.id, 'delist')}>Delist Product</Button>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        ) : (
                             <p className="text-slate-500 text-center py-8">The report queue is empty.</p>
                        )}
                    </TabsContent>
                    
                     <TabsContent value="audit-log" className="mt-6">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Timestamp</TableHead>
                                    <TableHead>Actor</TableHead>
                                    <TableHead>Action</TableHead>
                                    <TableHead>Details</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {auditLogs.map(log => (
                                    <TableRow key={log.id}>
                                        <TableCell className="text-xs text-slate-400">{new Date(log.created_at).toLocaleString()}</TableCell>
                                        <TableCell>{getUserById(log.actor_id)?.full_name || 'System'}</TableCell>
                                        <TableCell><span className="font-mono text-xs bg-slate-800 px-2 py-1 rounded">{log.action}</span></TableCell>
                                        <TableCell className="text-xs text-slate-500 font-mono">{JSON.stringify(log.details)}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TabsContent>

                </Tabs>
            </CardContent>
        </Card>
    );
};