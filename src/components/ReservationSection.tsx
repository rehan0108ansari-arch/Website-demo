import { FormEvent, useMemo, useState } from 'react';
import { AlertCircle, CheckCircle2, Instagram, MessageCircle } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';

interface FormErrors {
  name?: string;
  phone?: string;
  date?: string;
  guests?: string;
}

interface ConfirmedBooking {
  name: string;
  phone: string;
  date: string;
  guests: number;
}

export function ReservationSection() {
  const todayStr = useMemo(() => new Date().toISOString().split('T')[0], []);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState(todayStr);
  const [guests, setGuests] = useState('2');
  const [errors, setErrors] = useState<FormErrors>({});
  const [confirmed, setConfirmed] = useState<ConfirmedBooking | null>(null);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!date) {
      nextErrors.date = 'Please pick a reservation date.';
    } else if (date < todayStr) {
      nextErrors.date = 'Please choose today or an upcoming date.';
    }
    const guestCount = Number(guests);
    if (!Number.isInteger(guestCount) || guestCount < 1 || guestCount > 12) {
      nextErrors.guests = 'Party size must be between 1 and 12 guests.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setConfirmed({
      name: name.trim(),
      phone: phone.trim(),
      date,
      guests: Number(guests),
    });
  };

  const whatsappBookingHref = confirmed
    ? `https://wa.me/${CAFE_INFO.whatsappNumber}?text=${encodeURIComponent(
        `Hi ${CAFE_INFO.name}! I'd like to confirm a table for ${confirmed.guests} guest(s) on ${confirmed.date}. Name: ${confirmed.name}, Phone: ${confirmed.phone}.`
      )}`
    : `https://wa.me/${CAFE_INFO.whatsappNumber}?text=${encodeURIComponent(
        `Hi ${CAFE_INFO.name}! I'd love to book a table or check today's availability.`
      )}`;

  return (
    <section id="reserve" className="py-14 sm:py-20 lg:py-28 bg-[#FAF7F2]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-stretch">
          {/* Left editorial intro + quick channels */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-sm font-medium text-[#3A5F4B] mb-2">
                Reservations &amp; Contact
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#2A1C16] leading-tight mb-4">
                Save a sunlit table on the veranda.
              </h2>
              <p className="text-[15px] sm:text-base text-[#5C4438] leading-relaxed mb-6 sm:mb-8">
                Walk-ins are always welcome at our indoor brew bar. For weekend brunches,
                garden seating, or groups of four or more, reserve ahead in under a minute.
              </p>
            </div>

            <div className="space-y-3.5 pt-6 border-t border-[#E4D9CB]">
              <p className="text-sm font-medium text-[#2A1C16]">
                Prefer a quick message?
              </p>
              <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-3">
                <a
                  href={whatsappBookingHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-xl bg-[#2E5A44] text-[#FAF7F2] text-sm font-medium whitespace-nowrap shrink-0 hover:bg-[#234735] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A5F4B]"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>Chat on WhatsApp</span>
                </a>

                <a
                  href={CAFE_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-xl border border-[#D8CBB8] bg-[#FFFDF9] text-[#2A1C16] text-sm font-medium whitespace-nowrap shrink-0 hover:bg-[#F3EDE3] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A5F4B]"
                >
                  <Instagram className="w-4 h-4 shrink-0" />
                  <span>{CAFE_INFO.instagramHandle}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right reservation form card */}
          <div className="lg:col-span-7 bg-[#FFFDF9] border border-[#E4D9CB] rounded-2xl p-5 sm:p-8">
            {confirmed ? (
              <div className="py-4 sm:py-6 space-y-5">
                <div className="inline-flex items-center gap-2 text-[#2E5A44] font-medium text-sm">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <span>Table Request Received</span>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#2A1C16]">
                  We look forward to hosting you, {confirmed.name}.
                </h3>

                <p className="text-sm sm:text-base text-[#5C4438] leading-relaxed">
                  Your request for{' '}
                  <span className="font-medium text-[#2A1C16] tabular-nums">
                    {confirmed.guests} {confirmed.guests === 1 ? 'guest' : 'guests'}
                  </span>{' '}
                  on{' '}
                  <span className="font-medium text-[#2A1C16] tabular-nums">
                    {confirmed.date}
                  </span>{' '}
                  has been logged. Our host desk will reach out on{' '}
                  <span className="font-medium text-[#2A1C16] tabular-nums">
                    {confirmed.phone}
                  </span>
                  .
                </p>

                <div className="pt-4 grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-3">
                  <a
                    href={whatsappBookingHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-xl bg-[#3A5F4B] text-[#FAF7F2] text-sm font-medium hover:bg-[#2D4C3B] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    <span>Send Copy via WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      setConfirmed(null);
                      setName('');
                      setPhone('');
                    }}
                    className="inline-flex items-center justify-center min-h-[46px] px-4 py-2.5 rounded-xl border border-[#D8CBB8] text-[#2A1C16] text-sm font-medium hover:bg-[#F3EDE3] transition-colors"
                  >
                    Make Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4 sm:space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <label
                      htmlFor="res-name"
                      className="block text-sm font-medium text-[#2A1C16] mb-1.5"
                    >
                      Name
                    </label>
                    <input
                      id="res-name"
                      type="text"
                      autoComplete="name"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                      }}
                      placeholder="Aarav Nair"
                      aria-invalid={Boolean(errors.name)}
                      className={`w-full h-[46px] px-3.5 rounded-xl bg-[#FAF7F2] border text-base sm:text-sm text-[#2A1C16] placeholder:text-[#968375] focus:outline-2 focus:outline-offset-0 focus:outline-[#3A5F4B] ${
                        errors.name ? 'border-[#B91C1C]' : 'border-[#D8CBB8]'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B91C1C]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="res-phone"
                      className="block text-sm font-medium text-[#2A1C16] mb-1.5"
                    >
                      Phone Number
                    </label>
                    <input
                      id="res-phone"
                      type="tel"
                      autoComplete="tel"
                      inputMode="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                      }}
                      placeholder="+91 98450 12345"
                      aria-invalid={Boolean(errors.phone)}
                      className={`w-full h-[46px] px-3.5 rounded-xl bg-[#FAF7F2] border text-base sm:text-sm text-[#2A1C16] placeholder:text-[#968375] tabular-nums focus:outline-2 focus:outline-offset-0 focus:outline-[#3A5F4B] ${
                        errors.phone ? 'border-[#B91C1C]' : 'border-[#D8CBB8]'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B91C1C]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="res-date"
                      className="block text-sm font-medium text-[#2A1C16] mb-1.5"
                    >
                      Preferred Date
                    </label>
                    <input
                      id="res-date"
                      type="date"
                      min={todayStr}
                      value={date}
                      onChange={(e) => {
                        setDate(e.target.value);
                        if (errors.date) setErrors((p) => ({ ...p, date: undefined }));
                      }}
                      aria-invalid={Boolean(errors.date)}
                      className={`w-full h-[46px] px-3.5 rounded-xl bg-[#FAF7F2] border text-base sm:text-sm text-[#2A1C16] tabular-nums appearance-none focus:outline-2 focus:outline-offset-0 focus:outline-[#3A5F4B] ${
                        errors.date ? 'border-[#B91C1C]' : 'border-[#D8CBB8]'
                      }`}
                    />
                    {errors.date && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B91C1C]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.date}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="res-guests"
                      className="block text-sm font-medium text-[#2A1C16] mb-1.5"
                    >
                      Guests
                    </label>
                    <select
                      id="res-guests"
                      value={guests}
                      onChange={(e) => {
                        setGuests(e.target.value);
                        if (errors.guests) setErrors((p) => ({ ...p, guests: undefined }));
                      }}
                      aria-invalid={Boolean(errors.guests)}
                      className={`w-full h-[46px] px-3.5 rounded-xl bg-[#FAF7F2] border text-base sm:text-sm text-[#2A1C16] tabular-nums focus:outline-2 focus:outline-offset-0 focus:outline-[#3A5F4B] ${
                        errors.guests ? 'border-[#B91C1C]' : 'border-[#D8CBB8]'
                      }`}
                    >
                      {[1, 2, 3, 4, 5, 6, 8, 10, 12].map((count) => (
                        <option key={count} value={count}>
                          {count} {count === 1 ? 'Guest' : 'Guests'}
                        </option>
                      ))}
                    </select>
                    {errors.guests && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B91C1C]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.guests}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-[#5C4438]">
                    Tables are held for 15 minutes past reservation time.
                  </p>

                  <button
                    type="submit"
                    className="w-full sm:w-auto min-h-[46px] px-6 py-3 rounded-xl bg-[#3A5F4B] text-[#FAF7F2] text-sm font-medium whitespace-nowrap shrink-0 hover:bg-[#2D4C3B] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A5F4B]"
                  >
                    Request Table
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
