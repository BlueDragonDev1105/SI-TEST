import { z } from 'zod';
import {
  EMAIL_REGEX,
  MAX_QUANTITY,
  MIN_QUANTITY,
  DRAFT_SCHEMA_VERSION,
  PHONE_REGEX,
} from './constants';

export const userInfoSchema = z.object({
  fullName: z.string().trim().min(1, 'Enter your full name.'),
  contactNumber: z
    .string()
    .trim()
    .regex(PHONE_REGEX, 'Use a 10-digit US number, such as (555) 123-4567.'),
  email: z.string().trim().regex(EMAIL_REGEX, 'Enter a valid email address.'),
});
export const serviceItemSchema = z.object({
  name: z.string().trim().min(1, 'Enter a service name.'),
  quantity: z
    .number()
    .int(`Quantity must be a whole number.`)
    .min(MIN_QUANTITY, `Quantity must be at least ${MIN_QUANTITY}.`)
    .max(MAX_QUANTITY, `Quantity cannot exceed ${MAX_QUANTITY}.`),
  notes: z.string(),
});
export const formSchema = userInfoSchema.extend({ services: z.array(serviceItemSchema) });
// Drafts intentionally allow incomplete fields on the currently active step.
export const draftValuesSchema = z.object({
  fullName: z.string(),
  contactNumber: z.string(),
  email: z.string(),
  services: z.array(z.object({ name: z.string(), quantity: z.number(), notes: z.string() })),
});
export const draftSchema = z.object({
  schemaVersion: z.literal(DRAFT_SCHEMA_VERSION),
  currentStep: z.number().int(),
  values: draftValuesSchema,
  savedAt: z.string().datetime(),
});
export type FormSchema = z.infer<typeof formSchema>;
