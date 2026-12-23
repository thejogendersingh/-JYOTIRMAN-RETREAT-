import { SEO } from '../components/common/SEO';
import { Hero } from '../components/home/Hero';
import { Intro } from '../components/home/Intro';
import { RoomsSection } from '../components/home/RoomsSection';
import { CulturalEveningSection } from '../components/home/CulturalEveningSection';
import { ActivitiesSection } from '../components/home/ActivitiesSection';
import { Gallery } from '../components/home/Gallery';
import { FinalCTA } from '../components/home/FinalCTA';
import { RESORT } from '../config/resort';

export function Home() {
  const homeJsonLd = {
    '@context': 'https://schema.org',
    '@type': ['LodgingBusiness', 'BedAndBreakfast'],
    name: RESORT.name,
    description:
      'Jyotirman Retreat is a serene Farmstay offering spacious AC rooms, modern attached washrooms, shaded veranda seating, and warm Rajasthani hospitality.',
    telephone: '+91-9461504522',
    email: RESORT.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Jaisalmer',
      addressRegion: 'Rajasthan',
      addressCountry: 'IN',
    },
  };

  return (
    <div className="bg-[#F5F3EC] text-[#1E2B22] overflow-hidden">
      <SEO
        title="Jyotirman Retreat | Peaceful AC Farmstay"
        description="Stay at Jyotirman Retreat Farmstay — spacious Air-Conditioned rooms, modern attached washrooms, shaded veranda, and serene countryside hospitality."
        keywords="Jyotirman Retreat, Farmstay, AC farmstay rooms, peaceful retreat, Rajasthani farmstay"
        canonical={`${RESORT.domain}/`}
        jsonLd={homeJsonLd}
      />

      {/* 1. Hero Banner + Quick Booking Bar */}
      <Hero />

      {/* 2. About the Farmstay */}
      <Intro />

      {/* 3. Different Room Categories & Modern Washrooms */}
      <RoomsSection />

      {/* 4. Veranda, Courtyard & Farmstay Living */}
      <CulturalEveningSection />

      {/* 5. Farmstay Amenities & Experiences */}
      <ActivitiesSection />

      {/* 6. Complete Property Photo Gallery */}
      <Gallery />

      {/* 7. Final Booking CTA */}
      <FinalCTA />
    </div>
  );
}
