import { useState } from 'react';
import { canSend, sendForm } from '../lib/forms';

type Labels = { name: string; email: string; phone: string; message: string; send: string; sending?: string; sent: string; sentEmailApp?: string; unavailable?: string };

/** Accessible form with a honeypot. Sends via Web3Forms, else opens the visitor's email app. */
export default function ContactForm({
  labels,
  subject,
  choices,
  choiceLabel,
  dark = false,
}: {
  labels: Labels;
  subject: string;
  choices?: string[];
  choiceLabel?: string;
  dark?: boolean;
}) {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'email' | 'error'>('idle');
  const [error, setError] = useState('');
  const field = `w-full rounded-2xl border px-4 py-3.5 outline-none transition-colors ${dark ? 'border-plum-line bg-plum text-porcelain placeholder:text-haze/60 focus:border-gold' : 'border-marble-line bg-white text-base text-ink focus:border-royal'}`;
  const label = `mb-1.5 block text-sm font-semibold ${dark ? 'text-haze' : 'text-mauve'}`;

  if (!canSend) return <p className={dark ? 'text-haze' : 'text-mauve'}>{labels.unavailable}</p>;
  if (state === 'sent' || state === 'email')
    return (
      <p role="status" className={`rounded-3xl border border-gold p-6 text-lg ${dark ? 'bg-plum text-porcelain' : 'bg-white text-ink'}`}>
        {state === 'sent' ? labels.sent : labels.sentEmailApp || labels.sent}
      </p>
    );

  return (
    <form
      className="grid gap-5 sm:grid-cols-2"
      onSubmit={async (e) => {
        e.preventDefault();
        setState('sending');
        const form = e.currentTarget;
        const chosen = new FormData(form).get('topic');
        const r = await sendForm(form, chosen ? `${subject}: ${chosen}` : subject);
        if (r.ok) setState(r.via === 'web3forms' ? 'sent' : 'email');
        else {
          setError(r.error);
          setState('error');
        }
      }}
    >
      <div>
        <label htmlFor="f-name" className={label}>{labels.name}</label>
        <input id="f-name" name="name" required autoComplete="name" className={field} />
      </div>
      <div>
        <label htmlFor="f-email" className={label}>{labels.email}</label>
        <input id="f-email" name="email" type="email" required autoComplete="email" className={field} />
      </div>
      <div>
        <label htmlFor="f-phone" className={label}>{labels.phone}</label>
        <input id="f-phone" name="phone" type="tel" autoComplete="tel" className={field} />
      </div>
      {choices && choices.length > 0 && (
        <div>
          <label htmlFor="f-topic" className={label}>{choiceLabel}</label>
          <select id="f-topic" name="topic" className={field}>
            {choices.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
      )}
      <div className="sm:col-span-2">
        <label htmlFor="f-message" className={label}>{labels.message}</label>
        <textarea id="f-message" name="message" rows={5} required className={field} />
      </div>
      <input type="checkbox" name="botcheck" tabIndex={-1} className="hidden" aria-hidden="true" />
      <div className="sm:col-span-2 flex flex-wrap items-center gap-4">
        <button type="submit" disabled={state === 'sending'} className="btn-royal disabled:opacity-60">
          {state === 'sending' ? labels.sending || labels.send : labels.send} <i className="ri-send-plane-2-line" aria-hidden="true" />
        </button>
        {state === 'error' && <p role="alert" className="text-sm font-semibold text-royal">{error}</p>}
      </div>
    </form>
  );
}
