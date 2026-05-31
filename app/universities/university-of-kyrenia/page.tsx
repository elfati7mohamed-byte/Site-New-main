// "use client";
// import React from 'react';
// import { Icon } from '@iconify/react';
// import Image from 'next/image';
// import Link from 'next/link';
// import Universityprice from '@/components/ui/Universityprice';
// import { Activity } from 'lucide-react';

// const UniversityOfKyreniaPage = () => {
//   // FIXED Image Paths - Removing /public/ prefix for Next.js
//   const universityImages = [
//     "/universities/keyrenia.jpg",
//     "/universities/Kyrenia.webp",
//     "/universities/keyrenia-1.jpg"
    
    
//   ];

//   const stats = [
//     { label: "Students", val: "5,000+", icon: "solar:users-group-rounded-bold" },
//     { label: "Programs", val: "20+", icon: "solar:notebook-bold" },
//     { label: "Location", icon: "solar:map-point-bold", val: "Kyrenia Coast" },
//     { label: "Focus", val: "Aviation/Sea", icon: "solar:plain-bold" },
//   ];

//   return (
//     <div className="bg-sky-50/50 min-h-screen pt-28 pb-20 font-sans">
//       <div className="max-w-7xl mx-auto px-6">
        
//         {/* --- Header Section (Sky Blue & Navy Theme) --- */}
//         <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
//           <div className="space-y-2">
//             <div className="flex items-center gap-2 text-sm font-bold text-sky-700 uppercase tracking-widest">
//               <Link href="/universities" className="hover:underline">Universities</Link>
//               <span>/</span>
//               <span className="text-gray-400">UoK Kyrenia</span>
//             </div>
//             <h1 className="text-5xl md:text-6xl font-black text-gray-900 leading-tight">
//               University of <span className="text-sky-600">Kyrenia</span>
//             </h1>
//             <div className="flex items-center gap-3 text-lg text-gray-600 font-medium">
//               <Icon icon="solar:map-point-wave-bold" className="text-sky-500 w-6 h-6" />
//               Kyrenia (Girne), Northern Cyprus
//             </div>
//           </div>
          
//           <div className="hidden md:block">
//              <div className="bg-white px-6 py-4 rounded-3xl shadow-xl shadow-sky-100 border border-sky-100 flex items-center gap-4">
//                 <div className="w-12 h-12 bg-sky-100 rounded-2xl flex items-center justify-center">
//                   <Icon icon="solar:buildings-bold" className="text-sky-600 w-7 h-7" />
//                 </div>
//                 <div>
//                   <p className="text-xs font-bold text-gray-400 uppercase">Specialization</p>
//                   <p className="text-gray-900 font-extrabold text-lg uppercase">Maritime & Aviation</p>
//                 </div>
//              </div>
//           </div>
//         </div>

//         {/* --- Hero Gallery Grid --- */}
//         <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-16 h-[500px]">
//           <div className="md:col-span-8 relative overflow-hidden rounded-[2.5rem] shadow-2xl group">
//             <Image 
//               src={universityImages[0]} 
//               alt="UoK Campus" 
//               fill 
//               className="object-cover transition-transform duration-700 group-hover:scale-105" 
//             />
//             <div className="absolute inset-0 bg-gradient-to-t from-sky-950/60 via-transparent to-transparent flex items-end p-10">
//               <p className="text-white text-2xl font-bold">Seafront Campus & Modern Labs</p>
//             </div>
//           </div>
//           <div className="md:col-span-4 grid grid-rows-2 gap-4">
//             <div className="relative overflow-hidden rounded-[2rem] shadow-xl border-2 border-white">
//               <Image src={universityImages[1]} alt="UoK Education" fill className="object-cover" />
//             </div>
//             <div className="relative overflow-hidden rounded-[2rem] shadow-xl border-2 border-white">
//               <Image src={universityImages[2]} alt="UoK Student Life" fill className="object-cover" />
//             </div>
//           </div>
//         </div>

//         {/* --- Main Content --- */}
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
//           <div className="lg:col-span-8 space-y-12">
//             <div className="prose prose-lg max-w-none">
//               <h2 className="text-3xl font-extrabold text-gray-950 mb-6 flex items-center gap-3">
//                 <span className="w-1.5 h-8 bg-sky-500 rounded-full"></span>
//                 University Details
//               </h2>
//               <p className="text-gray-700 text-xl leading-relaxed text-justify font-medium">
//                 The University of Kyrenia is the first university in Cyprus specializing in 
//                 <span className="text-sky-700 font-bold"> Maritime and Aviation studies</span>. 
//                 Located along the beautiful coast of Girne, it offers students a unique Mediterranean lifestyle 
//                 combined with high-tech simulation centers and a focus on practical, career-ready education.
//               </p>
//             </div>

