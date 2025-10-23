import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './ui/dialog';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import type { Product } from '../App';
import { submitReport } from '../lib/actions/reports';

interface ReportDialogProps {
  product: Product;
  trigger: React.ReactNode;
}

export const ReportDialog: React.FC<ReportDialogProps> = ({ product, trigger }) => {
  const [reason, setReason] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const handleSubmit = async () => {
    const result = await submitReport({
      product_id: product.id,
      reason: reason,
    });
    alert(result.message);
    if (result.success) {
      setReason('');
      setIsOpen(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px] bg-slate-900 border-slate-800 text-white">
        <DialogHeader>
          <DialogTitle>Report {product.name}</DialogTitle>
          <DialogDescription>
            Please let us know why you are reporting this product. Your feedback is valuable.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="reason" className="text-right">
              Reason
            </Label>
            <Textarea
              id="reason"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="col-span-3"
              placeholder="e.g., Broken link, inappropriate content, etc."
            />
          </div>
        </div>
        <DialogFooter>
          <Button onClick={handleSubmit} type="submit">Submit Report</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
