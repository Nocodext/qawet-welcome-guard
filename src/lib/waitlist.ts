import { z } from 'zod';

// Aucun identifiant de liste Brevo ici : ce module est aussi chargé dans le navigateur.
// Le produit « qawet » est résolu en liste Brevo uniquement par la fonction Supabase newsletter-subscribe.
export const waitlistSchema = z.object({
  email: z.string().trim().email().max(254),
  consent: z.literal(true),
  miel: z.string().max(500).default(''),
});
