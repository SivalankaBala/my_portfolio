import { useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/profile';
import SectionHeading from '../components/ui/SectionHeading';
import MagneticButton from '../components/ui/MagneticButton';
import SpotlightCard from '../components/ui/SpotlightCard';

const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '', company: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent | mailto | error
  const [copied, setCopied] = useState(false);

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

    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      setStatus('error');
      return;
    }

    setStatus('sending');

    // If VITE_WEB3FORMS_KEY is configured, submit directly in-page without leaving the site
    if (WEB3FORMS_KEY) {
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            name: formState.name,
            email: formState.email,
            message: formState.message,
            subject: `Portfolio Inquiry from ${formState.name}`,
          }),
        });
        const data = await res.json();
        if (!res.ok || !data.success) throw new Error('Delivery failed');
        setStatus('sent');
        setFormState({ name: '', email: '', message: '', company: '' });
        return;
      } catch {
        setStatus('error');
        return;
      }
    }

    // Fallback: open pre-filled Gmail compose box
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formState.name}`);
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
    );
    window.open(
      `https://mail.google.com/mail/?view=cm&fs=1&to=${PROFILE.email}&su=${subject}&body=${body}`,
      '_blank',
      'noopener,noreferrer'
    );
    setStatus('mailto');
    setFormState({ name: '', email: '', message: '', company: '' });
  };

  return (
    <section id="contact" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading
          index="06"
          eyebrow="Contact"
          title="Let's build something impactful."
          subtitle="Available for internships, AI/ML collaborations, and full-stack software development roles."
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
                  {status === 'sending' ? 'Opening Mail...' : 'Send Message'}
                  <Send className="h-4 w-4" />
                </button>
              </MagneticButton>

              {status === 'sent' && (
                <p className="font-mono text-xs text-[#B9F36B]">
                  Message sent! Thanks for reaching out.
                </p>
              )}
              {status === 'mailto' && (
                <p className="font-mono text-xs text-[#B9F36B]">
                  Mail client launched! Looking forward to connecting.
                </p>
              )}
              {status === 'error' && (
                <p className="font-mono text-xs text-rose-400">
                  Please check your details and try again.
                </p>
              )}
            </div>
            </form>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
