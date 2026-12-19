import { useState } from "react";
import { submitRSVP } from "@/services/actions";
import { CheckCircle2, ChevronDown, ChevronUp, Loader2, Sparkles } from "lucide-react";

export function GuestRSVPForm() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [guestName, setGuestName] = useState("");
  const [contactInfo, setContactInfo] = useState("");
  const [response, setResponse] = useState<"attending" | "declined">("attending");
  const [accompanyingGuests, setAccompanyingGuests] = useState(0);
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (guestName.trim().length < 2) {
      setError("Please enter your full name (at least 2 characters).");
      return;
    }

    const usDigits = contactInfo.replace(/\D/g, "");
    if (usDigits.length !== 10) {
      setError("Please enter a valid 10-digit US phone number starting with +1.");
      return;
    }

    setIsSubmitting(true);
    try {
      const formattedUsPhone = `+1 ${usDigits}`;
      const result = await submitRSVP({
        data: {
          guestName: guestName.trim(),
          response,
          accompanyingGuests: response === "attending" ? accompanyingGuests : 0,
          contactInfo: formattedUsPhone,
          message: message.trim() || undefined,
        },
      });

      if (result?.success) {
        setConfirmation(
          result.message || `Thank you, ${guestName.trim()}! Your RSVP has been recorded.`
        );
      } else {
        setError(result?.error || "Unable to submit RSVP. Please try again.");
      }
    } catch (err) {
      console.error("RSVP submission error:", err);
      setError("Something went wrong while saving your RSVP. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isCollapsed) {
    return (
      <div className="absolute bottom-5 inset-x-3 sm:inset-x-5 z-20 flex justify-center pointer-events-auto">
        <button
          type="button"
          onClick={() => setIsCollapsed(false)}
          className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#8B1E2B] via-[#6E1423] to-[#8B1E2B] text-[#FFF3B0] border border-[#E5B94E] shadow-[0_10px_28px_rgba(0,0,0,0.55)] font-serif text-xs uppercase tracking-[0.22em] font-semibold flex items-center gap-2 hover:scale-105 active:scale-95 transition-all cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#FFD700]" />
          Open RSVP Form
          <ChevronUp className="w-4 h-4 text-[#FFD700]" />
        </button>
      </div>
    );
  }

  return (
    <div className="absolute bottom-4 inset-x-3 sm:inset-x-5 z-20 flex justify-center pointer-events-auto">
      <div className="w-full max-w-[420px] rounded-2xl bg-[#F9F7DE]/95 backdrop-blur-xl border-2 border-[#C89B3C] shadow-[0_16px_40px_rgba(0,0,0,0.65)] p-4 sm:p-5 text-[#3b2314]">
        {/* Header with collapse button */}
        <div className="flex items-center justify-between mb-2.5">
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#C89B3C]" />
            <span className="font-serif text-xs uppercase tracking-[0.25em] text-[#8B1E2B] font-bold">
              Kindly R.S.V.P.
            </span>
          </div>
          <button
            type="button"
            onClick={() => setIsCollapsed(true)}
            aria-label="Minimize RSVP Form"
            title="Minimize RSVP Form"
            className="p-1 rounded-full text-[#7A1C24]/70 hover:text-[#7A1C24] hover:bg-[#C89B3C]/15 transition-colors cursor-pointer"
          >
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>

        {confirmation ? (
          <div className="py-4 text-center flex flex-col items-center gap-2">
            <CheckCircle2 className="w-9 h-9 text-[#1e7a4c]" />
            <p className="font-serif text-base font-bold text-[#8B1E2B]">
              RSVP Confirmed
            </p>
            <p className="font-body text-xs sm:text-sm text-[#4a3520] leading-relaxed">
              {confirmation}
            </p>
            <button
              type="button"
              onClick={() => {
                setConfirmation(null);
                setGuestName("");
                setContactInfo("");
                setAccompanyingGuests(0);
                setMessage("");
              }}
              className="mt-2 text-[11px] font-serif uppercase tracking-wider text-[#8B1E2B] underline underline-offset-4 cursor-pointer"
            >
              Submit Another Response
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-2.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <input
                type="text"
                required
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="Your Full Name *"
                aria-label="Full Name"
                className="w-full rounded-xl bg-white/80 border border-[#C89B3C]/60 px-3 py-2 text-xs sm:text-sm text-[#3b2314] placeholder:text-[#7a6248]/70 focus:outline-none focus:border-[#8B1E2B]"
              />
              <div className="flex items-center w-full rounded-xl bg-white/80 border border-[#C89B3C]/60 focus-within:border-[#8B1E2B] overflow-hidden">
                <span className="pl-3 pr-2 py-2 text-xs sm:text-sm font-semibold text-[#8B1E2B] bg-[#C89B3C]/10 border-r border-[#C89B3C]/40 select-none">
                  +1
                </span>
                <input
                  type="tel"
                  required
                  inputMode="numeric"
                  maxLength={14}
                  value={contactInfo}
                  onChange={(e) => {
                    const digits = e.target.value.replace(/\D/g, "").slice(0, 10);
                    setContactInfo(digits);
                  }}
                  placeholder="US Phone (10 digits) *"
                  aria-label="US Phone Number starting with +1"
                  className="w-full bg-transparent px-2.5 py-2 text-xs sm:text-sm text-[#3b2314] placeholder:text-[#7a6248]/70 focus:outline-none"
                />
              </div>
            </div>

            {/* Attendance Toggle */}
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setResponse("attending")}
                className={`py-2 px-2.5 rounded-xl text-xs font-serif font-semibold tracking-wide border transition-all cursor-pointer ${
                  response === "attending"
                    ? "bg-[#8B1E2B] text-[#FFF3B0] border-[#8B1E2B] shadow-sm"
                    : "bg-white/70 text-[#5a3e28] border-[#C89B3C]/50 hover:border-[#8B1E2B]/60"
                }`}
              >
                Joyfully Accepts
              </button>
              <button
                type="button"
                onClick={() => setResponse("declined")}
                className={`py-2 px-2.5 rounded-xl text-xs font-serif font-semibold tracking-wide border transition-all cursor-pointer ${
                  response === "declined"
                    ? "bg-[#5a3e28] text-[#FFF3B0] border-[#5a3e28] shadow-sm"
                    : "bg-white/70 text-[#5a3e28] border-[#C89B3C]/50 hover:border-[#5a3e28]/60"
                }`}
              >
                Regretfully Declines
              </button>
            </div>

            {/* Accompanying Guests + Message */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {response === "attending" && (
                <select
                  value={accompanyingGuests}
                  onChange={(e) => setAccompanyingGuests(Number(e.target.value))}
                  aria-label="Additional Guests"
                  className="w-full rounded-xl bg-white/80 border border-[#C89B3C]/60 px-3 py-2 text-xs sm:text-sm text-[#3b2314] focus:outline-none focus:border-[#8B1E2B]"
                >
                  <option value={0}>Just Me (1 Guest)</option>
                  <option value={1}>+1 Guest (2 Total)</option>
                  <option value={2}>+2 Guests (3 Total)</option>
                  <option value={3}>+3 Guests (4 Total)</option>
                  <option value={4}>+4 Guests (5 Total)</option>
                  <option value={5}>+5 Guests (6 Total)</option>
                </select>
              )}
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Blessings / Note (Optional)"
                aria-label="Blessings or Note"
                className={`w-full rounded-xl bg-white/80 border border-[#C89B3C]/60 px-3 py-2 text-xs sm:text-sm text-[#3b2314] placeholder:text-[#7a6248]/70 focus:outline-none focus:border-[#8B1E2B] ${
                  response === "declined" ? "sm:col-span-2" : ""
                }`}
              />
            </div>

            {error && (
              <p className="text-[11px] font-medium text-[#9e1b24] text-center">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#8B1E2B] via-[#6E1423] to-[#8B1E2B] text-[#FFF3B0] border border-[#E5B94E]/80 font-serif text-xs uppercase tracking-[0.22em] font-bold shadow-md hover:brightness-110 active:scale-[0.99] transition-all flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Saving RSVP...
                </>
              ) : (
                "Confirm RSVP"
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
