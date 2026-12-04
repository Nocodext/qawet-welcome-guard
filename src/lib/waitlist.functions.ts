import { createServerFn } from '@tanstack/react-start';
import { getRequest } from '@tanstack/react-start/server';
import { brevoContact, brevoSucceeded, waitlistSchema } from './waitlist';

export const joinWaitlist = createServerFn({ method: 'POST' })
  .inputValidator((input: unknown) => waitlistSchema.parse(input))
  .handler(async ({ data }) => {
    // Honeypot: do not send bot submissions to Brevo, and do not expose detection.
    if (data.miel) return { success: true };
    const apiKey = process.env['BREVO_API_KEY'];
    if (!apiKey) return { success: false, unavailable: true };
    const request = getRequest();
    const origin = request.headers.get('origin');
    const ownOrigin = new URL(request.url).origin;
    if (origin && origin !== ownOrigin && origin !== 'https://qawet.com' && origin !== 'https://www.qawet.com' && !/^http:\/\/localhost(:\d+)?$/.test(origin)) return { success: false };
    // The edge-provided IP is never stored; a keyed daily hash is retained for one hour.
    // Cloudflare (hébergement Lovable) puis Netlify, puis premier maillon de x-forwarded-for
    const ip = request.headers.get('cf-connecting-ip') ?? request.headers.get('x-nf-client-connection-ip') ?? request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'local-preview';
    const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${apiKey}:${ip}:${new Date().toISOString().slice(0, 10)}`));
    const key = Array.from(new Uint8Array(hash), byte => byte.toString(16).padStart(2, '0')).join('');
    const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
    const { data: allowed, error } = await supabaseAdmin.rpc('qawet_take_slot', { p_key: key });
    if (error || !allowed) return { success: false };
    // Only the email, list 16 and updateEnabled are sent. No custom attributes.
    // Double opt-in remains disabled until templateId and redirectionUrl are supplied.
    try {
      const response = await fetch('https://api.brevo.com/v3/contacts', {
        method: 'POST',
        headers: { 'api-key': apiKey, 'Content-Type': 'application/json' },
        body: JSON.stringify(brevoContact(data.email)),
        signal: AbortSignal.timeout(10000),
      });
      if (brevoSucceeded(response.status)) return { success: true };
      const body: unknown = await response.json().catch(() => null);
      const code = body && typeof body === 'object' && 'code' in body && typeof body.code === 'string' ? body.code : '';
      if (brevoSucceeded(response.status, code)) return { success: true };
      console.error('Brevo waitlist rejected', response.status, code);
      return { success: false };
    } catch { return { success: false }; }
  });
