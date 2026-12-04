import { createServerFn } from '@tanstack/react-start';
import { brevoContact, brevoSucceeded, waitlistSchema } from './waitlist';

export const joinWaitlist = createServerFn({ method: 'POST' })
  .inputValidator((input: unknown) => waitlistSchema.parse(input))
  .handler(async ({ data }) => {
    // Honeypot: do not send bot submissions to Brevo, and do not expose detection.
    if (data.miel) return { success: true };
    const apiKey = process.env['BREVO_API_KEY'];
    if (!apiKey) return { success: false };
    // Fail closed until the builder has approved and enabled the bespoke rate limit.
    // Double opt-in is deliberately disabled; no template or redirect was provided.
    return { success: false };
  });
