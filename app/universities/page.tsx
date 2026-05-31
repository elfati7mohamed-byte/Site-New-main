 "use client";
import React from 'react';
import { Icon } from '@iconify/react';
import Image from 'next/image';
import Link from 'next/link';

// مصفوفة البيانات بعد ترتيب الأيقونات والخصائص بشكل متناسق وصحيح بنسبة 100% /arrays
const universitiesData = [
  {
    name: "Bahçeşehir Cyprus University",
    slug: "bahcesehir-cyprus-university",
    location: "Alayköy, Northern Cyprus",
    color: "#0056B3", // اللون الأزرق المعتمد لجامعة BAU
    image: "/universities/bahcesehir-university-cyprus-hvac-system-800x400.webp",
    stats: ["15,000+ Students", "45 Programs", "Global Network"],
    icon: "solar:cpu-bold", // تم تبديل الأيقونة هنا لتصبح أيقونة المعالج
  },
  {
    name: "Eastern Mediterranean University",
    slug: "eastern-mediterranean-university",
    location: "Famagusta, Northern Cyprus",
    color: "#ea580c", // اللون البرتقالي لجامعة EMU
    image: "/universities/Easter Med3.jpg",
    stats: ["17,500+ Students", "141+ Programs", "World Top 600"],
    icon: "solar:library-bold",
  },
  {
    name: "Cyprus International University",
    slug: "cyprus-international-university",
    location: "Nicosia, Northern Cyprus",
    color: "#8a1538", // اللون العنابي لجامعة CIU
    image: "/universities/Ciu-University-Banner-Hamiholding.webp", 
    stats: ["Modern Campus", "High Tech Labs", "Global Recognition"],
    icon: "solar:globus-bold",
  },
  {
    name: "University of Kyrenia",
    slug: "university-of-kyrenia",
    location: "Kyrenia, Northern Cyprus",
    color: "#0ea5e9", // اللون الأزرق البحري لجيرنه/كيرينيا
    image: "/universities/keyrenia.jpg", 
    stats: ["Maritime Studies", "Aviation Hub", "Stunning Location"],
    icon: "solar:case-minimalistic-bold", 
  },
  {
    name: "Girne American University",
    slug: "girne-american-university",
    location: "Kyrenia, Northern Cyprus",
    color: "#1e3a8a", // الكحلي الغامق للجامعة الأمريكية
    image: "/universities/gau face.jpg",
    stats: ["American System", "35+ Years Prestige", "Multicultural"],
    icon: "solar:star-bold",
  },
  {
    name: "Near East University",
    slug: "near-east-university",
    location: "Nicosia, Northern Cyprus",
    color: "#10b981", // اللون الأخضر لجامعة الشرق الأدنى
    image: "/universities/ns1.jpg",
    stats: ["Supercomputer Hub", "Massive Campus", "Top Ranked"],
    icon: "solar:square-academic-cap-bold", // تم تبديل الأيقونة هنا لتصبح قبعة التخرج
  },
  {
    name: "Final International University",
    slug: "final-international-university",
    location: "Girne (Kyrenia), Northern Cyprus",
    color: "#E31E24", // اللون الأحمر الرسمي لجامعة فاينال
    image: "/universities/final.png",
    stats: ["Global Network", "Seaside Campus", "High Tech Labs"], 
    icon: "solar:medal-ribbons-bold" 
  }
];

const UniversitiesPage = () => {
  return (
    <div className="bg-slate-50 min-h-screen pt-28 pb-20 font-sans">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* --- Header Section --- */}
        <div className="mb-16 text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-sm font-bold text-blue-900 uppercase tracking-widest">
            <Icon icon="solar:global-bold" className="w-4 h-4 text-blue-600" />
            Northern Cyprus Hub
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-gray-950 leading-tight tracking-tight">
            Explore Top <span className="text-blue-600">Universities</span>
          </h1>
          <p className="text-gray-500 text-lg md:text-xl font-medium leading-relaxed">
            Find your perfect academic path. Discover world-class institutions, accredited programs, and vibrant student lifestyles in Northern Cyprus.
          </p>
        </div>

        {/* --- Grid Listing --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {universitiesData.map((uni, idx) => (
            <div 
              key={idx} 
              className="bg-white rounded-[2.5rem] overflow-hidden border border-gray-100 shadow-xl shadow-slate-100/50 flex flex-col group hover:shadow-2xl hover:border-gray-200 transition-all duration-300"
            >
              {/* Image Banner */}
              <div className="h-56 relative w-full overflow-hidden bg-slate-100 shrink-0">
                <Image 
                  src={uni.image} 
                  alt={uni.name} 
                  fill 
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-w-7xl) 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/40 via-transparent to-transparent" />
                
                {/* Floating Icon Indicator */}
                <div 
                  className="absolute bottom-4 right-6 w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-lg border border-white/20"
                  style={{ backgroundColor: uni.color }}
                >
                  <Icon icon={uni.icon} className="w-6 h-6" />
                </div>
              </div>

              {/* Content Details */}
              <div className="p-8 flex flex-col flex-grow justify-between space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                    <Icon icon="solar:map-point-bold" style={{ color: uni.color }} className="w-4 h-4" />
                    {uni.location}
                  </div>
                  <h3 className="text-2xl font-extrabold text-gray-950 leading-snug group-hover:text-blue-600 transition-colors">
                    {uni.name}
                  </h3>
                </div>

                {/* Badges/Stats List */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {uni.stats?.map((stat, sIdx) => (
                    <span 
                      key={sIdx} 
                      className="text-xs font-bold px-3 py-1.5 rounded-xl bg-slate-50 text-gray-600 border border-slate-100"
                    >
                      {stat}
                    </span>
                  ))}
                </div>

                {/* Action Link Button */}
                <div className="pt-4 border-t border-gray-50">
                  <Link 
                    href={`/universities/${uni.slug}`}
                    className="w-full py-4 rounded-2xl font-black text-center transition-all flex items-center justify-center gap-2 group/btn shadow-sm"
                    style={{ 
                      backgroundColor: `${uni.color}10`, // شفافية 10% للخلفية الأساسية للزر
                      color: uni.color 
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = uni.color;
                      e.currentTarget.style.color = '#ffffff';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = `${uni.color}10`;
                      e.currentTarget.style.color = uni.color;
                    }}
                  >
                    View University Details
                    <Icon icon="solar:arrow-right-linear" className="w-5 h-5 transition-transform group-hover/btn:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default UniversitiesPage;