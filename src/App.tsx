import "./App.css";
import bgImage from "./assets/inv-bg4.png";
//import mainImage from "./assets/Cloei7_2.jpg";
//import mainImage from "./assets/cloei_main2.jpg";
import mainImage from "./assets/pics/cl_20.jpg";

import place from "./assets/place.jpg";
import place2 from "./assets/place2.jpg";
import place3 from "./assets/place3.jpg";
import design from "./assets/design.png";
import design2 from "./assets/design2.png";
import design3 from "./assets/design3.png";

import cl1 from "./assets/pics/cl_1.jpg";
import cl2 from "./assets/pics/cl_2.jpg";
import cl3 from "./assets/pics/cl_3.jpg";
import cl4 from "./assets/pics/cl_4.jpg";
import cl5 from "./assets/pics/cl_5.jpg";
import cl6 from "./assets/pics/cl_6.jpg";
import cl13 from "./assets/pics/cl_13.jpg";
import cl14 from "./assets/pics/cl_14.jpg";
import cl15 from "./assets/pics/cl_15.jpg";
import cl16 from "./assets/pics/cl_16.jpg";
import cl17 from "./assets/pics/cl_17.jpg";
import cl18 from "./assets/pics/cl_18.jpg";


import { Button } from "./components/ui/button";
import Namelist from "./components/nameList";
import { roses18Names, candles18Names, bills18Names } from "./data/names";
import { Icon } from "@iconify-icon/react";
import FadeInSection from "./lib/intersectionObserver";