//             {/* Features Section */}
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               {[
//                 { t: "Student Friendly", d: "Dynamic international student community with global support.", i: "solar:users-group-rounded-bold" },
//                 { t: "Affordable Living", d: "Average cost of living ranges from €900 to €1,300 per month.", i: "solar:wallet-money-bold" },
//                 { t: "Specialized Training", d: "Home to advanced flight and marine bridge simulators.", i: "solar:rocket-bold" },
//                 { t: "Coastal Campus", d: "Warm weather and beach access just minutes away.", i: "solar:sun-bold" },
//               ].map((item, i) => (
//                 <div key={i} className="bg-white p-6 rounded-3xl border border-sky-50 shadow-sm flex gap-5 hover:border-sky-200 transition-all">
//                   <div className="w-14 h-14 bg-sky-50 rounded-2xl flex items-center justify-center shrink-0">
//                     <Icon icon={item.i} className="text-sky-600 w-8 h-8" />
//                   </div>
//                   <div>
//                     <h4 className="font-bold text-gray-950 text-lg">{item.t}</h4>
//                     <p className="text-gray-500 text-sm leading-snug">{item.d}</p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//               <Universityprice
//         name="University of Kyrenia" 
//         color="#0284c7 " 
//         icon={<Activity />}
//         rows={[
//           { program: "Medicine", fiftyPrice: "7,615€", fiftyScholarship: "7,615€", oneHundredPrice: "15,230€", oneHundredScholarship: "1,250€" },
//           { program: "Dentistry", fiftyPrice: "5,935€", fiftyScholarship: "5,935€", oneHundredPrice: "11,870€", oneHundredScholarship: "1,250€" },
//           { program: "Pharmacy + Veterinary", fiftyPrice: "4,300€", fiftyScholarship: "4,300€", seventyFivePrice: "1,400€", seventyFiveScholarship: "1,400€", oneHundredPrice: "—", oneHundredScholarship: "No Scholarship" },
//         ]}
//       />
//             {/* Map Area */}
//             <div className="bg-white p-2 rounded-[2.5rem] shadow-2xl border border-white h-[450px] overflow-hidden relative">
//                <iframe 
//                 src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3255.456!2d33.33!3d35.33!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzXCsDIwJzAwLjAiTiAzM8KwMTknNDguMCJF!5e0!3m2!1sen!2s!4v123456789"
//                 width="100%" 
//                 height="100%" 
//                 style={{ border: 0 }} 
//                 allowFullScreen 
//                 loading="lazy"
//                 className="rounded-[2.2rem]"
//               ></iframe>
//             </div>
//           </div>

//           {/* Right Side: Sky Blue Sticky Sidebar */}
//           <div className="lg:col-span-4">
//             <div className="bg-sky-900 text-white p-8 rounded-[2.5rem] shadow-2xl sticky top-28 border-b-8 border-sky-400">
//               <h3 className="text-2xl font-bold mb-8 tracking-tight">Quick Insights</h3>
//               <div className="space-y-6">
//                 {stats.map((s, i) => (
//                   <div key={i} className="flex items-center justify-between group">
//                     <div className="flex items-center gap-4">
//                       <div className="w-10 h-10 bg-sky-800 rounded-xl flex items-center justify-center">
//                         <Icon icon={s.icon} className="text-sky-300 w-6 h-6" />
//                       </div>
//                       <span className="text-sky-100 font-medium">{s.label}</span>
//                     </div>
//                     <span className="text-xl font-black text-white">{s.val}</span>
//                   </div>
//                 ))}
//               </div>

//               <div className="mt-10 pt-8 border-t border-sky-800">
//                 <p className="text-sky-200 text-sm italic">
//                   The process was smooth and the housing options helped a lot. Living in Kyrenia is like being on a permanent holiday.
//                 </p>
//                 <div className="mt-4 flex items-center gap-3">
//                   <div className="w-10 h-10 bg-sky-700 rounded-full flex items-center justify-center font-bold">ES</div>
//                   <div>
//                     <p className="font-bold text-sm">Emily Smith</p>
//                     <p className="text-xs text-sky-300 uppercase tracking-tighter">Student</p>
//                   </div>
//                 </div>
//               </div>

//               <a 
//                 href="/#contact"
//                 target="_blank"
//                 className="mt-8 w-full py-4 bg-sky-400 hover:bg-sky-300 text-sky-950 font-black rounded-2xl transition-all flex items-center justify-center gap-2 shadow-lg"
//               >
//                 Apply Now
//                 <Icon icon="solar:arrow-right-up-linear" />
//               </a>
//             </div>
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// };

// export default UniversityOfKyreniaPage;



"use client";
import React from 'react';
import { Icon } from '@iconify/react';
import Image from 'next/image';
import Link from 'next/link';
import Universityprice from '@/components/ui/Universityprice';
import { BookOpen } from 'lucide-react';

const UniversityOfKyreniaPage = () => {
  // University of Kyrenia Images
  const universityImages = [
    "/universities/garne -3.jpg",
    "/universities/garne-4.jpg",
    "/universities/garne-5.png",
  ];

  const stats = [
    { label: "Students", val: "6,000+", icon: "solar:users-group-rounded-bold" },
    { label: "Programs", val: "60+", icon: "solar:notebook-bold" },
    { label: "Hospitals", icon: "solar:medical-kit-bold", val: "3 Centers" },
    { label: "Global Rank", val: "Top Tier", icon: "solar:ranking-bold" },
  ];

  return (
    <div className="bg-slate-50 min-h-screen pt-28 pb-20 font-sans">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* --- Header Section (Kyrenia Blue Theme) --- */}
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm font-bold text-[#004B87] uppercase tracking-widest">
              <Link href="/universities" className="hover:underline">Universities</Link>
              <span>/</span>
              <span className="text-gray-400">Kyrenia Cyprus</span>
            </div>

            {/* Logo Section (Commented Out as requested) */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              {/* <div className="relative w-20 h-20 bg-white p-2 rounded-2xl shadow-md border border-gray-100 shrink-0 flex items-center justify-center">
                <Image 
                  src="/universities/kyrenia-logo.png" 
                  alt="University of Kyrenia Logo"
                  width={70}
                  height={70}
                  className="object-contain"
                  priority
                />
              </div> 
              */}
              <h1 className="text-5xl md:text-6xl font-black text-gray-950 leading-tight">
                University of <span className="text-[#004B87]">Kyrenia</span>
              </h1>
            </div>

            <div className="flex items-center gap-3 text-lg text-gray-600 font-medium">
              <Icon icon="solar:map-point-wave-bold" className="text-[#004B87] w-6 h-6" />
              Karakum, Kyrenia (Girne), Northern Cyprus
            </div>
          </div>
          
          <div className="hidden md:block">
             <div className="bg-white px-6 py-4 rounded-3xl shadow-xl shadow-blue-50 border border-blue-100 flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center">
                  <Icon icon="solar:verified-check-bold" className="text-[#004B87] w-7 h-7" />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase">Specialization</p>
                  <p className="text-gray-900 font-extrabold text-lg uppercase">Medical & Maritime</p>
                </div>
             </div>
          </div>
        </div>

        {/* --- Hero Gallery Section --- */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-16 h-[500px]">
          <div className="md:col-span-8 relative overflow-hidden rounded-[2.5rem] shadow-2xl group">
            <Image 
              src={universityImages[0]} 
              alt="Kyrenia Campus Main" 
              fill 
              className="object-cover transition-transform duration-700 group-hover:scale-105" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#001c33]/70 via-transparent to-transparent flex items-end p-10">
              <p className="text-white text-2xl font-bold">Main Modern Campus & Laboratories</p>
            </div>
          </div>
          <div className="md:col-span-4 grid grid-rows-2 gap-4">
            <div className="relative overflow-hidden rounded-[2rem] shadow-xl border-2 border-white">
              <Image src={universityImages[1]} alt="Kyrenia Campus 2" fill className="object-cover" />
            </div>
            <div className="relative overflow-hidden rounded-[2rem] shadow-xl border-2 border-white">
              <Image src={universityImages[2]} alt="Kyrenia Campus 3" fill className="object-cover" />
            </div>
          </div>
        </div>

        {/* --- Content Grid --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Side: Info */}
          <div className="lg:col-span-8 space-y-12">
            <div className="prose prose-lg max-w-none">
              <h2 className="text-3xl font-extrabold text-gray-950 mb-6 flex items-center gap-3">
                <span className="w-1.5 h-8 bg-[#004B87] rounded-full"></span>
                About the University
              </h2>
              <p className="text-gray-700 text-xl leading-relaxed text-justify font-medium">
                The University of Kyrenia is a fully equipped institution outstanding in 
                <span className="text-[#004B87] font-bold"> Aviation, Maritime, and Medical Sciences</span>. 
                With its advanced simulation infrastructure and fully operational university hospital, it provides 
                students with top-tier practical knowledge and experiential learning frameworks.
              </p>
            </div>

            {/* Highlights Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { t: "Advanced Simulation", d: "State-of-the-art maritime and aviation simulation labs.", i: "solar:cpu-bold" },
                { t: "On-Campus Hospitals", d: "Direct practical training at Dr. Suat Günsel Hospital.", i: "solar:medical-kit-bold" },
                { t: "Seaside Location", d: "Beautifully designed infrastructure right on the coast.", i: "solar:water-bold" },
                { t: "International Standards", d: "Programs fully accredited by European and global boards.", i: "solar:diploma-bold" },
              ].map((item, i) => (
                <div key={i} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex gap-5 hover:border-blue-200 transition-all">
                  <div className="w-14 h-14 bg-blue-50/50 rounded-2xl flex items-center justify-center shrink-0">
                    <Icon icon={item.i} className="text-[#004B87] w-8 h-8" />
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
              name="University of Kyrenia" 
              color="#004B87" 
              icon={<BookOpen />}
              scholarshipLabel="75%"
              rows={[
                { program: "Medicine", fiftyPrice: "6,300€", fiftyScholarship: "6,300€", oneHundredPrice: "—", oneHundredScholarship: "No Scholarship" },
                { program: "Dentistry", fiftyPrice: "5,400€", fiftyScholarship: "5,400€", oneHundredPrice: "10,800€", oneHundredScholarship: "450€" },
                { program: "Pharmacy", fiftyPrice: "3,800€", fiftyScholarship: "3,800€", seventyFivePrice: "2,100€", seventyFiveScholarship: "2,100€", oneHundredPrice: "7,600€", oneHundredScholarship: "450€" },
              ]}
            />

            {/* Map Area */}
            <div className="bg-white p-2 rounded-[2.5rem] shadow-2xl border border-white h-[450px] overflow-hidden relative">
               <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3261.23456789!2d33.4089!3d35.2185!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14de10d123456789%3A0x1234567890abcdef!2sCyprus%20International%20University!5e0!3m2!1sen!2s!4v12345678900"
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy"
                className="rounded-[2.2rem]"
              ></iframe>
            </div>
          </div>

          {/* Right Side: Kyrenia Blue Sticky Sidebar */}
          <div className="lg:col-span-4">
            <div className="bg-[#004B87] text-white p-8 rounded-[2.5rem] shadow-2xl sticky top-28 border-b-8 border-[#3a8fd4]">
              <h3 className="text-2xl font-bold mb-8 tracking-tight">Quick Facts</h3>
              <div className="space-y-6">
                {stats.map((s, i) => (
                  <div key={i} className="flex items-center justify-between group">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-[#005cb3] rounded-xl flex items-center justify-center border border-blue-400/20">
                        <Icon icon={s.icon} className="text-blue-200 w-6 h-6" />
                      </div>
                      <span className="text-blue-100 font-medium">{s.label}</span>
                    </div>
                    <span className="text-xl font-black text-white">{s.val}</span>
                  </div>
                ))}
              </div>

              <div className="mt-10 pt-8 border-t border-[#005cb3]">
                <p className="text-blue-200 text-sm italic leading-relaxed opacity-95">
                  University of Kyrenia fosters a rich collaborative environment backed by the region's leading healthcare infrastructure.
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#005cb3] rounded-full flex items-center justify-center font-bold text-white border border-blue-400/30">UK</div>
                  <div>
                    <p className="font-bold text-sm">Kyrenia Admissions</p>
                    <p className="text-xs text-blue-300 tracking-wide uppercase">Official Channel</p>
                  </div>
                </div>
              </div>

              <a 
                href="/#contact"
                target="_blank"
                className="mt-8 w-full py-4 bg-white hover:bg-gray-100 text-[#004B87] font-black rounded-2xl transition-all flex items-center justify-center gap-2 shadow-lg"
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

export default UniversityOfKyreniaPage;