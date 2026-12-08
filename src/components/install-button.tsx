import { useEffect, useState } from 'react';
import { ArrowUpRight, Chrome, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { installationBrowser, WEBSTORE_URL, type InstallationBrowser } from '@/lib/installation';

export function InstallButton({ compact = false }: { compact?: boolean }) {
  const [browser, setBrowser] = useState<InstallationBrowser>('store');
  useEffect(() => {
    let active = true;
    const agent = navigator as Navigator & { brave?: { isBrave: () => Promise<boolean> } };
    setBrowser(installationBrowser(agent.userAgent, false));
    if (agent.brave) {
      void agent.brave.isBrave().then((brave) => {
        if (active) setBrowser(installationBrowser(agent.userAgent, brave));
      }).catch(() => {});
    }
    return () => { active = false; };
  }, []);
  const Icon = browser === 'Brave' ? Shield : Chrome;
  const label = browser === 'store' ? (compact ? 'Web Store' : 'Ouvrir le Chrome Web Store') : `Installer sur ${browser}`;
  return <Button asChild className={`install-button${compact ? ' install-button--compact' : ''}`}><a href={WEBSTORE_URL} target="_blank" rel="noopener noreferrer"><span className="install-icon"><Icon aria-hidden="true" /></span><span>{label}</span><ArrowUpRight className="install-arrow" aria-hidden="true" /></a></Button>;
}