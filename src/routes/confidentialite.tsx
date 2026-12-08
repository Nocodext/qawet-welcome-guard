import { createFileRoute, redirect } from '@tanstack/react-router';

const description = 'Politique de confidentialité provisoire de Qawet : accès aux messages, stockage des réglages et absence de suivi.';
export const Route = createFileRoute('/confidentialite')({
 head: () => ({ meta: [
  { title: 'Confidentialité — Qawet' }, { name: 'description', content: description },
  { property: 'og:title', content: 'Confidentialité — Qawet' }, { property: 'og:description', content: description },
  { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
 ] }),
 beforeLoad: () => { throw redirect({ to: '/privacy', statusCode: 301 }); },
});
