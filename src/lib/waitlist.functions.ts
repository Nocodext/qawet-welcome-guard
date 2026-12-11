import { createServerFn } from '@tanstack/react-start';
import { getRequest } from '@tanstack/react-start/server';
import { waitlistSchema } from './waitlist';

export const joinWaitlist = createServerFn({ method: 'POST' })
  .validator((input: unknown) => waitlistSchema.parse(input))
  .handler(async ({ data }) => {
    // Honeypot: do not send bot submissions to Brevo, and do not expose detection.
    if (data.miel) return { success: true };
    const request = getRequest();
    const origin = request.headers.get('origin');
    const ownOrigin = new URL(request.url).origin;
    if (origin && origin !== ownOrigin && origin !== 'https://qawet.com' && origin !== 'https://www.qawet.com' && !/^http:\/\/localhost(:\d+)?$/.test(origin)) return { success: false };
    // Limitation Cloudflare (Workers Rate Limiting, binding SIGNUP_LIMITER ajouté au déploiement) : 5 essais par minute et par IP.
    // Sans le binding (développement local), aucune limite.
    const limiter = (globalThis as { __env__?: { SIGNUP_LIMITER?: { limit: (o: { key: string }) => Promise<{ success: boolean }> } } }).__env__?.SIGNUP_LIMITER;
    if (limiter) {
      const ip = request.headers.get('cf-connecting-ip') ?? request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'local-preview';
      const { success } = await limiter.limit({ key: ip });
      if (!success) return { success: false, limited: true };
    }
    // L'inscription est faite côté serveur par la fonction Supabase « newsletter-subscribe » (même que la landing nocodext) :
    // la clé Brevo n'existe que là, jamais dans ce Worker. Seuls l'e-mail et le produit « qawet » (liste Brevo 16) sont envoyés.
    const url = process.env['SUPABASE_URL']?.replace(/\/+$/, '');
    const secret = process.env['QAWET_SIGNUP_SECRET'];
    if (!url || !secret) return { success: false, unavailable: true };
    try {
      const response = await fetch(`${url}/functions/v1/newsletter-subscribe`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-qawet-secret': secret },
        body: JSON.stringify({ email: data.email, productName: 'qawet' }),
        signal: AbortSignal.timeout(10000),
      });
      if (response.ok) return { success: true };
      console.error('Newsletter subscribe rejected', response.status);
      return { success: false };
    } catch { return { success: false }; }
  });
