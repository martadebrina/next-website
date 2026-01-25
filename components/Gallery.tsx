import React, { useEffect, useMemo, useState } from "react";

type EventItem = {
  title: string;
  color: string;
  images: string[];
};

const ROTATE_MS = 2500;

function EventCard({ ev, tick }: { ev: EventItem; tick: number }) {
  const len = ev.images.length;

  const idx = len > 0 ? tick % len : 0;
  const prevIdx = len > 0 ? (idx - 1 + len) % len : 0;

  const currentSrc = ev.images[idx];
  const previousSrc = ev.images[prevIdx];

  // Preload images for smooth transitions
  useEffect(() => {
    ev.images.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, [ev.images]);

  return (
    <div className="group relative h-[450px] overflow-hidden rounded-[2.5rem] shadow-xl transition-all hover:-translate-y-2">
      {/* layer bawah (previous) */}
      <img
        src={previousSrc}
        alt={ev.title}
        className="absolute inset-0 w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
      />

      {/* layer atas (current) -> fade in */}
      <img
        key={currentSrc}
        src={currentSrc}
        alt={ev.title}
        className="absolute inset-0 w-full h-full object-cover opacity-0 animate-fadeIn
                   grayscale-[20%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
      />

      {/* overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-blue-900/90 via-transparent to-transparent opacity-60 group-hover:opacity-100 transition-opacity" />

      {/* text */}
      <div className="absolute bottom-8 left-6 right-6">
        <h4 className="text-white text-xl font-black leading-tight">{ev.title}</h4>
      </div>
    </div>
  );
}

const Gallery: React.FC = () => {
  // ONE ticker for all cards (sync)
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const t = window.setInterval(() => setTick((x) => x + 1), ROTATE_MS);
    return () => window.clearInterval(t);
  }, []);

  const events: EventItem[] = useMemo(
    () => [
      {
        title: "Christmas",
        color: "bg-red-500",
        images: [
          "/christmas/1.jpg",
          "/christmas/2.jpeg",
          "/christmas/3.jpg",
          "/christmas/4.jpeg",
          "/christmas/5.jpeg",
          "/christmas/6.jpeg",
          "/christmas/7.jpeg",
        ],
      },
      {
        title: "Thanksgiving",
        color: "bg-orange-500",
        images: [
          "/thanksgiving/1.jpeg",
          "/thanksgiving/2.jpeg",
          "/thanksgiving/3.jpeg",
          "/thanksgiving/4.jpeg",
          "/thanksgiving/5.jpeg",
        ],
      },
      {
        title: "Eat & Gather",
        color: "bg-yellow-500",
        images: ["/bbq/1.jpeg", "/bbq/2.JPG", "/bbq/3.jpeg"],
      },
      {
        title: "Play & Connect",
        color: "bg-purple-500",
        images: [
          "/gamenight/1.JPG",
          "/gamenight/2.JPG",
          "/gamenight/3.JPG",
          "/gamenight/4.JPG",
          "/gamenight/5.JPG",
          "/gamenight/6.JPG",
          "/gamenight/7.JPG",
          "/gamenight/8.JPG",
          "/gamenight/9.JPG",
        ],
      },
      {
        title: "Many more...",
        color: "bg-blue-400",
        images: [
          "/snow/1.jpg",
          "/snow/5.jpeg",
          "/snow/3.jpg",
          "/snow/4.jpeg",
          "/snow/2.jpg",
          "/snow/6.jpeg",
        ],
      },
    ],
    []
  );

  return (
    <div className="container mx-auto px-4 md:px-8">
      <div className="text-center mb-20">
        <h2 className="text-sm font-black text-blue-700 uppercase tracking-[0.3em] mb-6">
          Experience NEXT
        </h2>
        <h3 className="text-5xl font-black text-slate-900 mb-8">
          Highlight & Events
        </h3>
        <div className="w-24 h-2 bg-yellow-400 mx-auto rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {events.map((ev, i) => (
          <EventCard key={i} ev={ev} tick={tick} />
        ))}
      </div>

      <div className="mt-24 p-12 bg-blue-50 rounded-[4rem] text-center border border-blue-100">
        <p className="text-3xl font-black text-blue-900 italic font-serif max-w-4xl mx-auto leading-relaxed">
          "A new commandment I give to you: just as I have loved you, you also are to love one another. ​By this all people will know that you are my disciples, if you have love for one another."
        </p>
        <p className="mt-6 font-black text-blue-700 uppercase tracking-widest text-sm">
          — John 13:34-35
        </p>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fadeIn {
          animation: fadeIn 700ms ease forwards;
        }
      `}</style>
    </div>
  );
};

export default Gallery;
