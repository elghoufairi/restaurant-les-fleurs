import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarDays, CheckCircle2, Clock, Users, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { ArchwayIcon, CandlelightIcon, LotusBlossomIcon } from './LuxuryIcons';

interface ReservationModalProps {
  open: boolean;
  onClose: () => void;
}

export function ReservationModal({ open, onClose }: ReservationModalProps) {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [guests, setGuests] = useState(2);
  const [date, setDate] = useState('2026-12-12');
  const [time, setTime] = useState('20:30');
  const [seating, setSeating] = useState(t.reservation.seatingOptions[0]);
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    setSeating(t.reservation.seatingOptions[0]);
  }, [t.reservation.seatingOptions]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    onClose();
  };

  const seatingIcons = [LotusBlossomIcon, CandlelightIcon, ArchwayIcon];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-noir-950/85 p-4 backdrop-blur-md"
          onClick={resetAndClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="reservation-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-gold-400/40 bg-noir-900 p-6 text-white shadow-luxury sm:p-9"
          >
            <button
              type="button"
              onClick={resetAndClose}
              aria-label={t.reservation.closeBtn}
              className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold-400/30 text-warmgray transition hover:border-gold-400 hover:text-gold-400"
            >
              <X className="h-4 w-4" strokeWidth={1.4} />
            </button>

            {submitted ? (
              <div className="py-8 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold-400/45 bg-gold-400/15 text-gold-400">
                  <CheckCircle2 className="h-7 w-7" strokeWidth={1.4} />
                </div>
                <h3 className="mt-5 font-serif text-3xl text-white">
                  {t.reservation.successTitle}
                </h3>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-warmgray">
                  {t.reservation.successBody}
                </p>
                <div className="mx-auto mt-6 max-w-sm rounded-2xl border border-gold-400/25 bg-noir-800 p-4 text-left text-xs text-warmgray space-y-1.5">
                  <p>
                    <strong className="text-gold-400">{name}</strong> · {guests}{' '}
                    {guests === 1 ? t.reservation.guestWord : t.reservation.guestsWord}
                  </p>
                  <p>
                    {date} · {time} · {seating}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="mt-7 rounded-full bg-gold-400 px-8 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-noir-900 transition hover:bg-gold-300 hover:shadow-goldGlow"
                >
                  {t.reservation.closeBtn}
                </button>
              </div>
            ) : (
              <>
                <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-flame-400" />
                  {t.reservation.eyebrow}
                </span>
                <h2
                  id="reservation-modal-title"
                  className="mt-2 font-serif text-3xl font-medium text-white sm:text-4xl"
                >
                  {t.reservation.title}
                </h2>
                <p className="mt-1.5 text-sm text-warmgray">{t.reservation.subtitle}</p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-3">
                    <label className="block">
                      <span className="mb-1.5 flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-gold-400">
                        <CalendarDays className="h-3.5 w-3.5" strokeWidth={1.4} aria-hidden="true" />
                        {t.reservation.dateLabel}
                      </span>
                      <input
                        type="date"
                        required
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full rounded-xl border border-gold-400/30 bg-noir-800 px-3 py-2.5 text-sm text-white focus:border-gold-400 focus:outline-none"
                      />
                    </label>

                    <label className="block">
                      <span className="mb-1.5 flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-gold-400">
                        <Clock className="h-3.5 w-3.5" strokeWidth={1.4} aria-hidden="true" />
                        {t.reservation.timeLabel}
                      </span>
                      <select
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="w-full rounded-xl border border-gold-400/30 bg-noir-800 px-3 py-2.5 text-sm text-white focus:border-gold-400 focus:outline-none"
                      >
                        {['12:30', '13:30', '19:30', '20:30', '21:30', '22:00'].map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="block">
                      <span className="mb-1.5 flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-gold-400">
                        <Users className="h-3.5 w-3.5" strokeWidth={1.4} aria-hidden="true" />
                        {t.reservation.guestsLabel}
                      </span>
                      <select
                        value={guests}
                        onChange={(e) => setGuests(Number(e.target.value))}
                        className="w-full rounded-xl border border-gold-400/30 bg-noir-800 px-3 py-2.5 text-sm text-white focus:border-gold-400 focus:outline-none"
                      >
                        {[1, 2, 3, 4, 5, 6, 8, 10].map((num) => (
                          <option key={num} value={num}>
                            {num} {num === 1 ? t.reservation.guestWord : t.reservation.guestsWord}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <div>
                    <span className="mb-2 block text-[11px] uppercase tracking-[0.16em] text-gold-400">
                      {t.reservation.seatingLabel}
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {t.reservation.seatingOptions.map((opt, idx) => {
                        const SeatingIcon = seatingIcons[idx % seatingIcons.length];
                        const active = seating === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setSeating(opt)}
                            className={`group flex flex-col items-center justify-center gap-1.5 rounded-xl border px-2.5 py-2.5 text-center text-xs transition ${
                              active
                                ? 'border-gold-400 bg-gold-400/20 text-gold-300'
                                : 'border-gold-400/20 bg-noir-800 text-warmgray hover:border-gold-400/45'
                            }`}
                          >
                            <SeatingIcon
                              size={16}
                              className={`transition-transform duration-300 group-hover:scale-110 ${
                                active ? 'text-gold-400' : 'text-gold-400/70'
                              }`}
                            />
                            <span>{opt}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 block text-[11px] uppercase tracking-[0.16em] text-gold-400">
                        {t.reservation.nameLabel}
                      </span>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Amina Benali"
                        className="w-full rounded-xl border border-gold-400/30 bg-noir-800 px-3.5 py-2.5 text-sm text-white placeholder:text-warmgray/45 focus:border-gold-400 focus:outline-none"
                      />
                    </label>

                    <label className="block">
                      <span className="mb-1.5 block text-[11px] uppercase tracking-[0.16em] text-gold-400">
                        {t.reservation.phoneLabel}
                      </span>
                      <input
                        type="text"
                        required
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder="+212 6 XX XX XX XX"
                        className="w-full rounded-xl border border-gold-400/30 bg-noir-800 px-3.5 py-2.5 text-sm text-white placeholder:text-warmgray/45 focus:border-gold-400 focus:outline-none"
                      />
                    </label>
                  </div>

                  <label className="block">
                    <span className="mb-1.5 block text-[11px] uppercase tracking-[0.16em] text-gold-400">
                      {t.reservation.notesLabel}
                    </span>
                    <textarea
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={t.reservation.notesPlaceholder}
                      className="w-full rounded-xl border border-gold-400/30 bg-noir-800 px-3.5 py-2.5 text-sm text-white placeholder:text-warmgray/45 focus:border-gold-400 focus:outline-none"
                    />
                  </label>

                  <button
                    type="submit"
                    className="mt-2 w-full rounded-full bg-gold-400 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-noir-900 transition hover:bg-gold-300 hover:shadow-goldGlow"
                  >
                    {t.reservation.confirmBtn}
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
