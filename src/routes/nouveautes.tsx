import { useState } from 'react';
import { createFileRoute, Link } from '@tanstack/react-router';
import { Header, Footer } from '@/components/qawet-shell';
import { RELEASES, type ChangeKind } from '@/lib/changelog';

const description = 'Les nouveautés de Qawet, version après version : ce qui change pour vous dans kSuite.';
export const Route = createFileRoute('/nouveautes')({
  head: () => ({ meta: [
    { title: 'Nouveautés — Qawet' },
    { name: 'description', content: description },
    { property: 'og:title', content: 'Nouveautés — Qawet' },
    { property: 'og:description', content: description },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Nouveautes,
});

const KIND: Record<ChangeKind, string> = { nouveau: 'Nouveau', mieux: 'Amélioré', retire: 'Retiré' };
const FILTERS: { value: 'tout' | ChangeKind; label: string }[] = [
  { value: 'tout', label: 'Tout' },
  { value: 'nouveau', label: KIND.nouveau },
  { value: 'mieux', label: KIND.mieux },
  { value: 'retire', label: KIND.retire },
];

function formatDate(iso: string) {
  return new Date(`${iso}T12:00:00`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
}

function Nouveautes() {
  const [filter, setFilter] = useState<'tout' | ChangeKind>('tout');
  const releases = RELEASES
    .map((r) => ({ ...r, changes: r.changes.filter((c) => filter === 'tout' || c.kind === filter) }))
    .filter((r) => r.changes.length > 0);
  return <><Header /><main id="contenu" className="container policy changelog">
    <span className="kicker">Journal des versions</span>
    <div className="changelog-top">
      <h1>Nouveautés</h1>
      <div className="changelog-filter" role="group" aria-label="Filtrer par type de changement">
        {FILTERS.map((f) => <button key={f.value} type="button" aria-pressed={filter === f.value} onClick={() => setFilter(f.value)}>{f.label}</button>)}
      </div>
    </div>
    <p className="changelog-intro">Ce que chaque version de Qawet change pour vous dans kSuite.</p>
    {releases.map((r) => <section key={r.version} className="release">
      <div className="release-head"><span className="release-version">v{r.version}</span><time dateTime={r.date}>{formatDate(r.date)}</time></div>
      <h2>{r.headline}</h2>
      <table className="release-table"><tbody>
        {r.changes.map((c) => <tr key={c.text}>
          <th scope="row"><span className="release-area">{c.area}</span><span className={`release-tag release-tag--${c.kind}`}>{KIND[c.kind]}</span></th>
          <td>{c.text}{c.anchor && <> <Link to="/" hash={c.anchor} className="release-see">Voir sur la page d’accueil <span aria-hidden="true">→</span></Link></>}</td>
        </tr>)}
      </tbody></table>
    </section>)}
  </main><Footer /></>;
}
