"use client";
import React from 'react';
import { Icon } from '@iconify/react';
import Image from 'next/image';
import Link from 'next/link';
import Universityprice from '@/components/ui/Universityprice';
import { BookOpen } from 'lucide-react';

const EMUPage = () => {
  const universityImages = [
    "/universities/Easter Med3.jpg", 
    "/universities/Easter Med4.jpg",
    "/universities/Easter Med.jpg",
    "/Near east 4.jpg",
  ];

  const stats = [
    { label: "Faculties", val: "12", icon: "solar:library-bold" },
    { label: "Programs", val: "141+", icon: "solar:notebook-bold" },
    { label: "Ranking", icon: "solar:ranking-bold", val: "World Top 600" },
    { label: "Students", val: "17,500+", icon: "solar:users-group-rounded-bold" },
  ];

  return (
    <div className="bg-slate-50 min-h-screen pt-28 pb-20 font-sans">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* --- Header Section (EMU Clean Theme) --- */}
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm font-bold text-[#ea580c] uppercase tracking-widest">
              <Link href="/universities" className="hover:underline">Universities</Link>
              <span>/</span>
              <span className="text-gray-400">EMU Famagusta</span>
            </div>

            {/* Logo Section (Commented Out for clean toggle) */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              {/* <div className="relative w-20 h-20 bg-white p-2 rounded-2xl shadow-md border border-gray-100 shrink-0 flex items-center justify-center">
                <Image 
                  src="/universities/emu-logo.png" 
                  alt="Eastern Mediterranean University Logo"
                  width={70}
                  height={70}
                  className="object-contain"
                  priority
                />
              </div> 
              */}
              <h1 className="text-5xl md:text-6xl font-black text-gray-950 leading-tight">
                Eastern Mediterranean <span className="text-[#ea580c]">University</span>
              </h1>
            </div>

            <div className="flex items-center gap-3 text-lg text-gray-600 font-medium">
              <Icon icon="solar:map-point-wave-bold" className="text-[#ea580c] w-6 h-6" />
              Famagusta (Gazimağusa), Northern Cyprus
            </div>
          </div>
          
          <div className="hidden md:block">
             <div className="bg-white px-6 py-4 rounded-3xl shadow-xl shadow-orange-50 border border-gray-100 flex items-center gap-4">
                <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center">
                  <Icon icon="solar:globus-bold" className="text-[#ea580c] w-7 h-7" />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase">Prestige</p>
                  <p className="text-gray-900 font-extrabold text-lg uppercase">State Institution</p>
                </div>
             </div>
          </div>
        </div>

        {/* --- Hero Gallery --- */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-16 h-[500px]">
          <div className="md:col-span-8 relative overflow-hidden rounded-[2.5rem] shadow-2xl group">
            <Image src={universityImages[0]} alt="EMU Main" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1e1b4b]/70 via-transparent to-transparent flex items-end p-10">
              <p className="text-white text-2xl font-bold">Lala Mustafa Paşa Sports & Social Complex</p>
            </div>
          </div>
          <div className="md:col-span-4 grid grid-rows-2 gap-4">
            <div className="relative overflow-hidden rounded-[2rem] shadow-xl border-2 border-white">
              <Image src={universityImages[1]} alt="EMU Campus" fill className="object-cover" />
            </div>
            <div className="relative overflow-hidden rounded-[2rem] shadow-xl border-2 border-white">
              <Image src={universityImages[2]} alt="EMU Social" fill className="object-cover" />
            </div>
          </div>
        </div>

        {/* --- Main Content --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Side: Info */}
          <div className="lg:col-span-8 space-y-12">
            <div className="prose prose-lg max-w-none">
              <h2 className="text-3xl font-extrabold text-gray-950 mb-6 flex items-center gap-3">
                <span className="w-1.5 h-8 bg-[#ea580c] rounded-full"></span>
                Academic Excellence & Global Reach
              </h2>
              <div className="space-y-4 text-gray-700 text-xl leading-relaxed text-justify">
                <p>
                  Established in 1979 as a high technology institute, <strong className="text-gray-950">Eastern Mediterranean University (EMU)</strong> has evolved into the most prestigious 
                  <span className="text-[#ea580c] font-bold"> state-funded university</span> in Northern Cyprus. It is the only university in the region 
                  to consistently appear in the Times Higher Education (THE) World University Rankings.
                </p>
                <p>
                  With a massive 2,200-acre campus, EMU offers a vibrant international atmosphere, hosting students from over <strong className="text-gray-950">110 different countries</strong>. 
                  All programs are accredited by internationally recognized bodies such as <strong className="text-gray-950">ABET, AACSB, and TEDQUAL</strong>, ensuring your degree is 
                  valid and respected globally.
                </p>
              </div>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { t: "International Accreditations", d: "Programs certified by ABET, AACSB, and MÜDEK.", i: "solar:verified-check-bold" },
                { t: "Modern Social Life", d: "Over 50 student clubs and annual international festivals.", i: "solar:music-note-bold" },
                { t: "Research Pioneers", d: "Home to 30+ research centers focusing on energy and health.", i: "solar:test-tube-bold" },
                { t: "Strategic Location", d: "Located in Famagusta, blending modern education with history.", i: "solar:city-bold" },
              ].map((item, i) => (
                <div key={i} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex gap-5 hover:border-orange-200 transition-all">
                  <div className="w-14 h-14 bg-orange-50/50 rounded-2xl flex items-center justify-center shrink-0">
                    <Icon icon={item.i} className="text-[#ea580c] w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-950 text-lg">{item.t}</h4>
                    <p className="text-gray-500 text-sm leading-snug">{item.d}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Price Component */}
            <Universityprice
              name="Eastern Mediterranean University" 
              color="#ea580c" 
              icon={<BookOpen />}
              scholarshipLabel="75%"
              rows={[
                { program: "Medicine", fiftyPrice: "7,823€", fiftyScholarship: "7,823€", oneHundredPrice: "—", oneHundredScholarship: "No Scholarship" },
                { program: "Dentistry", fiftyPrice: "6,495€", fiftyScholarship: "6,495€", oneHundredPrice: "12,990€", oneHundredScholarship: "577€" },
                { program: "Pharmacy", fiftyPrice: "4,883€", fiftyScholarship: "4,883€", seventyFivePrice: "2,730€", seventyFiveScholarship: "2,730€", oneHundredPrice: "9,765€", oneHundredScholarship: "577€" },
              ]}
            />

            {/* Map Area */}
            <div className="space-y-6">
               <h3 className="text-2xl font-bold text-gray-950 flex items-center gap-3">
                <Icon icon="solar:map-bold-duotone" className="text-[#ea580c]" />
                University Campus Location
              </h3>
              <div className="bg-white p-2 rounded-[2.5rem] shadow-2xl border border-white h-[450px] overflow-hidden relative">
                 <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3261.2758133595!2d33.90483837633219!3d35.14352995964998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14dfc949704e6d3d%3A0xc665780f2d4f208!2sEastern%20Mediterranean%20University!5e0!3m2!1sen!2s!4v1709800000000!5m2!1sen!2s"
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen 
                  loading="lazy"
                  className="rounded-[2.2rem]"
                ></iframe>
              </div>
            </div>
          </div>

          {/* Right Side: Premium Sticky Sidebar */}
          <div className="lg:col-span-4">
            <div className="bg-[#0f172a] text-white p-8 rounded-[2.5rem] shadow-2xl sticky top-28 border-b-8 border-[#ea580c]">
              <h3 className="text-2xl font-bold mb-8 tracking-tight">University Snapshot</h3>
              <div className="space-y-6">
                {stats.map((s, i) => (
                  <div key={i} className="flex items-center justify-between group">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-[#1e293b] rounded-xl flex items-center justify-center border border-slate-800/50">
                        <Icon icon={s.icon} className="text-orange-400 w-6 h-6" />
                      </div>
                      <span className="text-slate-300 font-medium">{s.label}</span>
                    </div>
                    <span className="text-xl font-black text-white">{s.val}</span>
                  </div>
                ))}
              </div>

              <div className="mt-10 pt-8 border-t border-slate-800">
                <p className="text-slate-400 text-sm italic leading-relaxed opacity-90">
                  "EMU provided me with a truly global perspective and a degree that opened doors for my career in Europe."
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center font-bold text-slate-900">MA</div>
                  <div>
                    <p className="font-bold text-sm">Mehmet Ali</p>
                    <p className="text-xs text-orange-400">Computer Science Alumnus</p>
                  </div>
                </div>
              </div>

              <a 
                href="/#contact"
                target="_blank"
                className="mt-8 w-full py-4 bg-white hover:bg-gray-100 text-[#0f172a] font-black rounded-2xl transition-all flex items-center justify-center gap-2 shadow-lg"
              >
                Apply Now
                <Icon icon="solar:arrow-right-up-linear" />
              </a>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default EMUPage;