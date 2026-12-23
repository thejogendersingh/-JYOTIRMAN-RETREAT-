import {
  BedDouble,
  Wind,
  Coffee,
  Droplets,
  Armchair,
  CheckCircle2,
  ArrowUpRight,
  Sparkles,
  Sun,
} from 'lucide-react';
import roomCheckeredImg from '../../assets/jyoti-farmstay/WhatsApp Image 2026-12-22 at 9.16.32 PM (1).jpeg';
import roomWoodenImg from '../../assets/jyoti-farmstay/WhatsApp Image 2026-12-22 at 9.16.33 PM (1).jpeg';
import roomElephantImg from '../../assets/jyoti-farmstay/WhatsApp Image 2026-12-22 at 9.16.35 PM (2).jpeg';
import roomPatchworkImg from '../../assets/jyoti-farmstay/WhatsApp Image 2026-12-22 at 9.16.37 PM.jpeg';
import { RESORT, getWhatsAppUrl } from '../../config/resort';

const roomCategories = [
  {
    id: 'deluxe-checkered',
    badge: 'AC + Tea Kettle',
    pill: 'Garden View Window',
    title: 'Deluxe AC Room — Checkered Suite',
    image: roomCheckeredImg,
    description:
      'Bright, spacious room with classic black-and-white checkered flooring, split AC, twin lounge chairs with coffee table, electric tea kettle, and attached modern washroom.',
    amenities: [
      { icon: Wind, label: 'Split AC & Ceiling Fan' },
      { icon: Coffee, label: 'Electric Tea Kettle' },
      { icon: Armchair, label: '2 Lounge Chairs & Table' },
      { icon: Droplets, label: 'Modern Attached Bath' },
    ],
  },
  {
    id: 'heritage-wooden',
    badge: 'Wooden Flooring',
    pill: 'Camel Art Theme',
    title: 'Heritage Wooden-Floor AC Room',
    image: roomWoodenImg,
    description:
      'Warm wood-finish flooring paired with traditional Rajasthani camel artwork, dual ceiling fans, split AC, cozy bedside lighting, and a comfortable seating corner.',
    amenities: [
      { icon: Wind, label: 'Split AC & Dual Fans' },
      { icon: BedDouble, label: 'King Size Double Bed' },
      { icon: Armchair, label: 'Seating Area & Table' },
      { icon: Droplets, label: 'Hot & Cold Water Bath' },
    ],
  },
  {
    id: 'elephant-tapestry',
    badge: 'Private Sit-Out',
    pill: 'Wooden Ceiling',
    title: 'Royal Elephant Tapestry Suite',
    image: roomElephantImg,
    description:
      'Featuring rich wooden ceiling panels, handcrafted elephant wall tapestry, warm ambient bedside lamp, and direct access to a private green-turf sit-out porch.',
    amenities: [
      { icon: Sun, label: 'Private Turf Sit-Out' },
      { icon: Sparkles, label: 'Wooden Ceiling & Decor' },
      { icon: BedDouble, label: 'Plush Double Bedding' },
      { icon: Droplets, label: 'Attached Marble Bath' },
    ],
  },
  {
    id: 'courtyard-patchwork',
    badge: 'Rajasthani Art',
    pill: 'Air-Conditioned',
    title: 'Rajasthani Courtyard AC Room',
    image: roomPatchworkImg,
    description:
      'Colorful Rajasthani patchwork wall hanging, checkered flooring, split AC with dual ceiling fans, bright cross-ventilated window, and spotless attached washroom.',
    amenities: [
      { icon: Wind, label: 'AC & Dual Ceiling Fans' },
      { icon: BedDouble, label: 'Double Bed & Linens' },
      { icon: Armchair, label: 'Window Seating Corner' },
      { icon: Droplets, label: '24/7 Hot & Cold Water' },
    ],
  },
];

const stayInclusions = [
  'Split Air Conditioning in Rooms',
  'Spotless Modern Attached Washrooms',
  'Shaded Umbrella Veranda Access',
  'Peaceful Open Farm Surroundings',
];

