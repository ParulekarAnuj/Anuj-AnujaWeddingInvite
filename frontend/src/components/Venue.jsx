import React from "react";
import { WEDDING } from "../lib/wedding";
import { OrnamentDivider } from "./OrnamentDivider";
import { MapPin, ExternalLink } from "lucide-react";

const HOTEL_IMG =
  "https://cf.bstatic.com/xdata/images/hotel/max1024x768/49644001.jpg?k=36ca33932725593d716f05a6a437c755eb3fd2faec9a88043a788709c5590e32&o=";

export const Venue = () => {
  return (
    <section
      data-testid="venue-section"
      className="relative w-full bg-[#FFFBF2] py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="text-center">
          <p className="font-script text-3xl text-[#611116]">Where we say yes</p>
          <h2 className="mt-3 font-heading text-4xl md:text-5xl text-[#2C1E16]">The Venue</h2>
          <div className="mt-6">
            <OrnamentDivider />
          </div>
        </div>

        <div className="mt-16 grid md:grid-cols-5 gap-10 items-stretch">
          <div className="md:col-span-2 border border-[#C5A059]/50 p-2 bg-[#FDF8ED]">
            <img
              src={HOTEL_IMG}
              alt="Sayaji Hotel Kolhapur"
              className="w-full h-72 md:h-full object-cover"
            />
          </div>

          <div className="md:col-span-3 flex flex-col">
            <div className="border border-[#C5A059]/50 p-2 bg-[#FDF8ED] flex-1">
              <iframe
                data-testid="venue-map"
                title="Sayaji Hotel Kolhapur — Megh Malhar"
                src={WEDDING.venue.embed}
                width="100%"
                height="100%"
                style={{ minHeight: 320, border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>

        <div className="mt-12 grid md:grid-cols-2 gap-8 border-t border-[#C5A059]/40 pt-10">
          <div>
            <p className="flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-[#5C4B41]">
              <MapPin size={14} strokeWidth={1.5} className="text-[#C5A059]" />
              Venue
            </p>
            <h3 className="mt-3 font-heading text-3xl text-[#611116]">
              {WEDDING.venue.name}
            </h3>
            <p className="mt-2 text-[#5C4B41] max-w-md leading-relaxed">
              {WEDDING.venue.address}
            </p>
          </div>

          <div className="flex md:justify-end md:items-end">
            <a
              data-testid="venue-directions-btn"
              href={WEDDING.venue.mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 border border-[#611116] text-[#611116] hover:bg-[#611116] hover:text-[#FFFBF2] uppercase tracking-[0.35em] text-[11px] md:text-xs px-8 py-4 rounded-sm"
            >
              <span>Get Directions</span>
              <ExternalLink size={14} strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Venue;
