export const WEBSTORE_URL = 'https://chromewebstore.google.com/detail/qawet/gcokjfcepbejoljbojlbnnlkljlbnppd?hl=fr';

export type InstallationBrowser = 'Chrome' | 'Brave' | 'store';

export function installationBrowser(userAgent: string, isBrave: boolean): InstallationBrowser {
  if (isBrave) return 'Brave';
  if (/Chrome\//.test(userAgent) && !/Edg\//.test(userAgent) && !/OPR\//.test(userAgent)) return 'Chrome';
  return 'store';
}