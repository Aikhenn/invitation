import "./App.css";
import bgImage from "./assets/inv-bg4.png";
import mainImage from "./assets/Cloei7_2.jpg";
import place from "./assets/place.jpg";
import place2 from "./assets/place2.jpg";
import place3 from "./assets/place3.jpg";
import design from "./assets/design.png";
import design2 from "./assets/design2.png";
import design3 from "./assets/design3.png";

import { Button } from "./components/ui/button";
import Namelist from "./components/nameList";
import { roses18Names, candles18Names, bills18Names } from "./data/names";
import { Icon } from "@iconify-icon/react";

function App() {
  return (
    <div className="bg-[#dfe5f5] text-center">
      {/* Hero Section */}
      <div className="relative w-full h-[80vh] sm:h-[960px]">
        <img
          src={mainImage}
          alt="bg"
          className="w-full h-full object-cover object-[center_30%]"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-[#0B1430]/40"></div>

        {/* Top text */}
        <div className="absolute top-16 sm:top-20 inset-x-0 flex items-center justify-center">
          <h1 className="text-white text-4xl sm:text-6xl font-tangerine">
            04 March 2026
          </h1>
        </div>

        {/* Bottom text */}
        <div className="absolute bottom-16 sm:bottom-20 inset-x-0 flex items-center justify-center text-center">
          <h1 className="text-white text-5xl sm:text-8xl font-tangerine leading-tight px-4">
            Alyssa Turns 18
          </h1>
        </div>
      </div>

      {/* Decorative Background Image */}
      <div className="flex justify-center">
        <img
          src={bgImage}
          alt="bg decorative"
          className="w-full h-auto object-cover mb-10 sm:mb-20 "
        />
      </div>

      {/* Invitation Text */}
      <section className="flex flex-col items-center px-4 sm:px-0 text-center mt-[-40px] sm:mt-[-110px] z-10">
        <h2 className="text-6xl sm:text-9xl font-light font-tangerine text-[#1E2F5C] mb-4">
          You Are Invited!
        </h2>
        <p className="text-base sm:text-lg">
          Join me for an enchanted evening filled with joy and warmth
        </p>
        <p className="text-base sm:text-lg">
          as I celebrate the beginning of a new chapter in my life
        </p>
        <img src={design3} width={100} color="#1E2F5C" className="my-4" />
        <p className=" text-sm sm:text-base">
          Please RSVP before <strong>February 8, 2026</strong> so we can reserve
          a place for you
        </p>

        <Button asChild className="m-6 px-8 py-4 text-base sm:text-lg">
          <a
            href="https://forms.gle/fb6DC3ypKMGATBTs7"
            target="_blank"
            rel="noopener noreferrer"
          >
            RSVP
          </a>
        </Button>
      </section>

      <section className="w-full flex flex-col items-center mt-14 px-6 sm:px-10 lg:px-20 text-center">
        <h3 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-8 font-tangerine text-[#1E2F5C]">
          Event Details
        </h3>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 w-full">
          {/* Dress Codes */}
          <div className="flex flex-col items-center">
            <Icon
              icon="mdi-light:clock"
              width={70}
              className="text-[#1E2F5C]"
            />
            <h4 className="mt-4 text-lg font-semibold">Dress Codes</h4>
            <div className="flex flex-wrap justify-center gap-4 p-4">
              <div className="w-16 h-16 bg-white rounded-full border border-gray-300" />
              <div className="w-16 h-16 bg-[#1E2F5C] rounded-full" />
              <div className="w-16 h-16 bg-black rounded-full" />
            </div>
          </div>

          {/* What to Wear */}
          <div className="flex flex-col items-center">
            <Icon
              icon="mdi:account-tie-outline"
              width={70}
              className="text-[#1E2F5C]"
            />
            <h4 className="mt-4 mb-4 text-lg font-bold">What to Wear</h4>
            <div className="italic text-base sm:text-lg">
              <p>Formal or Semi-Formal Attire,</p>
              <p>We Can’t Wait to See You!</p>
            </div>
          </div>

          {/* Call Time */}
          <div className="flex flex-col items-center">
            <Icon
              icon="material-symbols:call-outline-sharp"
              width={70}
              className="text-[#1E2F5C]"
            />
            <h4 className="mt-4 mb-4 text-lg font-bold">Call Time</h4>
            <div className="italic text-base sm:text-lg">
              <p>Around 5:00 PM for registration</p>
              <p>We Can’t Wait to See You!</p>
            </div>
          </div>
        </div>
      </section>

   <section className="bg-[#0f1629] my-14 flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-16 px-6 sm:px-10 lg:px-30 py-10">
  {/* Left content */}
  <div className="text-white w-full lg:w-1/2 flex flex-col gap-8 text-center lg:text-left">
    <h3 className="text-5xl sm:text-6xl lg:text-8xl font-bold font-tangerine">
      Birthday Venue!
    </h3>

    <p className="font-extralight text-base sm:text-lg lg:text-xl leading-relaxed">
     Join us as we celebrate a night filled with joy, laughter, and unforgettable memories.
    </p>

    <div>
      <h6 className="font-black text-3xl sm:text-4xl font-tangerine">Date</h6>
      <p className="font-extralight text-2xl sm:text-3xl">
        December 25th, 2025
      </p>
    </div>

    <div>
      <h6 className="font-bold text-3xl sm:text-4xl font-tangerine">Time</h6>
      <p className="font-extralight text-2xl sm:text-3xl">5:00 PM</p>
    </div>

    <div>
      <h6 className="font-bold text-3xl sm:text-4xl font-tangerine">Place</h6>
      <p className="font-extralight text-2xl sm:text-3xl">
        Casa Eugenia Events Place
      </p>
    </div>
  </div>

  {/* Right content */}
  <div className="w-full lg:w-1/2 flex flex-col gap-6">
    <iframe
      className="w-full h-64 sm:h-80 rounded-lg"
      src="https://maps.google.com/maps?width=100%25&amp;height=300&amp;hl=en&amp;q=5%204th%20St,%20Marikina,%201800%20Metro%20Manila+(Casa%20Eugenia%20Events%20Place)&amp;t=&amp;z=14&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
      loading="lazy"
    ></iframe>

    <div className="flex flex-wrap justify-center lg:justify-center gap-4">
      <img
        src={place}
        alt="Venue view 1"
        className="w-32 sm:w-40 lg:w-60 rounded-lg object-cover"
      />
      <img
        src={place2}
        alt="Venue view 2"
        className="w-32 sm:w-40 lg:w-60 rounded-lg object-cover"
      />
      <img
        src={place3}
        alt="Venue view 3"
        className="w-32 sm:w-40 lg:w-60 rounded-lg object-cover"
      />
    </div>
  </div>
</section>

      {/* Name Lists */}
      <div className="relative flex flex-col items-center gap-20 mt-10">
        <img
          src={design}
          width={500}
          color="#1E2F5C"
          className="absolute left-0 top-80 text-[#1E2F5C] z-0 opacity-40 lg:opacity-100"
        />

        <img
          src={design2}
          width={500}
          color="#1E2F5C"
          className="absolute right-0 top-200 text-[#1E2F5C] opacity-40 lg:opacity-100"
        />

        <Namelist title="18 Roses" names={roses18Names} />
        <Namelist title="18 Candles" names={candles18Names} />
        <Namelist title="18 Blue Bills" names={bills18Names} />
      </div>

      {/* Bottom Decoration */}
      <div className="flex justify-end items-end">
        <img
          src={bgImage}
          alt="bg bottom"
          className="w-full h-auto object-cover rotate-180"
        />
      </div>
    </div>
  );
}

export default App;
