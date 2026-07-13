import { z } from 'zod';
export const ProductSchema = z.object({ id: z.string().optional(), name: z.string().min(3), description: z.string().min(10), price: z.number().positive(), category: z.string(), images: z.array(z.string().url()).max(10), variants: z.array(z.object({ name: z.string(), sku: z.string(), price: z.number().positive(), inventory: z.number().int().nonnegative() })).optional(), tags: z.array(z.string()).max(20), status: z.enum(['draft', 'published', 'archived']) });
export type Product = z.infer<typeof ProductSchema>;
export interface InventoryItem { productId: string; sku: string; quantity: number; lowStockThreshold: number; warehouse: string; lastRestocked: string; }
export function calculateDiscount(originalPrice: number, discountPercent: number): number { return Math.round(originalPrice * (1 - discountPercent / 100) * 100) / 100; }
