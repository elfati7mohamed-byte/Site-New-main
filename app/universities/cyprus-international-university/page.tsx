

"use client";
import React from 'react';
import { Icon } from '@iconify/react';
import Image from 'next/image';
import Link from 'next/link';
import Universityprice from '@/components/ui/Universityprice';
import { BookOpen } from 'lucide-react';

const CIUPage = () => {
  // CIU Images from your code
  const universityImages = [
    "/universities/Ciu-University-Banner-Hamiholding.webp",
    "/universities/ciu-1.webp",
    "/universities/ciu-2.jpg",
    "/universities/ciu-3.jpg",
  ];

  const stats = [
    { label: "Students", val: "22,000+", icon: "solar:users-group-rounded-bold" },
    { label: "Programs", val: "100+", icon: "solar:notebook-bold" },
    { label: "Campus", icon: "solar:leaf-bold", val: "Green Tech" },
    { label: "Scholarship", val: "Up to 100%", icon: "solar:wad-of-money-bold" },
  ];

  return (
    <div className="bg-slate-50 min-h-screen pt-28 pb-20 font-sans">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* --- Header Section (CIU Crimson Red Theme) --- */}
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm font-bold text-[#8a1538] uppercase tracking-widest">
              <Link href="/universities" className="hover:underline">Universities</Link>
              <span>/</span>
              <span className="text-gray-400">CIU Cyprus</span>
            </div>

            {/* حاوية الشعار المحدث واسم الجامعة جنباً إلى جنب */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              {/*<div className="relative w-20 h-20 bg-white p-2 rounded-2xl shadow-md border border-gray-100 shrink-0 flex items-center justify-center">
                <Image 
                  src="/universities/ciu-logo.png" 
                  alt="Cyprus International University Logo"
                  width={70}
                  height={70}
                  className="object-contain"
                  priority
                />
              </div>
              */}
              <h1 className="text-5xl md:text-6xl font-black text-gray-950 leading-tight">
                Cyprus International <span className="text-[#8a1538]">University</span>
              </h1>
            </div>

            <div className="flex items-center gap-3 text-lg text-gray-600 font-medium">
              <Icon icon="solar:map-point-wave-bold" className="text-[#8a1538] w-6 h-6" />
              Haspolat, Nicosia, Northern Cyprus
            </div>
          </div>
          
          <div className="hidden md:block">
             <div className="bg-white px-6 py-4 rounded-3xl shadow-xl shadow-red-50 border border-gray-100 flex items-center gap-4">
                <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center">
                  <Icon icon="solar:leaf-bold" className="text-[#8a1538] w-7 h-7" />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase">Sustainability</p>
                  <p className="text-gray-900 font-extrabold text-lg uppercase">Green Campus</p>
                </div>
             </div>
          </div>
        </div>

        {/* --- Hero Gallery Grid --- */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-16 h-[500px]">
          <div className="md:col-span-8 relative overflow-hidden rounded-[2.5rem] shadow-2xl group">
            <Image 
              src={universityImages[0]} 
              alt="CIU Campus Main" 
              fill 
              className="object-cover transition-transform duration-700 group-hover:scale-105" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#4a061a]/70 via-transparent to-transparent flex items-end p-10">
              <p className="text-white text-2xl font-bold">Main Campus Environment</p>
            </div>
          </div>
          <div className="md:col-span-4 grid grid-rows-2 gap-4">
            <div className="relative overflow-hidden rounded-[2rem] shadow-xl border-2 border-white">
              <Image src={universityImages[1]} alt="CIU Campus 1" fill className="object-cover" />
            </div>
            <div className="relative overflow-hidden rounded-[2rem] shadow-xl border-2 border-white">
              <Image src={universityImages[2]} alt="CIU Campus 2" fill className="object-cover" />
            </div>
          </div>
        </div>

        {/* --- Main Content --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          <div className="lg:col-span-8 space-y-12">
            <div className="prose prose-lg max-w-none">
              <h2 className="text-3xl font-extrabold text-gray-950 mb-6 flex items-center gap-3">
                <span className="w-1.5 h-8 bg-[#8a1538] rounded-full"></span>
                University Academic Profile
              </h2>
              <p className="text-gray-700 text-xl leading-relaxed text-justify font-medium">
                Cyprus International University (CIU) is a modern, innovative institution known for its high-tech campus and sustainable 
                <span className="text-[#8a1538] font-bold"> Green Campus</span> initiatives. It offers a wide range of English-taught programs 
                and is one of the most preferred universities for international students, offering 
                <span className="text-[#8a1538] italic font-bold"> guaranteed scholarships ranging from 50% to 100%</span>.
              </p>
            </div>

            {/* Highlights Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { t: "Sustainable Campus", d: "Producing its own solar energy and recycling water.", i: "solar:plain-bold" },
                { t: "Guaranteed Scholarship", d: "Financial aid opportunities for all international students.", i: "solar:wad-of-money-bold" },
                { t: "Modern Dorms", d: "High-standard living spaces on campus.", i: "solar:home-smile-bold" },
                { t: "Dual Degree", d: "Opportunities to earn degrees from UK partners.", i: "solar:globus-bold" },
              ].map((item, i) => (
                <div key={i} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex gap-5 hover:border-red-200 transition-all">
                  <div className="w-14 h-14 bg-red-50/50 rounded-2xl flex items-center justify-center shrink-0">
                    <Icon icon={item.i} className="text-[#8a1538] w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-950 text-lg">{item.t}</h4>
                    <p className="text-gray-500 text-sm leading-snug">{item.d}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* University Price Component */}
            <Universityprice 
              name="Cyprus International University" 
              color="#8a1538" 
              icon={<BookOpen />}
              scholarshipLabel="75%"
              rows={[
                { program: "Medicine", fiftyPrice: "7,823€", fiftyScholarship: "7,823€", oneHundredPrice: "—", oneHundredScholarship: "No Scholarship" },
                { program: "Dentistry", fiftyPrice: "6,495€", fiftyScholarship: "6,495€", oneHundredPrice: "12,990€", oneHundredScholarship: "577€" },
                { program: "Pharmacy", fiftyPrice: "4,883€", fiftyScholarship: "4,883€", seventyFivePrice: "2,730€", seventyFiveScholarship: "2,730€", oneHundredPrice: "9,765€", oneHundredScholarship: "577€" },
              ]}
            />

            {/* Map Area */}
            <div className="bg-white p-2 rounded-[2.5rem] shadow-2xl border border-white h-[450px] overflow-hidden relative">
               <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3261.328325178496!2d33.4111!3d35.2195!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14de10d484439369%3A0x7f488d7f573489e2!2sCyprus%20International%20University!5e0!3m2!1sen!2s!4v1647200000000"
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy"
                className="rounded-[2.2rem]"
              ></iframe>
            </div>
          </div>

          {/* Right Side: CIU Crimson Sticky Sidebar */}
          <div className="lg:col-span-4">
            <div className="bg-[#8a1538] text-white p-8 rounded-[2.5rem] shadow-2xl sticky top-28 border-b-8 border-[#630d26]">
              <h3 className="text-2xl font-bold mb-8 tracking-tight">CIU Highlights</h3>
              <div className="space-y-6">
                {stats.map((s, i) => (
                  <div key={i} className="flex items-center justify-between group">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-[#630d26] rounded-xl flex items-center justify-center border border-red-900/20">
                        <Icon icon={s.icon} className="text-white w-6 h-6" />
                      </div>
                      <span className="text-red-100 font-medium">{s.label}</span>
                    </div>
                    <span className="text-xl font-black text-white">{s.val}</span>
                  </div>
                ))}
              </div>

              <div className="mt-10 pt-8 border-t border-[#630d26]">
                <p className="text-red-200 text-sm italic opacity-95">
                  CIU is more than a university; it's a global village with high-tech labs and a green soul.
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#630d26] rounded-full flex items-center justify-center font-bold text-white border border-red-900/30">DA</div>
                  <div>
                    <p className="font-bold text-sm">Daniel Adeyemi</p>
                    <p className="text-xs text-red-300 uppercase tracking-tighter">CIU Graduate</p>
                  </div>
                </div>
              </div>

              <a 
                href="/#contact"
                target="_blank"
                className="mt-8 w-full py-4 bg-white hover:bg-gray-100 text-[#8a1538] font-black rounded-2xl transition-all flex items-center justify-center gap-2 shadow-lg"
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

export default CIUPage;