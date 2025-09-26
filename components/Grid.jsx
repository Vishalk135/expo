"use client";
import React from "react";

export default function GridSection() {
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
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold mb-6 text-center">Latest News</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {items.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-64 object-cover"
            />
            <div className="p-4 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-bold text-lg">{item.title}</h3>
                <p className="text-gray-600 text-sm mt-2">{item.description}</p>
              </div>
              <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition self-start">
                Read More
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
