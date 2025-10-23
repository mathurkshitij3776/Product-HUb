// In a real Next.js app, this file would be located at /lib/actions/products.ts
// These Server Actions manage CRUD operations for the 'products' table.
'use server'

import { createClient } from '../supabase/server'
import { z } from 'zod'

// Zod schema for validation
const ProductSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  website_url: z.string().url("Please enter a valid URL"),
  // In the real action, we'd handle the file object, not just a URL string.
  logo_file: z.any().refine(file => file?.size > 0, "Logo is required."),
})

// --- SIMULATED SERVER ACTION ---
// This function demonstrates the logic that would run on the server.
export async function submitProduct(
    formData: {
        name: string;
        description: string;
        website_url: string;
        logo_file: File;
    }, 
    vendor_id: string
) {
  console.log("--- SERVER ACTION: submitProduct ---");

  // 1. Validate form data
  const validatedFields = ProductSchema.safeParse(formData);
  if (!validatedFields.success) {
    console.error("Validation failed:", validatedFields.error.flatten().fieldErrors);
    return { success: false, message: "Invalid data provided." };
  }
  console.log("✅ Step 1: Data validation successful.");

  const { name, description, website_url, logo_file } = validatedFields.data;

  // 2. Upload logo to Supabase Storage
  // This requires the actual file object.
  const fileExt = logo_file.name.split('.').pop();
  const fileName = `${name.replace(/\s+/g, '-').toLowerCase()}-${Date.now()}.${fileExt}`;
  const filePath = `${vendor_id}/${fileName}`;
  
  console.log(`✅ Step 2: Preparing to upload logo.`);
  console.log(`   - Bucket: product-logos`);
  console.log(`   - File Path: ${filePath}`);
  
  // In a real app, you would use:
  // const { error: uploadError } = await supabase.storage
  //   .from('product-logos')
  //   .upload(filePath, logo_file);
  // if (uploadError) { ... handle error ... }

  // 3. Get the public URL of the uploaded logo
  // In a real app, you would use:
  // const { data: { publicUrl } } = supabase.storage
  //   .from('product-logos')
  //   .getPublicUrl(filePath);
  const simulatedPublicUrl = `https://[project_id].supabase.co/storage/v1/object/public/product-logos/${filePath}`;
  console.log(`✅ Step 3: Retrieved public logo URL: ${simulatedPublicUrl}`);

  // 4. Create a unique slug from the product name
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  console.log(`✅ Step 4: Generated unique slug: ${slug}`);

  // 5. Insert the new product into the 'products' table
  const newProductData = {
    name,
    slug,
    description,
    website_url,
    logo_url: simulatedPublicUrl,
    vendor_id,
    status: 'pending', // Default status
  };
  
  console.log("✅ Step 5: Inserting new product into database with data:", newProductData);
  // In a real app, you would use:
  // const { error: insertError } = await supabase
  //   .from('products')
  //   .insert(newProductData);
  // if (insertError) { ... handle error ... }

  console.log("--- SERVER ACTION COMPLETE ---");
  return { success: true, message: "Product submitted for review!" };
}