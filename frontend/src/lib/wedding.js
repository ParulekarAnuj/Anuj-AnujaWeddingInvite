// Wedding constants
export const WEDDING = {
  bride: "Anuja",
  groom: "Anuj",
  // 15 December 2026, 10:07 AM (IST)
  date: new Date("2026-12-15T10:07:00+05:30"),
  venue: {
    name: "Megh Malhar, Sayaji Hotel",
    city: "Kolhapur",
    address: "Sayaji Hotel Kolhapur, R S No 187/A/1, Kolhapur - Pune Highway, Ujalaiwadi, Kolhapur, Maharashtra 416004",
    mapsQuery: "Sayaji+Hotel+Kolhapur+Megh+Malhar",
    mapsLink: "https://www.google.com/maps/search/?api=1&query=Sayaji+Hotel+Kolhapur+Megh+Malhar",
    embed: "https://www.google.com/maps?q=Sayaji%20Hotel%20Kolhapur%20Megh%20Malhar&t=&z=15&ie=UTF8&iwloc=&output=embed"
  },
  events: [
    { name: "Haldi",     time: "10:00 AM", date: "13 Dec 2026", note: "A morning of turmeric, laughter and blessings." },
    { name: "Mehendi",   time: "4:00 PM",  date: "13 Dec 2026", note: "Intricate henna, music and the sweetness of anticipation." },
    { name: "Sangeet",   time: "7:30 PM",  date: "14 Dec 2026", note: "An evening of dance, song and family stories." },
    { name: "Wedding",   time: "10:07 AM", date: "15 Dec 2026", note: "The sacred vows at Megh Malhar Hall, Sayaji Hotel." },
    { name: "Reception", time: "7:00 PM",  date: "15 Dec 2026", note: "A celebration under Kolhapur skies." }
  ]
};

// Generate ICS file content
export function buildIcsFile() {
  const start = WEDDING.date;
  const end = new Date(start.getTime() + 3 * 60 * 60 * 1000); // 3-hour event

  const fmt = (d) =>
    d
      .toISOString()
      .replace(/[-:]/g, "")
      .replace(/\.\d{3}Z$/, "Z");

  const now = fmt(new Date());
  const uid = `anuj-anuja-wedding-${start.getTime()}@meghmalhar`;

  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//AnujAnuja//Wedding//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${uid}`,
    `DTSTAMP:${now}`,
    `DTSTART:${fmt(start)}`,
    `DTEND:${fmt(end)}`,
    "SUMMARY:Wedding of Anuj & Anuja",
    `LOCATION:${WEDDING.venue.name}, ${WEDDING.venue.city}`,
    "DESCRIPTION:With families' blessings, Anuj & Anuja invite you to celebrate their wedding.",
    "END:VEVENT",
    "END:VCALENDAR"
  ].join("\r\n");

  return ics;
}

export function downloadIcs() {
  const blob = new Blob([buildIcsFile()], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "Anuj-Anuja-Wedding.ics";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
