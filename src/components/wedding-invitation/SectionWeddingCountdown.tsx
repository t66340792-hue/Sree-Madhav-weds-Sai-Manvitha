import { useCountdown } from "@/hooks/useCountdown";
import { weddingData } from "@/config/wedding";
import { Sparkles, Heart } from "lucide-react";
import { CountdownScratchCard } from "@/components/wedding-invitation/CountdownScratchCard";

export function SectionWeddingCountdown() {
  const { days, hours, minutes, seconds, isPast } = useCountdown(weddingData.weddingDate);

  return (
    <section
      id="countdown"
      className="relative w-full py-20 px-4 select-none overflow-hidden flex flex-col items-center justify-center text-center"
      style={{
        background:
          "radial-gradient(ellipse at 50% 35%, rgba(200, 155, 60, 0.16) 0%, rgba(249, 247, 222, 0.98) 75%), #F9F7DE",
      }}
    >
      {/* Background Ornate Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] bg-[#d4af37]/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Decorative Golden Top Line */}
      <div className="flex items-center justify-center gap-3 mb-6">
        <div className="h-[1px] w-12 sm:w-20 bg-gradient-to-r from-transparent to-[#d4af37]" />
        <Sparkles className="w-4 h-4 text-[#b8860b] animate-pulse" />
        <div className="h-[1px] w-12 sm:w-20 bg-gradient-to-l from-transparent to-[#d4af37]" />
      </div>

      {/* Couple Calligraphy & Auspicious Subtitle */}
      <span className="font-serif text-xs uppercase tracking-[0.3em] text-[#8B6518] font-semibold mb-2">
        Counting Down to the Auspicious Muhurtham
      </span>

      <h2 className="font-script text-4xl sm:text-5xl text-[#8B1E2B] mb-2 drop-shadow-[0_2px_8px_rgba(200,155,60,0.25)]">
        {weddingData.groom} &amp; {weddingData.bride}
      </h2>

      <p className="font-serif text-xs sm:text-sm text-[#5A3E28] uppercase tracking-widest mb-8 max-w-md mx-auto">
        {weddingData.displayWeddingDate} &bull; {weddingData.mainVenue}
      </p>

      {/* Golden Scratch Card wrapping the Countdown Digits */}
      {isPast ? (
        <div className="p-8 rounded-3xl bg-gradient-to-b from-[#2e0915]/90 to-[#140208]/95 border-2 border-[#d4af37]/60 shadow-2xl max-w-md mx-auto">
          <Heart className="w-10 h-10 text-[#ffd700] mx-auto mb-3 animate-pulse" fill="#ffd700" />
          <p className="font-serif text-2xl sm:text-3xl font-bold text-[#ffd700] tracking-wide uppercase">
            The Wedding Celebrations Have Begun!
          </p>
          <p className="font-body text-xs sm:text-sm text-[#e8c07d]/80 mt-2">
            Blessing the couple with eternal joy, love & togetherness.
          </p>
        </div>
      ) : (
        <CountdownScratchCard>
          <div className="flex items-center justify-center gap-2.5 sm:gap-4 max-w-lg mx-auto py-3 px-3">
            <CountdownCard value={days} label="Days" />
            <Colon />
            <CountdownCard value={hours} label="Hours" />
            <Colon />
            <CountdownCard value={minutes} label="Minutes" />
            <Colon />
            <CountdownCard value={seconds} label="Seconds" />
          </div>
        </CountdownScratchCard>
      )}

      {/* Decorative Bottom Divider */}
      <div className="flex items-center justify-center gap-3 mt-12">
        <div className="h-[1px] w-16 sm:w-28 bg-gradient-to-r from-transparent to-[#d4af37]/60" />
        <span className="text-[#b8860b] text-xs">✦</span>
        <div className="h-[1px] w-16 sm:w-28 bg-gradient-to-l from-transparent to-[#d4af37]/60" />
      </div>
    </section>
  );
}

function CountdownCard({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center min-w-[62px] sm:min-w-[80px]">
      <div
        className="w-full rounded-2xl py-3.5 sm:py-5 px-2 flex items-center justify-center border border-[#E5B94E]/60 transition-transform duration-300 hover:scale-105"
        style={{
          background:
            "linear-gradient(145deg, #6E1423 0%, #4A0D18 55%, #5C1120 100%)",
          boxShadow:
            "0 12px 26px rgba(74,13,24,0.35), 0 0 18px rgba(212,175,55,0.2), inset 0 1px 2px rgba(255,240,179,0.35)",
        }}
      >
        <span className="font-serif text-2xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-[#fff3b0] via-[#ffd700] to-[#d4af37] tabular-nums leading-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]">
          {String(value).padStart(2, "0")}
        </span>
      </div>
      <span className="mt-2.5 font-body text-[10px] sm:text-xs uppercase tracking-[0.2em] text-[#7A1C24] font-semibold">
        {label}
      </span>
    </div>
  );
}

function Colon() {
  return (
    <span className="font-serif text-xl sm:text-3xl font-bold text-[#9a731c] self-start mt-3.5 sm:mt-5 animate-pulse">
      :
    </span>
  );
}
