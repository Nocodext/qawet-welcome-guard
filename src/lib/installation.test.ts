import { describe, expect, it } from 'vitest';
import { installationBrowser, WEBSTORE_URL } from './installation';

describe('Installation destination and browser', () => {
  it('uses the supplied Qawet Web Store listing', () => {
    expect(WEBSTORE_URL).toBe('https://chromewebstore.google.com/detail/qawet/gcokjfcepbejoljbojlbnnlkljlbnppd?hl=fr');
  });
  it('identifies Chrome', () => {
    expect(installationBrowser('Mozilla/5.0 Chrome/143.0.0.0 Safari/537.36', false)).toBe('Chrome');
  });
  it('identifies Brave even though its user agent says Chrome', () => {
    expect(installationBrowser('Mozilla/5.0 Chrome/143.0.0.0 Safari/537.36', true)).toBe('Brave');
  });
  it('does not identify Edge as Chrome', () => {
    expect(installationBrowser('Mozilla/5.0 Chrome/143.0.0.0 Edg/143.0.0.0', false)).toBe('store');
  });
  it('offers the store for other browsers', () => {
    expect(installationBrowser('Mozilla/5.0 Firefox/143.0', false)).toBe('store');
  });
});