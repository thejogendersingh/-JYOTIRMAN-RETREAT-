import {
  BedDouble,
  Bath,
  Trees,
  ArrowUpRight,
} from 'lucide-react';

import farmSunsetImg from '../../assets/jyoti-farmstay/WhatsApp Image 2026-12-22 at 9.16.35 PM (1).jpeg';
import { RESORT, getWhatsAppUrl } from '../../config/resort';

const services = [
  {
    icon: BedDouble,
    title: '4 AC Room Styles',
    description: 'Checkered, Wooden & Tapestry Suites',
    href: '#stay',
  },
  {
    icon: Bath,
    title: 'Modern Washrooms',
    description: 'Attached marble & wood-tile baths',
    href: '#experiences',
  },
  {
    icon: Trees,
    title: 'Veranda & Farm',
    description: 'Shaded porch & green surroundings',
    href: '#veranda',
  },
];

export function FinalCTA() {
  const whatsappLink = getWhatsAppUrl(
    `Hello ${RESORT.name}, I would like to book a room at your Farmstay.`
  );

  return (
    <section
      id="plan-your-trip"
      className="
        relative
        flex
        items-center
        justify-center
        overflow-hidden
        bg-[#1E2B22]
        py-14
        sm:py-16
        lg:py-20
      "
    >
      {/* Background Image */}
      <div
        className="
          absolute
          inset-0
          bg-cover
          bg-center
          scale-[1.02]
        "
        style={{
          backgroundImage: `url("${farmSunsetImg}")`,
        }}
      />

      {/* Warm overlay */}
      <div className="absolute inset-0 bg-[#1E2B22]/70" />

      {/* Soft center light */}
      <div
        className="
          pointer-events-none
          absolute
          left-1/2
          top-1/2
          h-[500px]
          w-[800px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-[#B88642]/10
          blur-[100px]
        "
      />

      {/* Edge vignette */}
      <div
        className="
          pointer-events-none
          absolute
          inset-0
          bg-gradient-to-r
          from-[#1E2B22]/80
          via-transparent
          to-[#1E2B22]/80
        "
      />

      {/* Content */}
      <div
        className="
          relative
          z-10
          mx-auto
          w-[92%]
          max-w-[1120px]
          text-center
        "
      >
        <span
          className="
            mb-2.5
            block
            font-sans
            text-[9px]
            font-semibold
            uppercase
            tracking-[0.32em]
            text-[#E4D7BE]
            sm:text-[10px]
          "
        >
          PLAN YOUR FARMSTAY GETAWAY
        </span>

        <h2
          className="
            mx-auto
            max-w-[700px]
            font-serif
            text-[31px]
            font-normal
            leading-[1.12]
            text-white
            sm:text-[38px]
            md:text-[44px]
          "
        >
          Stay. Relax. Reconnect.
        </h2>

        <p
          className="
            mx-auto
            mt-3
            max-w-[570px]
            font-sans
            text-[12px]
            font-light
            leading-[1.7]
            text-white/75
            sm:text-[13px]
          "
        >
          Everything you need for a peaceful countryside farmstay experience,
          brought together by Jyotirman Retreat.
        </p>

        {/* Three Services */}
        <div
          className="
            mx-auto
            mt-7
            grid
            max-w-[850px]
            grid-cols-1
            border-y
            border-white/20
            sm:mt-8
            sm:grid-cols-3
          "
        >
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <a
                key={service.title}
                href={service.href}
                className={`
                  group
                  relative
                  flex
                  items-center
                  justify-between
                  px-5
                  py-4
                  text-left
                  transition-all
                  duration-300
                  hover:bg-white/[0.07]
                  sm:px-5
                  sm:py-5
                  ${
                    index !== 0
                      ? 'border-t border-white/15 sm:border-l sm:border-t-0'
                      : ''
                  }
                `}
              >
                <div className="flex items-center gap-3.5">
                  <div
                    className="
                      flex
                      h-8
                      w-8
                      shrink-0
                      items-center
                      justify-center
                      border
                      border-[#B88642]/60
                      text-[#E4D7BE]
                      transition-all
                      duration-300
                      group-hover:border-[#E4D7BE]
                      group-hover:bg-[#B88642]
                      group-hover:text-[#1E2B22]
                    "
                  >
                    <Icon size={15} strokeWidth={1.3} />
                  </div>

                  <div>
                    <h3
                      className="
                        font-serif
                        text-[18px]
                        font-normal
                        leading-none
                        text-white
                      "
                    >
                      {service.title}
                    </h3>

                    <p
                      className="
                        mt-1.5
                        font-sans
                        text-[9px]
                        font-light
                        leading-tight
                        tracking-wide
                        text-white/60
                      "
                    >
                      {service.description}
                    </p>
                  </div>
                </div>

                <ArrowUpRight
                  size={15}
                  strokeWidth={1.2}
                  className="
                    shrink-0
                    text-white/50
                    transition-all
                    duration-300
                    group-hover:-translate-y-0.5
                    group-hover:translate-x-0.5
                    group-hover:text-[#E4D7BE]
                  "
                />
              </a>
            );
          })}
        </div>

        {/* Main CTA */}
        <div className="mt-7 flex justify-center sm:mt-8">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex
              items-center
              justify-center
              bg-[#B88642]
              px-7
              py-3
              font-sans
              text-[9px]
              font-semibold
              uppercase
              tracking-[0.22em]
              text-white
              shadow-[0_8px_25px_rgba(0,0,0,0.18)]
              transition-all
              duration-300
              hover:bg-[#3B5943]
              hover:shadow-[0_10px_30px_rgba(0,0,0,0.25)]
              sm:px-8
              sm:py-3.5
              sm:text-[10px]
            "
          >
            BOOK YOUR FARMSTAY
          </a>
        </div>
      </div>
    </section>
  );
}