function App() {
  return (
    <div className="bg-[#dfe5f5] text-center">
      {/* Hero Section */}
      <div className="relative w-full h-[80vh] sm:h-[960px]">
        <img
          src={mainImage}
          alt="bg"
          className="w-full h-full object-cover "
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-[#0B1430]/10"></div>

        {/* Top text */}
        <div className="absolute top-16 sm:top-20 inset-x-0 flex items-center justify-center">
          <FadeInSection>
            <h1 className="text-white text-4xl sm:text-6xl font-tangerine">
              07 March 2026
            </h1>
          </FadeInSection>
        </div>

        {/* Bottom text */}
        <div className="absolute bottom-16 sm:bottom-20 inset-x-0 flex items-center justify-center text-center">
          <FadeInSection>
            <h1 className="text-white text-5xl sm:text-8xl font-tangerine leading-tight px-4">
              Alyssa Turns 18
            </h1>
          </FadeInSection>
        </div>



      </div>

      {/* Decorative Background Image */}
      {/* <div className="flex justify-center">
        <img
          src={bgImage}
          alt="bg decorative"
          className="w-full h-auto object-cover "
        />
      </div> */}

      {/* Invitation Text */}
      <FadeInSection>
        <section className="flex flex-col items-center px-4 sm:px-0 text-center mt-[40px] sm:mt-[110px] z-10">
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
            Please RSVP before <strong>February 8, 2026</strong> so we can
            reserve a place for you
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
      </FadeInSection>

      <section className="w-full flex flex-col items-center mt-14 px-6 sm:px-10 lg:px-20 text-center">
        <FadeInSection>
          <h3 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-8 font-tangerine text-[#1E2F5C]">
            Event Details
          </h3>
        </FadeInSection>

        {/* Grid */}
        <div className="w-full">
          <FadeInSection>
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

                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 bg-white rounded-full border border-gray-300" />
                    <p className="italic text-base sm:text-lg">white</p>
                  </div>

                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 bg-[#BCC6CC] rounded-full" />
                     <p className="italic text-base sm:text-lg">silver/gray</p>
                  </div>

                  <div className="flex flex-col items-center">
                  <div className="w-16 h-16 bg-black rounded-full" />
                  <p className="italic text-base sm:text-lg">black</p>
                  </div>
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
          </FadeInSection>
        </div>
      </section>


      <FadeInSection>
      <section className="bg-[#0f1629] my-14 flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-16 px-6 sm:px-10 lg:px-30 py-10">
        {/* Left content */}
        <div className="text-white w-full lg:w-1/2 flex flex-col gap-8 text-center lg:text-left">
          <h3 className="text-5xl sm:text-6xl lg:text-8xl font-bold font-tangerine">
            Birthday Venue!
          </h3>

          <p className="font-extralight text-base sm:text-lg lg:text-xl leading-relaxed">
            Join us as we celebrate a night filled with joy, laughter, and
            unforgettable memories.
          </p>

          <div>
            <h6 className="font-black text-3xl sm:text-4xl font-tangerine">
              Date
            </h6>
            <p className="font-extralight text-2xl sm:text-3xl">
              December 25th, 2025
            </p>
          </div>

          <div>
            <h6 className="font-bold text-3xl sm:text-4xl font-tangerine">
              Time
            </h6>
            <p className="font-extralight text-2xl sm:text-3xl">5:00 PM</p>
          </div>

          <div>
            <h6 className="font-bold text-3xl sm:text-4xl font-tangerine">
              Place
            </h6>
            <p className="font-extralight text-2xl sm:text-3xl">
              Casa Eugenia Events Place
            </p>
          </div>
        </div>

        {/* Right content */}
        <div className="w-full lg:w-1/2 flex flex-col gap-6">
          <iframe
            className="w-full h-64 sm:h-80 rounded-lg"
            src="https://maps.google.com/maps?width=1000&amp;height=300&amp;hl=en&amp;q=Casa Eugenia Events Place&amp;t=&amp;z=14&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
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
</FadeInSection>
      {/* Name Lists */}
      <div className="relative flex flex-col items-center gap-20 mt-10">
        <img
          src={design}
          width={500}
          color="#1E2F5C"
          className="absolute left-0 top-0 text-[#1E2F5C] z-0 opacity-40 lg:opacity-100"
        />

        <img
          src={design2}
          width={500}
          color="#1E2F5C"
          className="absolute right-0 top-200 text-[#1E2F5C] opacity-40 lg:opacity-100"
        />
        <FadeInSection>
          <Namelist title="18 Roses" names={roses18Names} />
        </FadeInSection>
      <div className="relative w-full overflow-hidden">
          <div className="pointer-events-none absolute left-0 top-0 h-full w-16 bg-gradient-to-r from-white to-transparent z-20" />
        <div className="pointer-events-none absolute right-0 top-0 h-full w-16 bg-gradient-to-l from-white to-transparent z-20" />
        <div className="flex w-max animate-scroll-left">
          {[cl1, cl2, cl4, cl3, cl5, cl6].map((img, i) => (
            <img
              key={i}
              src={img}
              className="mx-4 my-4 z-10 w-40 sm:w-56 md:w-72 lg:w-80"
              alt=""
            />
          ))}

          {/* duplicate for seamless loop */}
          {[cl1, cl2, cl4, cl3, cl5, cl6].map((img, i) => (
            <img
              key={`dup-${i}`}
              src={img}
              className="mx-4 my-4 z-10 w-40 sm:w-56 md:w-72 lg:w-80"
              alt=""
            />
          ))}
        </div>
      </div>
        <FadeInSection>
          <Namelist title="18 Candles" names={candles18Names} />
        </FadeInSection>

      <div className="relative w-full overflow-hidden">
          <div className="pointer-events-none absolute left-0 top-0 h-full w-16 bg-gradient-to-r from-white to-transparent z-20" />
        <div className="pointer-events-none absolute right-0 top-0 h-full w-16 bg-gradient-to-l from-white to-transparent z-20" />
        <div className="flex w-max animate-scroll-left">
          {[cl13, cl14, cl15, cl16, cl17, cl18].map((img, i) => (
            <img
              key={i}
              src={img}
              className="mx-4 my-4 z-10 w-40 sm:w-56 md:w-72 lg:w-80"
              alt=""
            />
          ))}

          {/* duplicate for seamless loop */}
          {[cl13, cl14, cl15, cl16, cl17, cl18].map((img, i) => (
            <img
              key={`dup-${i}`}
              src={img}
              className="mx-4 my-4 z-10 w-40 sm:w-56 md:w-72 lg:w-80"
              alt=""
            />
          ))}
        </div>
      </div>

        <FadeInSection>
          <Namelist title="18 Blue Bills" names={bills18Names} />
        </FadeInSection>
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
