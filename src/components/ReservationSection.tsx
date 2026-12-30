import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle2, MessageCircle, Phone } from "lucide-react";
import { CAFE_INFO, buildWhatsAppUrl } from "../data/cafeData";

interface ReservationEnquiry {
  id: string;
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  notes: string;
  createdAt: string;
}

interface ReservationSectionProps {
  prefillNotes: string;
  prefillNonce: number;
}

const STORAGE_KEY = "mbs_cafe_recent_enquiries";

function loadSavedEnquiries(): ReservationEnquiry[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, 3) : [];
  } catch {
    return [];
  }
}

export function ReservationSection({
  prefillNotes,
  prefillNonce,
}: ReservationSectionProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submittedEnquiry, setSubmittedEnquiry] =
    useState<ReservationEnquiry | null>(null);
  const [recentEnquiries, setRecentEnquiries] = useState<ReservationEnquiry[]>(
    () => loadSavedEnquiries()
  );

  useEffect(() => {
    if (prefillNotes && prefillNonce > 0) {
      setNotes(prefillNotes);
      setSubmittedEnquiry(null);
    }
  }, [prefillNotes, prefillNonce]);

  const activeMessageData = submittedEnquiry
    ? submittedEnquiry
    : { name, guests, date, time, notes };

  const waMessage = `Hello MB's Cafe, I would like to enquire about a table reservation.${
    activeMessageData.name.trim() ? ` Name: ${activeMessageData.name.trim()}.` : ""
  }${
    activeMessageData.guests.trim()
      ? ` Guests: ${activeMessageData.guests.trim()}.`
      : ""
  }${
    activeMessageData.date.trim() ? ` Date: ${activeMessageData.date.trim()}.` : ""
  }${
    activeMessageData.time.trim() ? ` Time: ${activeMessageData.time.trim()}.` : ""
  }${
    activeMessageData.notes.trim()
      ? ` Notes: ${activeMessageData.notes.trim()}.`
      : ""
  }`;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    const cleanedPhone = phone.replace(/\D/g, "");
    if (!name.trim()) {
      setError("Please enter your full name.");
      return;
    }
    const isValidIndianMobile =
      cleanedPhone.length === 10 ||
      (cleanedPhone.length === 12 && cleanedPhone.startsWith("91"));
    if (!isValidIndianMobile) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (!date) {
      setError("Please choose a preferred date.");
      return;
    }
    if (!time) {
      setError("Please choose a preferred time.");
      return;
    }
    const guestCount = Number(guests);
    if (
      !guests ||
      !Number.isInteger(guestCount) ||
      guestCount < 1 ||
      guestCount > 60
    ) {
      setError("Please enter a whole number of guests between 1 and 60.");
      return;
    }

    const entry: ReservationEnquiry = {
      id: String(Date.now()),
      name: name.trim(),
      phone: cleanedPhone.slice(-10),
      date,
      time,
      guests: String(guestCount),
      notes: notes.trim(),
      createdAt: new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
      }),
    };

    const next = [entry, ...recentEnquiries].slice(0, 3);
    setRecentEnquiries(next);
    setSubmittedEnquiry(entry);

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota restrictions
    }

    setName("");
    setPhone("");
    setDate("");
    setTime("");
    setGuests("");
    setNotes("");
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-1.5">
        <span className="text-[13px] font-medium text-light-accent tracking-wide">
          Table Enquiry
        </span>
        <h2 className="font-headline text-[28px] sm:text-[34px] leading-[1.2] font-bold text-espresso text-balance">
          Your Table Is Waiting.
        </h2>
        <p className="text-sm sm:text-[15px] text-light-on-surface-variant max-w-md">
          Send a table or celebration enquiry. Our team will confirm availability by phone or WhatsApp.
        </p>
      </div>

      <form
        id="mobResForm"
        noValidate
        onSubmit={handleSubmit}
        className="bg-light-surface-card rounded-[24px] p-5 sm:p-7 border border-light-outline-variant/60 flex flex-col gap-4"
      >
        <label className="flex flex-col gap-1.5">
          <span className="text-[13px] font-medium text-espresso">
            Customer Name *
          </span>
          <input
            id="mobName"
            type="text"
            required
            value={name}
            onChange={(e) => {
              setSubmittedEnquiry(null);
              setName(e.target.value);
            }}
            placeholder="Your full name"
            className="w-full min-h-[44px] rounded-xl bg-light-surface border border-light-outline/60 px-3.5 py-2.5 text-[15px] text-espresso placeholder:text-light-outline/70 focus:border-light-secondary transition-colors"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="text-[13px] font-medium text-espresso">
            Mobile Number *
          </span>
          <input
            id="mobPhone"
            type="tel"
            inputMode="numeric"
            required
            value={phone}
            onChange={(e) => {
              setSubmittedEnquiry(null);
              setPhone(e.target.value);
            }}
            placeholder="10-digit mobile"
            className="w-full min-h-[44px] rounded-xl bg-light-surface border border-light-outline/60 px-3.5 py-2.5 text-[15px] text-espresso tabular-nums placeholder:text-light-outline/70 focus:border-light-secondary transition-colors"
          />
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label className="flex flex-col gap-1.5">
            <span className="text-[13px] font-medium text-espresso">Date *</span>
            <input
              id="mobDate"
              type="date"
              required
              value={date}
              onChange={(e) => {
                setSubmittedEnquiry(null);
                setDate(e.target.value);
              }}
              className="w-full min-h-[44px] rounded-xl bg-light-surface border border-light-outline/60 px-3.5 py-2.5 text-sm text-espresso tabular-nums focus:border-light-secondary transition-colors"
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-[13px] font-medium text-espresso">Time *</span>
            <input
              id="mobTime"
              type="time"
              required
              value={time}
              onChange={(e) => {
                setSubmittedEnquiry(null);
                setTime(e.target.value);
              }}
              className="w-full min-h-[44px] rounded-xl bg-light-surface border border-light-outline/60 px-3.5 py-2.5 text-sm text-espresso tabular-nums focus:border-light-secondary transition-colors"
            />
          </label>
        </div>

        <label className="flex flex-col gap-1.5">
          <span className="text-[13px] font-medium text-espresso">
            Number of Guests *
          </span>
          <input
            id="mobGuests"
            type="number"
            min="1"
            max="60"
            step="1"
            required
            value={guests}
            onChange={(e) => {
              setSubmittedEnquiry(null);
              setGuests(e.target.value);
            }}
            placeholder="e.g. 4"
            className="w-full min-h-[44px] rounded-xl bg-light-surface border border-light-outline/60 px-3.5 py-2.5 text-[15px] text-espresso tabular-nums placeholder:text-light-outline/70 focus:border-light-secondary transition-colors"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="text-[13px] font-medium text-espresso">
            Special Requests
          </span>
          <textarea
            id="mobNotes"
            rows={2}
            value={notes}
            onChange={(e) => {
              setSubmittedEnquiry(null);
              setNotes(e.target.value);
            }}
            placeholder="Optional notes (e.g. birthday setup, seating preference)..."
            className="w-full rounded-xl bg-light-surface border border-light-outline/60 px-3.5 py-2.5 text-[15px] text-espresso placeholder:text-light-outline/70 focus:border-light-secondary transition-colors resize-y"
          />
        </label>

        {error && (
          <p
            role="alert"
            className="rounded-xl bg-orange-tint border border-light-error/30 px-3.5 py-2.5 text-sm font-medium text-light-error"
          >
            {error}
          </p>
        )}

        <button
          type="submit"
          className="w-full min-h-[48px] rounded-full bg-light-accent text-light-on-accent py-3 text-[15px] font-medium hover:opacity-90 active:scale-[0.99] transition-all cursor-pointer"
        >
          Send Reservation Enquiry
        </button>

        <div className="grid grid-cols-2 gap-3">
          <a
            href={buildWhatsAppUrl(waMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] rounded-full bg-light-secondary text-light-on-secondary py-2.5 px-3 text-[13px] font-medium hover:opacity-90 transition-opacity whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
          <a
            href={CAFE_INFO.phoneHref}
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] rounded-full bg-light-surface-container text-espresso py-2.5 px-3 text-[13px] font-medium hover:bg-light-surface-container-high transition-colors whitespace-nowrap"
          >
            <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Call Café</span>
          </a>
        </div>

        {submittedEnquiry && (
          <div
            role="status"
            className="rounded-xl bg-teal-tint p-4 text-sm text-espresso flex items-start gap-2.5 border border-light-secondary/20"
          >
            <CheckCircle2
              className="w-5 h-5 text-light-secondary shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="flex flex-col gap-1.5">
              <p className="leading-relaxed">
                Thank you for contacting MB's Cafe! Your reservation enquiry has been received. Our team will contact you to confirm availability.
              </p>
              <a
                href={buildWhatsAppUrl(waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-light-secondary underline underline-offset-4 self-start"
              >
                Send these details on WhatsApp for faster confirmation
              </a>
            </div>
          </div>
        )}
      </form>

      {recentEnquiries.length > 0 && (
        <div className="pt-2">
          <p className="text-xs font-medium text-light-on-surface-variant mb-2">
            Your recent enquiries (saved on this device)
          </p>
          <ul className="divide-y divide-light-outline-variant/40 rounded-2xl bg-light-surface-card border border-light-outline-variant/50 px-4">
            {recentEnquiries.map((entry) => (
              <li
                key={entry.id}
                className="py-2.5 flex items-center justify-between gap-3 text-xs sm:text-sm"
              >
                <div className="min-w-0 truncate text-espresso">
                  <span className="font-medium">{entry.name}</span>
                  <span aria-hidden="true"> · </span>
                  <span className="tabular-nums">{entry.guests} guests</span>
                  <span aria-hidden="true"> · </span>
                  <span className="tabular-nums text-light-on-surface-variant">
                    {entry.date} at {entry.time}
                  </span>
                </div>
                <span className="text-[11px] text-light-on-surface-variant shrink-0 tabular-nums">
                  {entry.createdAt}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
