import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { SubmitProductForm } from './submit-product-form';
// FIX: The error "is not a module" typically happens when the target file is empty or malformed.
// With App.tsx now having valid content, this import should work.
import type { User } from '../App';
import { submitProduct } from '../lib/actions/products';

interface SubmitProductPageProps {
  user: User;
  onSubmissionComplete: () => void;
}

export const SubmitProductPage: React.FC<SubmitProductPageProps> = ({ user, onSubmissionComplete }) => {

  const handleFormSubmit = async (formData: {
    name: string;
    description: string;
    website_url: string;
    logo_file: File | null;
  }) => {
    if (!formData.logo_file) {
      alert("Please select a logo file.");
      return;
    }

    // This simulates calling the server action from the client.
    const result = await submitProduct({
        ...formData,
        logo_file: formData.logo_file,
    }, user.id);

    alert(result.message);

    if (result.success) {
      onSubmissionComplete();
    }
  };

  return (
    <Card className="border-slate-800">
      <CardHeader>
        <CardTitle>Submit a New Product</CardTitle>
        <CardDescription>
          Fill out the form below to submit your product for review by our team.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <SubmitProductForm onSubmit={handleFormSubmit} />
      </CardContent>
    </Card>
  );
};
