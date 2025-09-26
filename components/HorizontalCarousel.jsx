"use client";
import { useRef } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function HorizontalCarousel() {
  const carouselRef = useRef(null);

  const scroll = (direction) => {
    if (carouselRef.current) {
      const scrollAmount = carouselRef.current.offsetWidth; // scroll by full container width
      if (direction === "left") {
        carouselRef.current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
      } else {
        carouselRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
      }
    }
  };

  const items = [
    {
      image: "https://medhospafrica.com/wp-content/uploads/elementor/thumbs/MEDHOSP2-r9wnh0nrgveczz8benwh0oj4cvqonz1stq2k7b45fs.jpg",
      title: "Africa Determines How to Improve and Harmonise Health Data Governance",
      description: "In order to guarantee that healthcare data is handled, safeguarded and used responsibly throughout its lifecycle, a framework of policies "
    },
    {
      image: "https://medhospafrica.com/wp-content/uploads/elementor/thumbs/MEDHOSP-r9wn5tf00y2cn9i1tblit0adiky7xtkyaa79blq1l4.jpg",
      title: "The Revolutionary Role That Korea Has Played in Improving Tanzania’s Health and Educational Systems",
      description: "To improve STEM learning environments at 13 model secondary schools in Dodoma and Simiyu"
    },
    {
      image: "https://medhospafrica.com/wp-content/uploads/elementor/thumbs/medhospafrica-Unlock-Growth-in-the-Heart-of-East-Africa-r87c0higyuywt1pgtgc6dse29k0phphj90dxilwdxk.jpg",
      title: "Unlock Growth in the Heart of East Africa",
      description: "Unlock Growth in the Heart of East Africa: Tanzania’s Booming Healthcare Market Awaits Exporters!"
    },
    {
      image: "https://medhospafrica.com/wp-content/uploads/elementor/thumbs/MedH-r879ku29o0zc630xn2dldeno321ipsim76cxgpv05k.jpg",
      title: "The Leaders of China and Kenya Believe That Their Relationship Has “Upgraded to a New Level” During Ruto’s State Visit",
      description: "The leaders of China and Kenya say their relationship is going “to a new level."
    }
  ];

  return (
    <div className="relative w-full">
      {/* Left Arrow */}
      <button
        onClick={() => scroll("left")}
        className="absolute left-2 top-1/2 transform -translate-y-1/2 z-10 bg-white/80 p-2 rounded-full shadow hover:bg-white transition"
      >
        <FaChevronLeft size={20} />
      </button>

      {/* Right Arrow */}
      <button
        onClick={() => scroll("right")}
        className="absolute right-2 top-1/2 transform -translate-y-1/2 z-10 bg-white/80 p-2 rounded-full shadow hover:bg-white transition"
      >
        <FaChevronRight size={20} />
      </button>

      {/* Carousel */}
      <div
        ref={carouselRef}
        className="flex overflow-x-auto scroll-smooth snap-x snap-mandatory scrollbar-hide space-x-4 py-4"
      >
        {items.map((item, index) => (
          <div
            key={index}
            className="flex-shrink-0 w-[90%] md:w-[70%] lg:w-[50%] snap-start bg-white rounded-lg shadow-lg overflow-hidden flex flex-col items-center"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-[90%] md:w-[80%] lg:w-[70%] h-64 object-cover rounded mt-4"
            />
            <div className="p-4 flex-1 flex flex-col justify-between w-full">
              <div>
                <h3 className="font-bold text-xl text-center md:text-left">{item.title}</h3>
                <p className="text-gray-600 text-sm mt-2 text-center md:text-left">{item.description}</p>
              </div>
              <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition self-center md:self-start">
                Read More
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