export function RoomsSection() {
  return (
    <section
      id="stay"
      className="relative overflow-hidden bg-[#F5F3EC] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-[92%] max-w-[1380px]">
        {/* Section Header */}
        <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="mb-2.5 block font-sans text-[10px] font-semibold uppercase tracking-[0.28em] text-[#B88642]">
              JYOTIRMAN RETREAT • ROOM CATEGORIES
            </span>
            <h2 className="font-serif text-[34px] sm:text-[42px] md:text-[48px] font-normal leading-[1.1] text-[#1E2B22]">
              Distinct Farmstay Rooms &amp; Suites
            </h2>
            <p className="mt-2.5 font-sans text-[13.5px] font-light leading-[1.75] text-[#666]">
              Each room at Jyotirman Retreat has its own unique interior character — from checkered suites and wooden-floor rooms to traditional Rajasthani tapestry suites, all with modern attached washrooms.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <span className="rounded-full border border-[#B88642]/35 bg-white px-4 py-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-[#1E2B22]">
              4 Room Styles
            </span>
            <span className="rounded-full border border-[#B88642]/35 bg-white px-4 py-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-[#3B5943]">
              All AC Comfort
            </span>
            <span className="rounded-full border border-[#1E2B22]/15 bg-white px-4 py-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-[#666]">
              Attached Washrooms
            </span>
          </div>
        </div>

        {/* 2x2 Grid for All 4 Room Types */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {roomCategories.map((room) => (
            <div
              key={room.id}
              className="group overflow-hidden rounded-2xl border border-[#B88642]/20 bg-white shadow-[0_14px_40px_rgba(36,28,23,0.06)] flex flex-col justify-between transition-all duration-300 hover:border-[#B88642]/55"
            >
              <div>
                <div className="relative h-[260px] sm:h-[300px] overflow-hidden bg-[#1E2B22]">
                  <img
                    src={room.image}
                    alt={room.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10" />

                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    <span className="rounded-full bg-white/95 px-3.5 py-1 font-sans text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#1E2B22] shadow-sm">
                      {room.badge}
                    </span>
                    <span className="rounded-full bg-[#B88642] px-3.5 py-1 font-sans text-[9.5px] font-semibold uppercase tracking-[0.16em] text-white shadow-sm">
                      {room.pill}
                    </span>
                  </div>
                </div>

                <div className="p-6 sm:p-8">
                  <h3 className="font-serif text-[26px] sm:text-[29px] font-normal leading-tight text-[#1E2B22]">
                    {room.title}
                  </h3>
                  <p className="mt-2.5 font-sans text-[13px] font-light leading-[1.75] text-[#666]">
                    {room.description}
                  </p>

                  <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-[#1E2B22]/10 pt-5">
                    {room.amenities.map((amenity) => {
                      const Icon = amenity.icon;
                      return (
                        <div key={amenity.label} className="flex items-center gap-2.5">
                          <Icon size={15} className="shrink-0 text-[#B88642]" />
                          <span className="font-sans text-[11.5px] text-[#4A4038]">
                            {amenity.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6 sm:px-8 sm:pb-8">
                <a
                  href={getWhatsAppUrl(
                    `Hello ${RESORT.name}, I would like to book the ${room.title} at your Farmstay.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1E2B22] hover:bg-[#B88642] text-white py-3.5 font-sans text-[10.5px] font-semibold uppercase tracking-[0.2em] transition-colors"
                >
                  <span>Enquire for This Room</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Included with Every Stay Strip */}
        <div className="mt-8 rounded-2xl border border-[#B88642]/25 bg-white px-6 py-5 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <span className="font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-[#B88642]">
              INCLUDED WITH EVERY ROOM STAY:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 flex-1">
              {stayInclusions.map((inc) => (
                <div key={inc} className="flex items-center gap-2 font-sans text-[11.5px] text-[#1E2B22]">
                  <CheckCircle2 size={14} className="shrink-0 text-[#B88642]" />
                  <span>{inc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
