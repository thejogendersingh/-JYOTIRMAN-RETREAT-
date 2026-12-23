import { useState } from 'react';
import heroFarmImg from '../../assets/jyoti-farmstay/WhatsApp Image 2026-12-22 at 9.16.32 PM.jpeg';
import { getWhatsAppUrl, RESORT } from '../../config/resort';

export function Hero() {
  const [name, setName] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [roomType, setRoomType] = useState('Deluxe AC Room (Checkered Suite)');
  const [phone, setPhone] = useState('');

  const handleQuickEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Hello ${RESORT.name}, Quick Booking Enquiry:\nName: ${name || 'Guest'}\nPhone: ${phone || 'Not provided'}\nCheck-in: ${checkIn || 'Flexible'}\nRoom Type: ${roomType}`;
    window.open(getWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="relative w-full min-h-[100svh] flex flex-col justify-between overflow-hidden bg-[#F4F1E8] z-10">
      {/* Background Image */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url("${heroFarmImg}")`,
            backgroundPosition: 'center center',
          }}
        />
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black/45 via-black/20 to-black/60" />
      </div>

      {/* Top Spacer for Fixed Header */}
      <div className="h-20 sm:h-24" />

      {/* Centered Minimalist Title */}
      <div className="relative z-20 w-full px-5 sm:px-8 text-center my-auto py-8">
        <div className="w-full max-w-[920px] mx-auto">
          <span className="block font-sans text-[9.5px] sm:text-[10.5px] tracking-[0.3em] uppercase font-semibold text-white/95 drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)] mb-2">
            PEACEFUL FARMSTAY • {RESORT.location.toUpperCase()}
          </span>

          <h1 className="font-serif font-normal uppercase text-white leading-[1.12] tracking-[0.03em] drop-shadow-[0_4px_16px_rgba(0,0,0,0.85)] text-[30px] sm:text-[42px] md:text-[50px] lg:text-[56px]">
            Jyotirman Retreat
          </h1>

          <p className="mt-2.5 font-sans font-light text-white/95 text-[12.5px] sm:text-[14px] md:text-[15px] tracking-[0.02em] leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] max-w-[560px] mx-auto">
            A serene countryside Farmstay with spacious AC rooms, modern attached washrooms, shaded veranda seating, and warm Rajasthani hospitality.
          </p>
        </div>
      </div>

      {/* Clean Light Quick Enquiry Bar */}
      <div className="relative z-20 w-full px-4 sm:px-6 pb-6 sm:pb-8">
        <form
          onSubmit={handleQuickEnquiry}
          className="mx-auto max-w-[1140px] rounded-xl border border-[#B88642]/35 bg-[#F4F1E8]/95 backdrop-blur-md p-3.5 sm:p-4 shadow-[0_14px_40px_rgba(36,28,23,0.18)]"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end">
            <div>
              <label className="block font-sans text-[9px] font-semibold uppercase tracking-[0.18em] text-[#8A6A4A] mb-1">
                Your Name
              </label>
              <input
                type="text"
                placeholder="Enter name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-[#B88642]/30 bg-white px-3 py-2 font-sans text-[12.5px] text-[#1E2B22] outline-none focus:border-[#B88642]"
              />
            </div>

            <div>
              <label className="block font-sans text-[9px] font-semibold uppercase tracking-[0.18em] text-[#8A6A4A] mb-1">
                Check-In Date
              </label>
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full rounded-lg border border-[#B88642]/30 bg-white px-3 py-2 font-sans text-[12.5px] text-[#1E2B22] outline-none focus:border-[#B88642]"
              />
            </div>

            <div>
              <label className="block font-sans text-[9px] font-semibold uppercase tracking-[0.18em] text-[#8A6A4A] mb-1">
                Room Category
              </label>
              <select
                value={roomType}
                onChange={(e) => setRoomType(e.target.value)}
                className="w-full rounded-lg border border-[#B88642]/30 bg-white px-3 py-2 font-sans text-[12.5px] text-[#1E2B22] outline-none focus:border-[#B88642]"
              >
                <option value="Deluxe AC Room (Checkered Suite)">Deluxe AC Room (Checkered Suite)</option>
                <option value="Heritage Wooden-Floor AC Room">Heritage Wooden-Floor AC Room</option>
                <option value="Royal Elephant Tapestry Suite">Royal Elephant Tapestry Suite</option>
                <option value="Rajasthani Courtyard AC Room">Rajasthani Courtyard AC Room</option>
              </select>
            </div>

            <div>
              <label className="block font-sans text-[9px] font-semibold uppercase tracking-[0.18em] text-[#8A6A4A] mb-1">
                Mobile Number
              </label>
              <input
                type="tel"
                placeholder="+91 94615..."
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-lg border border-[#B88642]/30 bg-white px-3 py-2 font-sans text-[12.5px] text-[#1E2B22] outline-none focus:border-[#B88642]"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-[#B88642] hover:bg-[#3B5943] text-white py-2.5 px-4 font-sans text-[10.5px] font-semibold uppercase tracking-[0.2em] transition-colors cursor-pointer"
            >
              Check Availability
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
