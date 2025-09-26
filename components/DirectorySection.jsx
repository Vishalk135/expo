"use client";
import { useEffect, useState } from "react";
import {
  FaTooth,
  FaFlask,
  FaBriefcaseMedical,
  FaStethoscope,
  FaGlasses,
  FaCapsules,
  FaHospital,
  FaHeartbeat,
} from "react-icons/fa";
import Image from "next/image";
import med from "../public/images/Medhosp-header-banner.jpg"; 
import explore from "../public/explore.jpg"; 

export default function DirectorySection() {
  const [useVideo, setUseVideo] = useState(true);

  useEffect(() => {
    const updateUseVideo = () => {
      if (!navigator.onLine) {
        setUseVideo(false);
        return;
      }

      if (navigator.connection) {
        const connection = navigator.connection.effectiveType;
        if (connection.includes("2g") || connection.includes("3g")) {
          setUseVideo(false); // slow network: use image
          return;
        }
      }

      setUseVideo(true); // otherwise, use video
    };

    // initial check
    updateUseVideo();

    // listen for network changes
    window.addEventListener("online", updateUseVideo);
    window.addEventListener("offline", updateUseVideo);

    return () => {
      window.removeEventListener("online", updateUseVideo);
      window.removeEventListener("offline", updateUseVideo);
    };
  }, []);

  const items = [
    { icon: <FaTooth size={28} />, label: "Dental" },
    { icon: <FaHeartbeat size={28} />, label: "Healthcare" },
    { icon: <FaHospital size={28} />, label: "Hospital Supplies" },
    { icon: <FaFlask size={28} />, label: "Laboratory" },
    { icon: <FaStethoscope size={28} />, label: "Medical Equipment" },
    { icon: <FaGlasses size={28} />, label: "Optical" },
    { icon: <FaBriefcaseMedical size={28} />, label: "General" },
    { icon: <FaCapsules size={28} />, label: "Pharmaceuticals" },
  ];

  return (
    <div className="relative w-full">
      {/* Background */}
      {useVideo ? (
        <video
          src="/videos/abc.mp4"
          autoPlay
          loop
          muted
          playsInline
          poster="/images/fallback-banner.jpg"
          className="absolute inset-0 w-full h-full object-cover -z-10"
        />
      ) : (
        <Image
          src={med}
          alt="Medical Banner"
          fill
          className="object-cover absolute inset-0 -z-10"
        />
      )}

      {/* Content over background */}
      <div className="container mx-auto px-6 py-10 flex flex-col lg:flex-row gap-10 relative z-10">
        {/* Main Directory Section */}
        <div className="flex-1 flex flex-col space-y-6">
          {/* Banner Image */}
          <div className="w-full relative h-4 md:h-80 lg:h-40 rounded-lg overflow-hidden shadow-lg">
            <Image
              src={med}
              alt="Directory Banner"
              fill
              className="object-cover"
            />
          </div>

          {/* Directory Title */}
          <h1 className="text-white text-3xl lg:text-5xl font-bold text-center px-4">
            Directory
          </h1>

          {/* Directory Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 px-4">
            {items.map((item, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center space-y-3 p-4 bg-black/30 rounded-lg shadow-lg transition-transform duration-300 hover:scale-105 hover:shadow-xl"
              >
                <div className="bg-blue-600 text-white p-5 rounded-full shadow-lg">
                  {item.icon}
                </div>
                <p className="text-white font-medium">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <aside className="w-full lg:w-1/3 flex flex-col space-y-8">
          <div className="relative w-full h-60 rounded-lg overflow-hidden shadow-lg">
            <Image
              src={explore}
              alt="Side Ad"
              fill
              className=""
            />
          </div>

          <div className="bg-white rounded-lg shadow-lg border border-gray-200">
            <h3 className="bg-blue-700 text-white px-4 py-3 font-semibold text-sm rounded-t-lg">
              Upcoming Exhibitions
            </h3>
            <div className="p-4 space-y-3">
              <p className="text-blue-700 font-medium text-sm">
                26th MEDEXPO TANZANIA 2025
              </p>
              <div className="relative w-full h-32 rounded-md overflow-hidden">
                <Image
                  src={explore}
                  alt="Expo"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
