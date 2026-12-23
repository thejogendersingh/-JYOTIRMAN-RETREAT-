import verandaImg from '../../assets/jyoti-farmstay/WhatsApp Image 2026-12-22 at 9.16.34 PM (1).jpeg';
import { ArrowRight, BedDouble, Bath, Trees, Flower2 } from 'lucide-react';

const services = [
  { icon: BedDouble, title: 'Spacious AC Rooms' },
  { icon: Bath, title: 'Modern Attached Baths' },
  { icon: Trees, title: 'Shaded Veranda & Farm' },
];

export function Intro() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-white pt-14 sm:pt-16 md:pt-20 lg:pt-24 pb-14 sm:pb-16 md:pb-20 lg:pb-24"
    >
      <div className="relative w-[90%] sm:w-[88%] max-w-[1240px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start gap-3 mb-3">
              <span className="w-9 sm:w-12 h-px bg-[#B88642]/40" />
              <Flower2 size={18} strokeWidth={1.2} className="text-[#B88642]" />
              <span className="w-9 sm:w-12 h-px bg-[#B88642]/40" />
            </div>

            <span className="block font-sans text-[10px] tracking-[0.28em] uppercase font-semibold text-[#B88642] mb-3">
              WELCOME TO JYOTIRMAN RETREAT • FARMSTAY
            </span>

            <h2 className="font-serif font-normal text-[#1E2B22] text-[30px] sm:text-[38px] md:text-[44px] leading-[1.15] mb-4">
              Relax in Our Peaceful Countryside Farmstay
            </h2>

            <p className="font-sans text-[#666] text-[13px] sm:text-[14px] leading-[1.8] font-light max-w-[560px] mx-auto lg:mx-0">
              Surrounded by lush green trees and open farm landscapes, Jyotirman Retreat
              offers thoughtfully designed Air-Conditioned rooms with distinct Rajasthani
              artistry, spotless modern attached washrooms, and a breezy umbrella-shaded
              veranda for tranquil mornings and golden-hour evenings.
            </p>

            {/* Mobile Image */}
            <div className="lg:hidden relative flex justify-center mt-8 mb-8">
              <div className="relative w-full max-w-[420px]">
                <div className="relative aspect-[1.08] overflow-hidden shadow-[0_18px_45px_rgba(36,28,23,0.14)] rounded-lg">
                  <img
                    src={verandaImg}
                    alt="Shaded Veranda at Jyotirman Retreat Farmstay"
                    className="w-full h-full object-cover block"
                    loading="lazy"
                  />
                  <div className="absolute inset-3 border border-white/90 pointer-events-none" />
                </div>
              </div>
            </div>

            {/* 3 Highlights */}
            <div className="grid grid-cols-3 gap-2 sm:flex sm:justify-center lg:justify-start items-start sm:gap-10 mt-8">
              {services.map((service) => {
                const Icon = service.icon;
                return (
                  <div key={service.title} className="flex flex-col items-center lg:items-start text-center lg:text-left group">
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-[#B88642]/40 bg-[#F4F1E8] flex items-center justify-center text-[#B88642] transition-all duration-300 group-hover:bg-[#B88642] group-hover:text-white">
                      <Icon size={17} strokeWidth={1.4} />
                    </div>
                    <span className="mt-2 font-sans text-[8.5px] sm:text-[10px] font-semibold uppercase tracking-[0.06em] sm:tracking-[0.12em] leading-snug text-[#1E2B22] sm:whitespace-nowrap">
                      {service.title}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="flex justify-center lg:justify-start mt-8">
              <a
                href="#stay"
                className="inline-flex items-center gap-2 text-[10px] font-sans font-semibold tracking-[0.22em] uppercase text-[#1E2B22] hover:text-[#B88642] transition-colors border-b border-[#B88642] pb-1.5"
              >
                <span>EXPLORE OUR ROOMS</span>
                <ArrowRight size={13} strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Right Column Desktop Image */}
          <div className="hidden lg:flex lg:col-span-6 justify-end">
            <div className="relative w-full max-w-[520px]">
              <div className="relative aspect-[1.06] overflow-hidden shadow-[0_20px_55px_rgba(36,28,23,0.16)] rounded-xl">
                <img
                  src={verandaImg}
                  alt="Jyotirman Retreat Farmstay Veranda"
                  className="w-full h-full object-cover block transition-transform duration-700 hover:scale-[1.02]"
                  loading="lazy"
                />
                <div className="absolute inset-4 border border-white/90 rounded-lg pointer-events-none" />
              </div>
              <div className="absolute left-1/2 -translate-x-1/2 -bottom-2.5 w-24 h-[2px] bg-[#B88642]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
