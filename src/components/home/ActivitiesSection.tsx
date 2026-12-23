import { ArrowUpRight } from 'lucide-react';
import marbleBathImg from '../../assets/jyoti-farmstay/WhatsApp Image 2026-12-22 at 9.16.38 PM (1).jpeg';
import slateBathImg from '../../assets/jyoti-farmstay/WhatsApp Image 2026-12-22 at 9.16.40 PM.jpeg';
import kettleRoomImg from '../../assets/jyoti-farmstay/WhatsApp Image 2026-12-22 at 9.16.33 PM.jpeg';
import turfSitoutImg from '../../assets/jyoti-farmstay/WhatsApp Image 2026-12-22 at 9.16.36 PM.jpeg';
import verandaBenchImg from '../../assets/jyoti-farmstay/WhatsApp Image 2026-12-22 at 9.16.35 PM.jpeg';
import woodBathImg from '../../assets/jyoti-farmstay/WhatsApp Image 2026-12-22 at 9.16.37 PM (2).jpeg';
import { RESORT, getWhatsAppUrl } from '../../config/resort';

const amenities = [
  {
    tag: 'MODERN WASHROOM',
    title: 'Marble Bath & Rain Shower',
    subtitle: 'Spotless white & gold marble washrooms with LED mirror and rain shower.',
    image: marbleBathImg,
  },
  {
    tag: 'CONTEMPORARY BATH',
    title: 'Dark Slate Designer Washroom',
    subtitle: 'Spacious attached bathroom with modern fittings and 24/7 hot & cold water.',
    image: slateBathImg,
  },
  {
    tag: 'IN-ROOM COMFORT',
    title: 'Electric Kettle & Lounge',
    subtitle: 'In-room tea & coffee maker with comfortable seating for relaxed mornings.',
    image: kettleRoomImg,
  },
  {
    tag: 'PRIVATE SIT-OUT',
    title: 'Green-Turf Porch Access',
    subtitle: 'Direct room access to a cozy covered green-turf sit-out space.',
    image: turfSitoutImg,
  },
  {
    tag: 'OUTDOOR SEATING',
    title: 'Checkered Veranda & Bench',
    subtitle: 'Shaded outdoor veranda with cushioned seating and garden planters.',
    image: verandaBenchImg,
  },
  {
    tag: 'HYGIENIC FACILITIES',
    title: 'Wood-Tile Attached Washrooms',
    subtitle: 'Clean, well-maintained attached washrooms in every room category.',
    image: woodBathImg,
  },
];

export function ActivitiesSection() {
  return (
    <section
      id="experiences"
      className="relative overflow-hidden bg-[#F5F3EC] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-[92%] max-w-[1380px]">
        {/* Centered Header */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="mb-2.5 block font-sans text-[10px] font-semibold uppercase tracking-[0.3em] text-[#B88642]">
            AMENITIES &amp; MODERN WASHROOMS
          </span>
          <h2 className="font-serif text-[34px] sm:text-[44px] md:text-[50px] font-normal leading-[1.1] text-[#1E2B22]">
            Designed for Clean, Comfortable Stays
          </h2>
          <p className="mt-3 font-sans text-[13.5px] font-light leading-[1.75] text-[#666]">
            Every detail at Jyotirman Retreat — from designer attached washrooms and LED mirrors to in-room tea stations and shaded porches — is curated for a worry-free farmstay.
          </p>
        </div>

        {/* Balanced 3x2 Large Visual Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {amenities.map((item) => (
            <a
              key={item.title}
              href={getWhatsAppUrl(
                `Hello ${RESORT.name}, I would like to know more about ${item.title} and room availability.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="group overflow-hidden rounded-none border border-[#B88642]/20 bg-white shadow-[0_12px_32px_rgba(36,28,23,0.06)] transition-all duration-300 hover:border-[#B88642]/60 hover:-translate-y-1 flex flex-col"
            >
              <div className="relative h-[240px] sm:h-[260px] overflow-hidden bg-[#1E2B22]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                <span className="absolute top-4 left-4 bg-white/95 px-3 py-1 font-sans text-[9px] font-semibold uppercase tracking-[0.18em] text-[#1E2B22]">
                  {item.tag}
                </span>
              </div>

              <div className="p-6 flex items-end justify-between gap-4 flex-1">
                <div>
                  <h3 className="font-serif text-[24px] font-normal text-[#1E2B22] leading-snug group-hover:text-[#3B5943] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 font-sans text-[12.5px] font-light leading-relaxed text-[#666]">
                    {item.subtitle}
                  </p>
                </div>

                <span className="shrink-0 flex h-9 w-9 items-center justify-center rounded-full border border-[#B88642]/35 bg-[#F4F1E8] text-[#B88642] group-hover:bg-[#B88642] group-hover:text-white transition-colors">
                  <ArrowUpRight size={15} />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
