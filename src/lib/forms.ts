import site from '../content/site.json';
import { contact } from './contact';

/**
 * Forms send through Web3Forms to the organisation's inbox once a key is set in
 * site.json (forms.web3formsKey). Without a key the visitor's own email app opens
 * with the message ready. Without an email address either, sending is unavailable.
 */
const key = ((site as { forms?: { web3formsKey?: string } }).forms?.web3formsKey ?? '').trim();
export const canSend = Boolean(key || contact.email);

export type SendResult = { ok: true; via: 'web3forms' | 'email-app' } | { ok: false; error: string };

export async function sendForm(form: HTMLFormElement, subject: string): Promise<SendResult> {
  const data = new FormData(form);
  if (data.get('botcheck')) return { ok: true, via: 'web3forms' }; // a bot ticked the hidden box
  data.delete('botcheck');
  if (key) {
    data.append('access_key', key);
    data.append('subject', subject);
    data.append('from_name', `${(site as { name: string }).name} website`);
    const email = data.get('email');
    if (email) data.append('replyto', String(email));
    try {
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      const json = await res.json();
      if (json.success) return { ok: true, via: 'web3forms' };
      return { ok: false, error: json.message || 'The message could not be sent.' };
    } catch {
      return { ok: false, error: 'The message could not be sent. Please check your connection and try again.' };
    }
  }
  if (contact.email) {
    const lines: string[] = [];
    data.forEach((v, k) => lines.push(`${k[0].toUpperCase()}${k.slice(1)}: ${v}`));
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
    return { ok: true, via: 'email-app' };
  }
  return { ok: false, error: 'Online messages are not available yet.' };
}
