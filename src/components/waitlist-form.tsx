import { useRef, useState, type FormEvent } from 'react';
import { Link } from '@tanstack/react-router';
import { useServerFn } from '@tanstack/react-start';
import { ArrowRight, CircleAlert, CircleCheck, LoaderCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { joinWaitlist } from '@/lib/waitlist.functions';
import { waitlistSchema } from '@/lib/waitlist';

export function WaitlistForm() {
 const join = useServerFn(joinWaitlist);
 const [loading, setLoading] = useState(false);
 const [message, setMessage] = useState('');
 const [success, setSuccess] = useState(false);
 const statusRef = useRef<HTMLDivElement>(null);
 const [popup, setPopup] = useState<{ ok: boolean; title: string; text: string } | null>(null);
 async function submit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const parsed = waitlistSchema.safeParse({ email: form.get('email'), consent: form.get('consent') === 'on', miel: form.get('miel') });
  if (!parsed.success) { setMessage('Saisissez un e-mail valide et acceptez de recevoir nos e-mails.'); return; }
  setLoading(true); setMessage('');
  try {
   const result = await join({ data: parsed.data });
   setSuccess(result.success);
   setPopup(result.success
    ? { ok: true, title: 'Inscription confirmée', text: 'Merci ! Vous recevrez les nouveautés de Qawet.' }
    : 'unavailable' in result && result.unavailable
     ? { ok: false, title: 'Inscription indisponible', text: 'L’inscription aux nouveautés est momentanément indisponible. Vous pouvez déjà installer Qawet depuis le Chrome Web Store.' }
     : 'limited' in result && result.limited
      ? { ok: false, title: 'Trop d’essais', text: 'Vous avez essayé plusieurs fois en peu de temps. Réessayez dans une minute.' }
      : { ok: false, title: 'Inscription non aboutie', text: 'L’inscription n’a pas abouti. Veuillez réessayer dans quelques instants.' });
  } catch { setPopup({ ok: false, title: 'Inscription non aboutie', text: 'L’inscription n’a pas abouti. Vérifiez votre connexion et réessayez.' }); }
  finally { setLoading(false); }
 }
 return <><p className="signup-availability">Les inscriptions par e-mail ne sont pas encore ouvertes ; Qawet est déjà disponible.</p><form onSubmit={submit} aria-label="Nouveautés Qawet"><div className="honeypot" aria-hidden="true"><label htmlFor="miel">Miel</label><input id="miel" name="miel" tabIndex={-1} autoComplete="off" /></div>{!success && <><div className="email-row"><label htmlFor="email" className="sr-only">Votre adresse e-mail</label><input id="email" name="email" type="email" required maxLength={254} autoComplete="email" placeholder="Votre adresse e-mail" disabled={loading} /><Button type="submit" className="cta" disabled={loading}>{loading ? <LoaderCircle className="animate-spin" /> : null}{loading ? 'Inscription…' : 'M’inscrire'}{!loading && <ArrowRight />}</Button></div><label className="consent"><input name="consent" type="checkbox" required disabled={loading} /><span>J’accepte de recevoir des e-mails de Qawet (nocodext.studio) sur les nouveautés et Qawet Premium. Je peux me désinscrire à tout moment. <Link to="/privacy">Confidentialité</Link></span></label></>}</form><div ref={statusRef} tabIndex={-1} role="status" aria-live="polite" className="form-status">{message}</div><Dialog open={!!popup} onOpenChange={(open) => { if (!open) setPopup(null); }}><DialogContent className="signup-modal" data-ok={popup?.ok ? 'true' : 'false'}>{popup?.ok ? <CircleCheck aria-hidden="true" className="signup-modal-icon" /> : <CircleAlert aria-hidden="true" className="signup-modal-icon" />}<DialogTitle>{popup?.title}</DialogTitle><DialogDescription>{popup?.text}</DialogDescription><Button type="button" className="cta" onClick={() => setPopup(null)}>{popup?.ok ? 'Fermer' : 'Réessayer'}</Button></DialogContent></Dialog></>;
}
