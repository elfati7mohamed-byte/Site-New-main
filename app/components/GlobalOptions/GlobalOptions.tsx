"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const countries = [
  {
    name: "Study in Turkey",
    description: "Experience high-quality education with affordable tuition fees and a vibrant cultural heritage.",
    benefits: ["Modern Campuses", "Easy Visa", "Strategic Location"],
    img: "/turkey.jpg", // Corrected: removed 'public' and added '/'
    link: "/countries/turkey",
  },
  {
    name: "Study in Cyprus",
    description: "Enjoy a safe environment and international degrees in the heart of the Mediterranean.",
    benefits: ["English-Taught", "Safe Environment", "High Success"],
    img: "/cyprus.jpg", // Corrected: added '/'
    link: "/countries/cyprus",
  },
  {
    name: "Study in Malaysia",
    description: "A global education hub offering dual-degree programs and a unique multicultural lifestyle.",
    benefits: ["Dual Degrees", "Low Cost", "Innovation"],
    img: "/malaysia.jpg", // Corrected: added '/'
    link: "/countries/malaysia",
  },
  {
  name: "Study in Rwanda",
  description: "Join the rising star of Africa, known for its incredible safety and tech-driven future.",
  benefits: ["Safe & Clean", "IT Hub", "Fast Growth"],
  img: "/Kigali-City-2-1.png", // FIXED: Removed 'public' and kept the leading '/'
  link: "/countries/rwanda",    // FIXED: Using lowercase to match standard folder naming
},
  {
    name: "Study in Uganda",
    description: "Explore diverse academic programs in a rapidly growing economy with tropical beauty.",
    benefits: ["Diversity", "Low Costs", "Research"],
    img: "/kampala-road.webp", // Corrected: added '/'
    link: "/countries/ugand",
  },
];

const GlobalOptions = () => {
  const duplicatedCountries = [...countries, ...countries];

  return (
    <section id="global-options" className="py-24 bg-white-50 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 mb-16 text-center">
        <h2 className="text-indigo-600 font-bold tracking-widest uppercase text-sm mb-3">Global Destinations</h2>
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900">Where Your Dreams Become Reality</h1>
      </div>

      <div className="relative flex overflow-hidden">
        <motion.div
          className="flex gap-8"
          animate={{
            x: ["0%", "-50%"],
          }}
          transition={{
            ease: "linear",
            duration: 30,
            repeat: Infinity,
          }}
          style={{ width: "fit-content" }}
        >
          {duplicatedCountries.map((country, i) => (
            <div
              key={i}
              className="w-[350px] shrink-0 group bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-100 flex flex-col h-[550px]"
            >
              <div className="relative h-60 w-full overflow-hidden">
                <Image
                  src={country.img}
                  alt={country.name}
                  fill
                  sizes="350px"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              <div className="p-8 flex flex-col flex-1">
                <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-indigo-600 transition-colors">
                  {country.name}
                </h3>
                <p className="text-gray-600 mb-6 text-sm line-clamp-3">
                  {country.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {country.benefits.map((benefit, idx) => (
                    <span key={idx} className="px-3 py-1 bg-indigo-50 text-indigo-600 text-[10px] font-semibold rounded-full uppercase">
                      {benefit}
                    </span>
                  ))}
                </div>

                <div className="mt-auto">
                  <Link
                    href={country.link}
                    className="flex items-center justify-center w-full py-3 rounded-xl bg-indigo-600 text-white font-bold hover:bg-indigo-700 transition-all"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-gray-50 to-transparent z-10"></div>
        <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-gray-50 to-transparent z-10"></div>
      </div>
    </section>
  );
};

export default GlobalOptions;
