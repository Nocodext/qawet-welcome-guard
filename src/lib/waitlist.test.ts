import { describe, expect, it } from 'vitest';
import { brevoContact, brevoSucceeded, waitlistSchema } from './waitlist';
describe('Qawet signup rules', () => {
 it('requires a valid email', () => { expect(waitlistSchema.safeParse({ email: 'invalid', consent: true }).success).toBe(false); });
 it('requires explicit consent', () => { expect(waitlistSchema.safeParse({ email: 'hello@example.com', consent: false }).success).toBe(false); });
 it('targets Brevo list 16 and sends no custom attributes', () => { expect(brevoContact('hello@example.com')).toEqual({ email: 'hello@example.com', listIds: [16], updateEnabled: true }); });
 it('accepts 201', () => { expect(brevoSucceeded(201)).toBe(true); });
 it('accepts 204', () => { expect(brevoSucceeded(204)).toBe(true); });
 it('silently accepts an existing contact', () => { expect(brevoSucceeded(400, 'duplicate_parameter')).toBe(true); });
 it('does not treat a different error as success', () => { expect(brevoSucceeded(400, 'invalid_parameter')).toBe(false); });
});
