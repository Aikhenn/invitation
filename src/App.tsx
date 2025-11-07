import "./App.css";
import bgImage from "./assets/inv-bg4.png";
import mainImage from "./assets/Cloei7_2.jpg";
import { Button } from "./components/ui/button";
import Namelist from "./components/nameList";
import { roses18Names, candles18Names, bills18Names } from "./data/names";

function App() {
  return (
    <div className="bg-[#dfe5f5]">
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
        <p className="mt-6 sm:mt-10 text-sm sm:text-base">
          Please RSVP before <strong>February 8, 2026</strong> so we can reserve a place for you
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

      {/* Name Lists */}
      <div className="flex flex-col items-center gap-20 mt-10">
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
