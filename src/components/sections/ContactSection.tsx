import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { RESTAURANT_CONFIG } from '../../data/restaurantData';
import { WhatsAppCrestIcon } from '../ui/LuxuryIcons';
import { BotanicalDivider, RevealText } from '../ui/MotionPrimitives';

export function ContactSection() {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState<'reservation' | 'privateEvent' | 'menuInquiry' | 'other'>(
    'reservation'
  );
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  const whatsappHref = RESTAURANT_CONFIG.whatsappNumber
    ? `https://wa.me/${RESTAURANT_CONFIG.whatsappNumber.replace(/\D/g, '')}`
    : null;

  return (
    <section
      id="contact"
      className="section-anchor relative overflow-hidden border-t border-gold-400/20 bg-noir-900 text-white section-padding"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-flame-400/10 blur-3xl"
      />

      <div className="section-container relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <RevealText>
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-gold-400">
              <span className="h-1.5 w-1.5 rounded-full bg-flame-400" />
              {t.contact.eyebrow}
            </span>
          </RevealText>

          <RevealText delay={0.08}>
            <h2 className="mt-3 font-serif text-4xl font-light tracking-tight text-white sm:text-5xl lg:text-6xl">
              {t.contact.title}
            </h2>
          </RevealText>

          <BotanicalDivider tone="gold" className="my-6" />

          <p className="text-base leading-relaxed text-warmgray sm:text-lg">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Direct Concierge Channels */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="space-y-5 lg:col-span-5"
          >
            {/* Phone Card */}
            <div className="group rounded-2xl border border-gold-400/25 bg-noir-800 p-6 transition hover:border-gold-400/60">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold-400/40 bg-noir-900 text-gold-400 transition-transform duration-300 group-hover:scale-105">
                  <Phone className="h-4 w-4" strokeWidth={1.4} aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-400">
                    {t.contact.phoneLabel}
                  </p>
                  {RESTAURANT_CONFIG.phoneDisplay ? (
                    <a
                      href={`tel:${RESTAURANT_CONFIG.phoneDisplay.replace(/\s+/g, '')}`}
                      className="mt-1 block font-serif text-xl text-white transition hover:text-gold-400"
                    >
                      {RESTAURANT_CONFIG.phoneDisplay}
                    </a>
                  ) : (
                    <p className="mt-1 text-sm text-warmgray">
                      {t.contact.phonePlaceholder}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* WhatsApp Card */}
            <div className="group rounded-2xl border border-gold-400/25 bg-noir-800 p-6 transition hover:border-gold-400/60">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold-400/40 bg-noir-900 text-gold-400 transition-transform duration-300 group-hover:scale-105">
                  <WhatsAppCrestIcon size={18} />
                </div>
                <div className="flex-1">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-400">
                    {t.contact.whatsappLabel}
                  </p>
                  {whatsappHref ? (
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-2 rounded-full bg-gold-400 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-noir-900 transition hover:bg-gold-300 hover:shadow-goldGlow"
                    >
                      <WhatsAppCrestIcon size={15} />
                      <span>{t.contact.whatsappBtnActive}</span>
                    </a>
                  ) : (
                    <>
                      <button
                        type="button"
                        disabled
                        className="mt-3 inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-gold-400/30 bg-noir-900 px-4 py-2 text-xs font-medium text-warmgray"
                      >
                        <WhatsAppCrestIcon size={15} className="text-flame-400" />
                        <span>{t.contact.whatsappBtnPlaceholder}</span>
                      </button>
                      <p className="mt-2 text-xs leading-relaxed text-warmgray/75">
                        {t.contact.whatsappPlaceholderNote}
                      </p>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Email Card */}
            <div className="group rounded-2xl border border-gold-400/25 bg-noir-800 p-6 transition hover:border-gold-400/60">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold-400/40 bg-noir-900 text-gold-400 transition-transform duration-300 group-hover:scale-105">
                  <Mail className="h-4 w-4" strokeWidth={1.4} aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-400">
                    {t.contact.emailLabel}
                  </p>
                  <p className="mt-1 text-sm text-warmgray">
                    {RESTAURANT_CONFIG.emailPlaceholder ?? t.contact.form.emailPlaceholder}
                  </p>
                </div>
              </div>
            </div>

            {/* Google Maps Directions Card */}
            <a
              href={RESTAURANT_CONFIG.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-2xl border border-gold-400/35 bg-noir-800 p-6 transition hover:border-gold-400 hover:shadow-goldGlow"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold-400/40 bg-noir-900 text-gold-400 transition-transform duration-300 group-hover:scale-105">
                  <MapPin className="h-4 w-4 text-flame-400" strokeWidth={1.4} aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-400">
                    {t.contact.directionsLabel}
                  </p>
                  <p className="mt-1 font-serif text-lg text-white group-hover:text-gold-300">
                    {RESTAURANT_CONFIG.name} — Casablanca
                  </p>
                </div>
              </div>
              <ArrowRight
                className="h-4 w-4 text-gold-400 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.4}
                aria-hidden="true"
              />
            </a>
          </motion.div>

          {/* Interactive Contact Form on Cream (#F5F1E8) Secondary Surface */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="rounded-3xl border border-gold-400/40 bg-cream-100 p-7 text-noir-900 shadow-luxury sm:p-10 lg:col-span-7"
          >
            {submitted ? (
              <div className="flex h-full min-h-[360px] flex-col items-center justify-center text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-gold-400 bg-noir-900 text-gold-400">
                  <CheckCircle2 className="h-7 w-7" strokeWidth={1.4} />
                </div>
                <h3 className="mt-5 font-serif text-3xl font-medium text-noir-900">
                  {t.contact.form.successTitle}
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-noir-700">
                  {t.contact.form.successBody}
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-7 rounded-full border border-gold-400 bg-noir-900 px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold-400 transition hover:bg-noir-800 hover:shadow-goldGlow"
                >
                  {t.contact.form.sendAnother}
                </button>
              </div>
            ) : (
              <>
                <h3 className="font-serif text-3xl font-medium text-noir-900">
                  {t.contact.form.title}
                </h3>

                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.16em] text-noir-900">
                        {t.contact.form.nameLabel}
                      </span>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t.contact.form.namePlaceholder}
                        className="w-full rounded-xl border border-noir-900/15 bg-cream-50 px-4 py-3 text-sm text-noir-900 placeholder:text-noir-700/45 focus:border-gold-400 focus:bg-white focus:outline-none"
                      />
                    </label>

                    <label className="block">
                      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.16em] text-noir-900">
                        {t.contact.form.emailLabel}
                      </span>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t.contact.form.emailPlaceholder}
                        className="w-full rounded-xl border border-noir-900/15 bg-cream-50 px-4 py-3 text-sm text-noir-900 placeholder:text-noir-700/45 focus:border-gold-400 focus:bg-white focus:outline-none"
                      />
                    </label>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.16em] text-noir-900">
                        {t.contact.form.phoneLabel}
                      </span>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={t.contact.form.phonePlaceholder}
                        className="w-full rounded-xl border border-noir-900/15 bg-cream-50 px-4 py-3 text-sm text-noir-900 placeholder:text-noir-700/45 focus:border-gold-400 focus:bg-white focus:outline-none"
                      />
                    </label>

                    <label className="block">
                      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.16em] text-noir-900">
                        {t.contact.form.subjectLabel}
                      </span>
                      <select
                        value={subject}
                        onChange={(e) =>
                          setSubject(
                            e.target.value as
                              | 'reservation'
                              | 'privateEvent'
                              | 'menuInquiry'
                              | 'other'
                          )
                        }
                        className="w-full rounded-xl border border-noir-900/15 bg-cream-50 px-4 py-3 text-sm text-noir-900 focus:border-gold-400 focus:bg-white focus:outline-none"
                      >
                        <option value="reservation">
                          {t.contact.form.subjectOptions.reservation}
                        </option>
                        <option value="privateEvent">
                          {t.contact.form.subjectOptions.privateEvent}
                        </option>
                        <option value="menuInquiry">
                          {t.contact.form.subjectOptions.menuInquiry}
                        </option>
                        <option value="other">{t.contact.form.subjectOptions.other}</option>
                      </select>
                    </label>
                  </div>

                  <label className="block">
                    <span className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.16em] text-noir-900">
                      {t.contact.form.messageLabel}
                    </span>
                    <textarea
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={t.contact.form.messagePlaceholder}
                      className="w-full rounded-xl border border-noir-900/15 bg-cream-50 px-4 py-3 text-sm text-noir-900 placeholder:text-noir-700/45 focus:border-gold-400 focus:bg-white focus:outline-none"
                    />
                  </label>

                  <button
                    type="submit"
                    className="group inline-flex w-full items-center justify-center gap-3 rounded-full border border-gold-400 bg-noir-900 px-7 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-gold-400 transition hover:bg-noir-800 hover:shadow-goldGlow"
                  >
                    <Send
                      className="h-4 w-4 text-flame-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.4}
                      aria-hidden="true"
                    />
                    <span>{t.contact.form.submitBtn}</span>
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
