// In a real Next.js app, this file would be located at /lib/actions/picks.ts
// These Server Actions manage CRUD operations for the 'products' table.
'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '../supabase/server'
import { z } from 'zod'

// Zod schema for validation
const PickSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().min(3, "Name must be at least 3 characters"),
  slug: z.string().min(3, "Slug must be at least 3 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  website_url: z.string().url("Please enter a valid URL"),
  logo_url: z.string().url("Please enter a valid URL"),
})

export async function createPick(prevState: any, formData: FormData) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return { message: 'Authentication required.' };
  }

  const validatedFields = PickSchema.safeParse({
    name: formData.get('name'),
    slug: formData.get('slug'),
    description: formData.get('description'),
    website_url: formData.get('website_url'),
    logo_url: formData.get('logo_url'),
  })

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Invalid data. Please check the form.',
    }
  }

  const { error } = await supabase
    .from('products')
    .insert({ ...validatedFields.data, vendor_id: user.id });
  
  if (error) {
    return { message: `Database Error: ${error.message}` }
  }

  revalidatePath('/')
  return { message: 'Successfully created pick.' }
}

export async function updatePick(prevState: any, formData: FormData) {
  const supabase = createClient()
   const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return { message: 'Authentication required.' };
  }

  const validatedFields = PickSchema.safeParse({
    id: formData.get('id'),
    name: formData.get('name'),
    slug: formData.get('slug'),
    description: formData.get('description'),
    website_url: formData.get('website_url'),
    logo_url: formData.get('logo_url'),
  })

  if (!validatedFields.success) {
     return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Invalid data. Please check the form.',
    }
  }
  
  const { id, ...updateData } = validatedFields.data;

  const { error } = await supabase
    .from('products')
    .update(updateData)
    .eq('id', id!)
    .eq('vendor_id', user.id); // Ensure user can only update their own pick

  if (error) {
    return { message: `Database Error: ${error.message}` }
  }
  
  revalidatePath('/')
  return { message: 'Successfully updated pick.' }
}


export async function deletePick(id: string) {
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        throw new Error('Authentication required.');
    }

    const { error } = await supabase
        .from('products')
        .delete()
        .eq('id', id)
        .eq('vendor_id', user.id); // Ensure user can only delete their own pick

    if (error) {
        throw new Error(`Database Error: ${error.message}`);
    }

    revalidatePath('/');
}