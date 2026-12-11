import { describe, expect, it } from 'vitest';
import { waitlistSchema } from './waitlist';
describe('Qawet signup rules', () => {
 it('requires a valid email', () => { expect(waitlistSchema.safeParse({ email: 'invalid', consent: true }).success).toBe(false); });
 it('requires explicit consent', () => { expect(waitlistSchema.safeParse({ email: 'hello@example.com', consent: false }).success).toBe(false); });
});
