import { useRef, useState, type FormEvent } from 'react';
import { Link } from '@tanstack/react-router';
import { useServerFn } from '@tanstack/react-start';
import { ArrowRight, LoaderCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { joinWaitlist } from '@/lib/waitlist.functions';
import { waitlistSchema } from '@/lib/waitlist';

export function WaitlistForm() {
 const join = useServerFn(joinWaitlist);
 const [loading, setLoading] = useState(false);
 const [message, setMessage] = useState('');
 const [success, setSuccess] = useState(false);
 const statusRef = useRef<HTMLDivElement>(null);
 async function submit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const parsed = waitlistSchema.safeParse({ email: form.get('email'), consent: form.get('consent') === 'on', miel: form.get('miel') });
  if (!parsed.success) { setMessage('Saisissez un e-mail valide et acceptez de recevoir nos e-mails.'); return; }
  setLoading(true); setMessage('');
  try {
   const result = await join({ data: parsed.data });
   setSuccess(result.success);
   setMessage(result.success ? 'Merci ! Vous êtes sur la liste.' : 'unavailable' in result && result.unavailable ? 'Les inscriptions ne sont pas encore ouvertes. Revenez bientôt.' : 'L’inscription n’a pas abouti. Veuillez réessayer dans quelques instants.');
  } catch { setMessage('L’inscription n’a pas abouti. Vérifiez votre connexion et réessayez.'); }
  finally { setLoading(false); requestAnimationFrame(() => statusRef.current?.focus()); }
 }
 return <><form onSubmit={submit} aria-label="Liste d’attente Qawet"><div className="honeypot" aria-hidden="true"><label htmlFor="miel">Miel</label><input id="miel" name="miel" tabIndex={-1} autoComplete="off" /></div>{!success && <><div className="email-row"><label htmlFor="email" className="sr-only">Votre adresse e-mail</label><input id="email" name="email" type="email" required maxLength={254} autoComplete="email" placeholder="Votre adresse e-mail" disabled={loading} /><Button type="submit" className="cta" disabled={loading}>{loading ? <LoaderCircle className="animate-spin" /> : null}{loading ? 'Inscription…' : 'Me prévenir'}{!loading && <ArrowRight />}</Button></div><label className="consent"><input name="consent" type="checkbox" required disabled={loading} /><span>J’accepte de recevoir des e-mails de Qawet (nocodext.studio) sur la sortie et les nouveautés. Je peux me désinscrire à tout moment. <Link to="/confidentialite">Confidentialité</Link></span></label></>}</form><div ref={statusRef} tabIndex={-1} role="status" aria-live="polite" className="form-status">{message}</div></>;
}
