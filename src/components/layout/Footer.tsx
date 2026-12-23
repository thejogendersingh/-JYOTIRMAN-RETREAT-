import { BrandLogo } from '../common/BrandLogo';
import { RESORT, getWhatsAppUrl } from '../../config/resort';

export function Footer() {
  const whatsappNumber = RESORT.phoneDisplay;

  const whatsappUrl = getWhatsAppUrl(
    `Hello ${RESORT.name}, I would like to enquire about room availability at your Farmstay.`
  );

  const mapQuery = RESORT.fullAddress;

  const googleMapsUrl =
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent(mapQuery);

  const mapEmbedUrl =
    'https://www.google.com/maps?q=' +
    encodeURIComponent(mapQuery) +
    '&output=embed';

  return (
    <footer
      id="contact"
      className="
        relative
        overflow-hidden
        border-t
        border-[#1E2B22]/10
        bg-[#F5F3EC]
        text-[#1E2B22]
      "
    >
      <div className="mx-auto w-[92%] max-w-[1380px]">
        {/* MAIN FOOTER CONTENT */}
        <div
          className="
            grid
            grid-cols-1
            gap-12
            py-14
            sm:py-16
            md:grid-cols-12
            md:gap-10
            lg:gap-16
            lg:py-20
          "
        >
          {/* BRAND */}
          <div className="md:col-span-5">
            <div className="mb-5">
              <BrandLogo variant="dark" />
            </div>

            <p
              className="
                max-w-[430px]
                font-sans
                text-[13px]
                font-light
                leading-[1.8]
                text-[#1E2B22]/65
                sm:text-[13.5px]
              "
            >
              A peaceful Rajasthani farmstay retreat surrounded by green trees
              and open farmland. Offering spacious Air-Conditioned rooms,
              modern attached washrooms, a shaded umbrella veranda, and warm
              home-style hospitality.
            </p>

            <span
              className="
                mt-5
                block
                font-sans
                text-[9px]
                font-semibold
                uppercase
                tracking-[0.28em]
                text-[#3B5943]
              "
            >
              FARMSTAY • AC ROOMS • ATTACHED WASHROOMS • VERANDA
            </span>
          </div>

          {/* EXPLORE */}
          <div className="md:col-span-3">
            <h4
              className="
                mb-5
                font-sans
                text-[10px]
                font-semibold
                uppercase
                tracking-[0.28em]
                text-[#B88642]
              "
            >
              EXPLORE
            </h4>

            <nav>
              <ul
                className="
                  space-y-2.5
                  font-serif
                  text-[16px]
                  text-[#1E2B22]/80
                "
              >
                <li>
                  <a
                    href="/#about"
                    className="transition-colors duration-300 hover:text-[#B88642]"
                  >
                    About Farmstay
                  </a>
                </li>
                <li>
                  <a
                    href="/#stay"
                    className="transition-colors duration-300 hover:text-[#B88642]"
                  >
                    Room Categories
                  </a>
                </li>
                <li>
                  <a
                    href="/#veranda"
                    className="transition-colors duration-300 hover:text-[#B88642]"
                  >
                    Veranda &amp; Courtyard
                  </a>
                </li>
                <li>
                  <a
                    href="/#experiences"
                    className="transition-colors duration-300 hover:text-[#B88642]"
                  >
                    Amenities &amp; Washrooms
                  </a>
                </li>
                <li>
                  <a
                    href="/#gallery"
                    className="transition-colors duration-300 hover:text-[#B88642]"
                  >
                    Photo Gallery
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    className="transition-colors duration-300 hover:text-[#B88642]"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </nav>
          </div>

          {/* CONTACT */}
          <div className="md:col-span-4">
            <h4
              className="
                mb-5
                font-sans
                text-[10px]
                font-semibold
                uppercase
                tracking-[0.28em]
                text-[#B88642]
              "
            >
              CONTACT
            </h4>

            <div className="space-y-4">
              {/* Phone */}
              <div>
                <span
                  className="
                    mb-1
                    block
                    font-sans
                    text-[9px]
                    font-medium
                    uppercase
                    tracking-[0.2em]
                    text-[#1E2B22]/45
                  "
                >
                  DIRECT LINE &amp; WHATSAPP
                </span>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    font-sans
                    text-[14px]
                    font-medium
                    text-[#1E2B22]
                    transition-colors
                    duration-300
                    hover:text-[#B88642]
                  "
                >
                  {whatsappNumber}
                </a>
              </div>

              {/* Email */}
              <div>
                <span
                  className="
                    mb-1
                    block
                    font-sans
                    text-[9px]
                    font-medium
                    uppercase
                    tracking-[0.2em]
                    text-[#1E2B22]/45
                  "
                >
                  EMAIL ENQUIRY
                </span>

                <a
                  href={`mailto:${RESORT.email}`}
                  className="
                    font-sans
                    text-[13px]
                    text-[#1E2B22]/75
                    transition-colors
                    duration-300
                    hover:text-[#B88642]
                  "
                >
                  {RESORT.email}
                </a>
              </div>

              {/* Location */}
              <div>
                <span
                  className="
                    mb-1
                    block
                    font-sans
                    text-[9px]
                    font-medium
                    uppercase
                    tracking-[0.2em]
                    text-[#1E2B22]/45
                  "
                >
                  PROPERTY TYPE &amp; LOCATION
                </span>

                <p
                  className="
                    max-w-[360px]
                    font-sans
                    text-[13px]
                    font-light
                    leading-[1.65]
                    text-[#1E2B22]/70
                  "
                >
                  {RESORT.businessType} • {RESORT.location}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* MAP SECTION */}
        <div className="border-t border-[#1E2B22]/10 pt-8 sm:pt-10">
          <div
            className="
              mb-5
              flex
              flex-col
              gap-4
              sm:flex-row
              sm:items-end
              sm:justify-between
            "
          >
            <div>
              <span
                className="
                  mb-2
                  block
                  font-sans
                  text-[9px]
                  font-semibold
                  uppercase
                  tracking-[0.3em]
                  text-[#B88642]
                "
              >
                FIND US
              </span>

              <h3
                className="
                  font-serif
                  text-[28px]
                  font-normal
                  leading-none
                  text-[#1E2B22]
                  sm:text-[32px]
                "
              >
                Find {RESORT.name} Farmstay
              </h3>
            </div>

            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="
                group
                inline-flex
                w-fit
                items-center
                gap-2
                border-b
                border-[#B88642]
                pb-1.5
                font-sans
                text-[9px]
                font-semibold
                uppercase
                tracking-[0.22em]
                text-[#1E2B22]
                transition-colors
                duration-300
                hover:text-[#B88642]
              "
            >
              GET DIRECTIONS
              <span
                className="
                  text-[13px]
                  transition-transform
                  duration-300
                  group-hover:translate-x-0.5
                  group-hover:-translate-y-0.5
                "
              >
                ↗
              </span>
            </a>
          </div>

          <div
            className="
              relative
              h-[280px]
              w-full
              overflow-hidden
              rounded-[8px]
              border
              border-[#1E2B22]/10
              bg-[#E4D7BE]
              shadow-[0_12px_35px_rgba(30,43,34,0.08)]
              sm:h-[330px]
              md:h-[370px]
            "
          >
            <iframe
              title={`${RESORT.name} Location Map`}
              src={mapEmbedUrl}
              width="100%"
              height="100%"
              style={{
                border: 0,
                filter: 'sepia(10%) saturate(80%) contrast(94%)',
              }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />

            <div
              className="
                pointer-events-none
                absolute
                left-4
                top-4
                bg-[#F5F3EC]/95
                px-4
                py-2.5
                shadow-[0_5px_18px_rgba(30,43,34,0.12)]
                backdrop-blur-sm
                sm:left-5
                sm:top-5
              "
            >
              <span
                className="
                  block
                  font-sans
                  text-[8px]
                  font-semibold
                  uppercase
                  tracking-[0.22em]
                  text-[#3B5943]
                "
              >
                {RESORT.name.toUpperCase()}
              </span>

              <span
                className="
                  mt-0.5
                  block
                  font-serif
                  text-[13px]
                  text-[#1E2B22]
                "
              >
                {RESORT.businessType} • {RESORT.location}
              </span>
            </div>
          </div>
        </div>

        {/* BOTTOM FOOTER */}
        <div
          className="
            mt-8
            flex
            flex-col
            items-center
            justify-between
            gap-3
            border-t
            border-[#1E2B22]/10
            py-6
            text-center
            sm:flex-row
            sm:text-left
          "
        >
          <p
            className="
              font-sans
              text-[10px]
              tracking-wide
              text-[#1E2B22]/55
            "
          >
            © {new Date().getFullYear()} {RESORT.name}. All Rights Reserved. • Designed &amp; Developed by{' '}
            <a
              href="https://truqod.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#B88642] font-medium hover:underline underline-offset-2 transition-colors"
            >
              Truqod
            </a>
          </p>

          <p
            className="
              font-sans
              text-[9px]
              font-medium
              uppercase
              tracking-[0.25em]
              text-[#3B5943]
            "
          >
            JYOTIRMAN RETREAT • FARMSTAY • {RESORT.location.toUpperCase()}
          </p>
        </div>
      </div>
    </footer>
  );
}
