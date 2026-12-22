import { MapPin } from "lucide-react";
import { weddingData } from "@/config/wedding";

const venueList = [
  {
    title: "Cocktail",
    dateTime: "Saturday, 20th February 2027 • 6:00 PM Onwards",
    venue: "The Bliss Pavilion Hall",
    address: "4381 US-377, Aubrey, TX 76227",
    note: "Dinner Follows • Dress: Glam / Indo Western",
    mapUrl: weddingData.mainMapUrl,
  },
  {
    title: "Haldi & Pellikoduku",
    dateTime: "Sunday, 21st February 2027 • 8:30 AM & 11:10 AM",
    venue: "The Bliss Ranch House",
    address: "4381 US-377, Aubrey, TX 76227",
    note: "Lunch Follows",
    mapUrl: weddingData.mainMapUrl,
  },
  {
    title: "Muhurtham",
    dateTime: "Wednesday, 24th February 2027 • 11:40 AM Onwards",
    venue: "The Bliss Signature Hall",
    address: "4381 US-377, Aubrey, TX 76227",
    note: "Breakfast & Lunch Follows • Dress: Traditional Wear",
    mapUrl: weddingData.mainMapUrl,
  },
];

export function SectionVenues() {
  return (
    <section
      id="venues"
      className="relative w-full bg-[#F9F7DE] py-16 sm:py-20 px-4 select-none overflow-hidden flex flex-col items-center justify-center"
    >
      {/* Header */}
      <div className="text-center mb-8 sm:mb-10">
        <span className="font-body text-[11px] sm:text-xs uppercase tracking-[0.38em] text-[#8B6518] font-semibold block mb-1.5">
          Where to Find Us
        </span>
        <h2 className="font-script text-5xl sm:text-6xl text-[#8B1E2B] leading-none">
          Venues
        </h2>
        <div className="flex items-center justify-center gap-3 mt-4">
          <div className="h-[1px] w-16 sm:w-24 bg-[#C89B3C]/60" />
          <span className="text-[#C89B3C] text-xs">✦</span>
          <div className="h-[1px] w-16 sm:w-24 bg-[#C89B3C]/60" />
        </div>
      </div>

      {/* Venue Cards */}
      <div className="w-full max-w-[460px] md:max-w-[540px] flex flex-col gap-5">
        {venueList.map((item) => (
          <div
            key={item.title}
            className="w-full rounded-2xl bg-[#FAF8E6] border-[1.5px] border-[#C89B3C]/75 shadow-[0_12px_30px_rgba(139,30,43,0.08)] px-6 py-7 sm:px-8 sm:py-8 text-center flex flex-col items-center justify-center"
          >
            <h3 className="font-script text-4xl sm:text-[42px] text-[#8B1E2B] mb-2 leading-tight">
              {item.title}
            </h3>
            <p className="font-serif text-sm sm:text-base text-[#5A3E28] font-semibold">
              {item.venue}
            </p>
            <p className="font-serif text-xs sm:text-sm text-[#66693B] mt-0.5">
              {item.address}
            </p>
            <p className="font-body text-xs text-[#66693B]/90 mt-2">
              {item.dateTime}
            </p>
            <p className="font-body text-[11px] text-[#8B6518] mt-0.5">
              {item.note}
            </p>

            <a
              href={item.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-body uppercase tracking-[0.22em] text-[#8B1E2B] hover:text-[#6E1423] font-semibold transition-colors"
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>View on Google Maps</span>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
