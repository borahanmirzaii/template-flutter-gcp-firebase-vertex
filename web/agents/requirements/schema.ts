/**
 * Requirements Schema
 * 
 * Zod schema for validating extracted requirements from user input
 */

import { z } from 'zod';

/**
 * Feature priority levels
 */
export const FeaturePrioritySchema = z.enum(['high', 'medium', 'low']);

/**
 * Platform options
 */
export const PlatformSchema = z.enum(['ios', 'android', 'web']);

/**
 * Theme style options
 */
export const ThemeStyleSchema = z.enum(['material', 'cupertino', 'custom']);

/**
 * Feature definition schema
 */
export const FeatureSchema = z.object({
  name: z.string().min(1).max(100),
  description: z.string().min(5).max(500),
  priority: FeaturePrioritySchema,
});

/**
 * Theme configuration schema
 */
export const ThemeSchema = z.object({
  primaryColor: z.string().regex(/^#[0-9A-F]{6}$/i, 'Must be a valid hex color'),
  style: ThemeStyleSchema,
});

/**
 * Complete requirements schema
 */
export const RequirementsSchema = z.object({
  appName: z.string().min(1).max(100),
  description: z.string().min(10).max(1000),
  features: z.array(FeatureSchema).min(1, 'At least one feature is required'),
  platforms: z.array(PlatformSchema).min(1, 'At least one platform is required'),
  authentication: z.boolean(),
  database: z.boolean(),
  theme: ThemeSchema,
});

/**
 * Type inference from schema
 */
export type RequirementsOutput = z.infer<typeof RequirementsSchema>;
export type Feature = z.infer<typeof FeatureSchema>;
export type Theme = z.infer<typeof ThemeSchema>;

