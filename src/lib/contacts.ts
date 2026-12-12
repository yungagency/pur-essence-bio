import type { Settings } from './types';

/** Adresses e-mail par région, dans l'ordre d'affichage. Une adresse vide n'est pas affichée. */
export function regionalEmails(s: Settings) {
  return [
    { flag: '🇨🇲', label: 'Cameroun / Afrique', email: s.email_cm },
    { flag: '🇨🇦', label: 'Canada', email: s.email_ca },
    { flag: '🇪🇺', label: 'Europe', email: s.email_eu },
  ].filter((r) => r.email);
}

/** Adresse de contact principale affichée au public : Cameroun d'abord, sinon l'adresse générale. */
export const publicEmail = (s: Settings) => s.email_cm || s.email;
