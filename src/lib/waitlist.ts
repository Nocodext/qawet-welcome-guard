import { z } from 'zod';

export const waitlistSchema = z.object({
  email: z.string().trim().email().max(254),
  consent: z.literal(true),
  miel: z.string().max(500).default(''),
});
export const BREVO_LIST_ID = 16;
export function brevoContact(email: string) {
  return { email, listIds: [BREVO_LIST_ID], updateEnabled: true };
}
export function brevoSucceeded(status: number, code?: string) {
  return status === 201 || status === 204 || (status === 400 && code === 'duplicate_parameter');
}
