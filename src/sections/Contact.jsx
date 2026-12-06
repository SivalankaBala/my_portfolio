import { useEffect, useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/profile';
import SectionHeading from '../components/ui/SectionHeading';
import MagneticButton from '../components/ui/MagneticButton';
import SpotlightCard from '../components/ui/SpotlightCard';

const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '', company: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [errorMsg, setErrorMsg] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (status !== 'sent') return undefined;
    const timer = setTimeout(() => setStatus('idle'), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard blocked in restricted context
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Honeypot check to silently drop bot submissions
    if (formState.company) return;

    const cleanName = formState.name.trim();
    const cleanEmail = formState.email.trim();
    const cleanMessage = formState.message.trim();

    if (!cleanName || !cleanEmail || !cleanMessage) {
      setErrorMsg('Please fill in your name, email, and message.');
      setStatus('error');
      return;
    }

    setStatus('sending');
    setErrorMsg('');

    try {
      const endpoint = WEB3FORMS_KEY
        ? 'https://api.web3forms.com/submit'
        : `https://formsubmit.co/ajax/${PROFILE.email}`;

      const payload = WEB3FORMS_KEY
        ? {
          access_key: WEB3FORMS_KEY,
          name: cleanName,
          email: cleanEmail,
          message: cleanMessage,
          subject: `Portfolio Inquiry from ${cleanName}`,
        }
        : {
          name: cleanName,
          email: cleanEmail,
          message: cleanMessage,
          _subject: `New Portfolio Message from ${cleanName}`,
          _template: 'table',
          _captcha: 'false',
        };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      const succeeded = data.success === true || data.success === 'true';

      if (!res.ok || !succeeded) {
        throw new Error(data.message || 'Could not deliver message.');
      }

      setStatus('sent');
      setFormState({ name: '', email: '', message: '', company: '' });
    } catch (err) {
      const reason =
        err instanceof Error && err.message ? err.message : 'Automatic delivery failed.';
      setErrorMsg(reason);
      setStatus('error');
    }
  };

  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${PROFILE.email}&su=${encodeURIComponent(
    `Portfolio Inquiry from ${formState.name.trim() || 'Visitor'}`
  )}&body=${encodeURIComponent(
    `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
  )}`;

  return (
    <section id="contact" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading
          index="06"
          title={
            <>
              LET&apos;S BUILD
              <br />
              SOMETHING
              <br />
              <span className="text-[#B9F36B]">Meaningful.</span>
            </>
          }
          subtitle="Have an idea, opportunity, or project in mind? Send a message and let's connect to create something impactful together."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact Info Panel */}
          <SpotlightCard
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <h3 className="font-display text-2xl font-bold text-white">Get in touch</h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-400">
                Whether you have an internship opportunity, a hackathon idea, or want to discuss
                AgroConnect and AI systems, my inbox is open.
              </p>

              <div className="mt-6 rounded-2xl border border-white/10 bg-[#101116] p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-gray-400">
                  Direct Email
                </p>
                <div className="mt-1.5 flex items-center justify-between gap-2">
                  <span className="truncate font-mono text-sm text-white">{PROFILE.email}</span>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-white/10 bg-[#20232C] px-2.5 py-1.5 font-mono text-xs text-gray-200 transition hover:border-[#B9F36B]/50 hover:text-[#B9F36B]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#B9F36B]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#101116] px-4 py-2.5 text-sm text-gray-200 transition hover:border-[#B9F36B]/50 hover:text-[#B9F36B]"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#101116] px-4 py-2.5 text-sm text-gray-200 transition hover:border-[#B9F36B]/50 hover:text-[#B9F36B]"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${PROFILE.email}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#101116] px-4 py-2.5 text-sm text-gray-200 transition hover:border-[#B9F36B]/50 hover:text-[#B9F36B]"
              >
                <Mail className="h-4 w-4" />
                Mail
              </a>
            </div>
          </SpotlightCard>

          {/* Contact Form */}
          <SpotlightCard
            as="div"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit}>
              {/* Hidden honeypot input for anti-spam */}
              <input
                type="text"
                name="company"
                tabIndex={-1}
                autoComplete="off"
                value={formState.company}
                onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-xs uppercase tracking-wider text-gray-400"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="John Doe"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-[#101116] px-4 py-3 text-sm text-white placeholder-gray-500 transition outline-none focus:border-[#B9F36B]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-xs uppercase tracking-wider text-gray-400"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="john@example.com"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-[#101116] px-4 py-3 text-sm text-white placeholder-gray-500 transition outline-none focus:border-[#B9F36B]"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-xs uppercase tracking-wider text-gray-400"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  placeholder="Tell me about your project, team, or opportunity..."
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  className="w-full resize-none rounded-xl border border-white/10 bg-[#101116] px-4 py-3 text-sm text-white placeholder-gray-500 transition outline-none focus:border-[#B9F36B]"
                />
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <MagneticButton>
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="inline-flex items-center gap-2 rounded-2xl bg-[#B9F36B] px-6 py-3.5 text-sm font-semibold text-[#101116] transition hover:brightness-110 disabled:opacity-60"
                  >
                    {status === 'sending' ? 'Sending...' : 'Send Message'}
                    <Send className="h-4 w-4" />
                  </button>
                </MagneticButton>

                {status === 'sent' && (
                  <p className="font-mono text-xs text-[#B9F36B]">
                    Message sent successfully! Thank you.
                  </p>
                )}
                {status === 'error' && (
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-rose-400">
                    <span>{errorMsg || 'Please check your details and try again.'}</span>
                    {formState.name.trim() && formState.email.trim() && formState.message.trim() && (
                      <a
                        href={gmailComposeUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="underline decoration-rose-400/60 underline-offset-2 hover:text-[#B9F36B]"
                      >
                        Send via Gmail
                      </a>
                    )}
                  </div>
                )}
              </div>
            </form>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
