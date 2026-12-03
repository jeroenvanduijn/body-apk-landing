export const BOOKING_URL = 'https://links.gymops.nl/widget/bookings/intro-call-body-apkv2?lang=nl';

export type PageParams = Record<string, string | string[] | undefined>;

// Only placement codes, ad-manager IDs and this pilot's fixed creative codes
// belong in the calendar URL. Reject arbitrary labels, duplicates and click IDs.
export function campaignLink(path: string, params: PageParams, showCalendar = false) {
  const values = new URLSearchParams();
  const source = params.utm_source;
  if (typeof source === 'string' && ['meta', 'fb', 'ig', 'msg', 'an'].includes(source)
      && params.utm_medium === 'paid_social') {
    values.set('utm_source', source);
    values.set('utm_medium', 'paid_social');
    for (const key of ['utm_campaign', 'utm_term', 'utm_content']) {
      const value = params[key];
      if (typeof value !== 'string') continue;
      const pilotCampaign = key === 'utm_campaign' && value === 'cfl_lokaal_01';
      const pilotCreative = key === 'utm_content' && ['a01', 'a02', 'a03'].includes(value);
      if (/^\d{1,24}$/.test(value) || pilotCampaign || pilotCreative) {
        values.set(key, value);
      }
    }
  }
  if (showCalendar) values.set('agenda', '1');
  if (!values.size) return path;
  const separator = path.includes('?') ? '&' : '?';
  return path + separator + values.toString();
}
