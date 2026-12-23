import { Sun, Trees, Coffee, Sparkles, ArrowUpRight } from 'lucide-react';
import cottageFrontImg from '../../assets/jyoti-farmstay/WhatsApp Image 2026-12-22 at 9.16.34 PM.jpeg';
import verandaFieldsImg from '../../assets/jyoti-farmstay/WhatsApp Image 2026-12-22 at 9.16.34 PM (2).jpeg';
import sunsetTreesImg from '../../assets/jyoti-farmstay/WhatsApp Image 2026-12-22 at 9.16.35 PM (1).jpeg';
import { RESORT, getWhatsAppUrl } from '../../config/resort';

const farmHighlights = [
  {
    icon: Sun,
    title: 'Umbrella-Shaded Veranda',
    desc: 'Relax on the semi-circular checkered porch decorated with colorful Rajasthani umbrellas and potted plants.',
  },
  {
    icon: Trees,
    title: 'Green Fields & Fresh Air',
    desc: 'Wake up to birdsong, shade of desert trees, and unobstructed views of lush green farmland.',
  },
  {
    icon: Coffee,
    title: 'Morning Tea & Courtyard Charpai',
    desc: 'Enjoy hot morning chai on traditional cushioned benches or outdoor charpais in the sandy courtyard.',
  },
  {
    icon: Sparkles,
    title: 'Peaceful Family & Group Stay',
    desc: 'Safe, quiet, and spacious outdoor grounds ideal for families, couples, and weekend getaways.',
  },
];

export function CulturalEveningSection() {
  return (
    <section
      id="veranda"
      className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-[92%] max-w-[1380px]">
        {/* Centered Header */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="mb-2.5 block font-sans text-[10px] font-semibold uppercase tracking-[0.3em] text-[#B88642]">
            VERANDA &amp; COURTYARD LIVING
          </span>
          <h2 className="font-serif text-[34px] sm:text-[44px] md:text-[50px] font-normal leading-[1.1] text-[#1E2B22]">
            Serene Farmstay Outdoors &amp; Golden Sunsets
          </h2>
          <p className="mt-3 font-sans text-[13.5px] font-light leading-[1.75] text-[#666]">
            Step outside your AC room into a breezy Rajasthani veranda overlooking open fields, shaded trees, and peaceful countryside skies.
          </p>
        </div>

        {/* Full-Height Aligned Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Stretches to match right panel height */}
          <div className="lg:col-span-7 flex flex-col gap-4 h-full">
            <div className="relative overflow-hidden rounded-2xl shadow-[0_18px_45px_rgba(36,28,23,0.12)] min-h-[280px] sm:min-h-[340px] flex-[1.35]">
              <img
                src={cottageFrontImg}
                alt="Jyotirman Retreat Farmstay Exterior and Pathway"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5">
                <span className="block font-sans text-[9px] font-semibold uppercase tracking-[0.22em] text-[#E4D7BE]">
                  OPEN COURTYARD &amp; PATHWAY
                </span>
                <p className="font-serif text-[22px] sm:text-[26px] text-white leading-tight">
                  Traditional Charm Meets Modern Comfort
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 flex-1 min-h-[190px] sm:min-h-[220px]">
              <div className="overflow-hidden rounded-2xl shadow-sm h-full">
                <img
                  src={verandaFieldsImg}
                  alt="Veranda overlooking green farm fields"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="overflow-hidden rounded-2xl shadow-sm h-full">
                <img
                  src={sunsetTreesImg}
                  alt="Golden hour sunset through trees at Jyotirman Retreat"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          {/* Right: Structured Highlights Panel */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-[#B88642]/25 bg-[#F4F1E8] p-6 sm:p-8 h-full">
            <div>
              <span className="block font-sans text-[9.5px] font-semibold uppercase tracking-[0.25em] text-[#B88642] mb-2">
                LIFE AT THE FARMSTAY
              </span>
              <h3 className="font-serif text-[28px] sm:text-[32px] font-normal text-[#1E2B22] leading-tight mb-6">
                Slow Mornings &amp; Tranquil Evenings
              </h3>

              <div className="space-y-4">
                {farmHighlights.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex items-start gap-4 rounded-xl bg-white p-4 border border-[#B88642]/15 shadow-sm"
                    >
                      <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F4F1E8] text-[#B88642]">
                        <Icon size={17} />
                      </div>
                      <div>
                        <h4 className="font-serif text-[19px] text-[#1E2B22] leading-snug">
                          {item.title}
                        </h4>
                        <p className="mt-1 font-sans text-[12px] font-light leading-relaxed text-[#666]">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[#B88642]/20">
              <a
                href={getWhatsAppUrl(
                  `Hello ${RESORT.name}, I would like to book a peaceful Farmstay getaway.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1E2B22] hover:bg-[#B88642] text-white px-6 py-3.5 font-sans text-[10.5px] font-semibold uppercase tracking-[0.2em] transition-colors"
              >
                <span>Reserve Your Farmstay</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
