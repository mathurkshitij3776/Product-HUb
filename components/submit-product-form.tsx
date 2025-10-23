import React, { useState, useRef } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';

interface SubmitProductFormProps {
  onSubmit: (formData: {
    name: string;
    description: string;
    website_url: string;
    logo_file: File | null;
  }) => void;
}

export const SubmitProductForm: React.FC<SubmitProductFormProps> = ({ onSubmit }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    website_url: '',
  });
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setLogoFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };
  
  const handleNextStep = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    // Simple validation before proceeding
    if (step === 1 && (!formData.name || !formData.description || !formData.website_url)) {
        alert("Please fill out all product details.");
        return;
    }
    setStep(prev => prev + 1);
  }
  
  const handlePrevStep = () => {
      setStep(prev => prev - 1);
  }
  
  const handleSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
      e.preventDefault();
      if (!logoFile) {
          alert("Please upload a logo.");
          return;
      }
      onSubmit({ ...formData, logo_file: logoFile });
  }

  return (
    <div className="space-y-6">
      {/* Step Indicator */}
      <div className="flex justify-center items-center space-x-4">
          <div className={`flex items-center gap-2 ${step >= 1 ? 'text-white' : 'text-slate-500'}`}>
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-sm ${step >= 1 ? 'bg-primary text-primary-foreground' : 'bg-secondary'}`}>1</div>
              <span>Details</span>
          </div>
          <div className="flex-1 h-px bg-slate-700"></div>
           <div className={`flex items-center gap-2 ${step >= 2 ? 'text-white' : 'text-slate-500'}`}>
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-sm ${step >= 2 ? 'bg-primary text-primary-foreground' : 'bg-secondary'}`}>2</div>
              <span>Logo</span>
          </div>
      </div>

      {step === 1 && (
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Product Name</Label>
            <Input id="name" value={formData.name} onChange={handleInputChange} placeholder="e.g., SaaSify" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" value={formData.description} onChange={handleInputChange} placeholder="Describe your product in a few sentences." />
          </div>
          <div className="space-y-2">
            <Label htmlFor="website_url">Website URL</Label>
            <Input id="website_url" type="url" value={formData.website_url} onChange={handleInputChange} placeholder="https://example.com" />
          </div>
          <Button onClick={handleNextStep} className="w-full">Next: Upload Logo</Button>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Product Logo</Label>
            <Input id="logo_file" ref={fileInputRef} type="file" accept="image/png, image/jpeg, image/gif" onChange={handleLogoChange} className="hidden" />
            <div 
                className="w-full h-48 border-2 border-dashed border-slate-700 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-slate-500 transition-colors"
                onClick={() => fileInputRef.current?.click()}
            >
                {logoPreview ? (
                    <img src={logoPreview} alt="Logo Preview" className="h-full w-full object-contain p-2" />
                ) : (
                    <div className="text-center text-slate-500">
                        <p>Click to upload</p>
                        <p className="text-xs">PNG, JPG, GIF up to 5MB</p>
                    </div>
                )}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Button variant="outline" onClick={handlePrevStep}>Back</Button>
            <Button onClick={handleSubmit}>Submit for Review</Button>
          </div>
        </div>
      )}
    </div>
  );
};