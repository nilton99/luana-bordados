import { z } from 'zod';

export const productSchema = z.object({
  id: z.string().min(1).max(100).regex(/^[a-z0-9-]+$/),
  name: z.string().min(1).max(160), category: z.enum(['toalhas','bebe','batizado','naninhas','encantadas','profissionais']),
  description: z.string().max(5000), published: z.boolean(),
});
export const contentSchema = z.object({ id: z.string().min(1), title: z.string().min(1).max(300), body: z.string().max(10000), published: z.boolean(), position: z.number().int().min(0) });
export const mediaSchema = z.object({ id: z.string().uuid(), title: z.string().min(1).max(300), alt: z.string().max(1000), description: z.string().max(5000), category: z.string().min(1), published: z.boolean(), position: z.number().int().min(0) });
export const acceptedMediaTypes = ['image/jpeg','image/png','image/webp','video/mp4','video/webm'];
export function validMediaFile(file: { type: string; size: number }, limit: number) { return acceptedMediaTypes.includes(file.type) && file.size > 0 && file.size <= limit; }