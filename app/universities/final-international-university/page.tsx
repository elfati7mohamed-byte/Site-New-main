


// "use client";
// import React from 'react';
// import { Icon } from '@iconify/react';
// import Image from 'next/image';
// import Link from 'next/link';
// import Universityprice from '@/components/ui/Universityprice';
// import { Briefcase } from 'lucide-react';

// const FinalInternationalUniversityPage = () => {
//   // FIU Images
//   const universityImages = [
//     "/universities/final_uni_2.jpg",
//     "/universities/fiu-1.webp",
//     "/universities/final_uni_1.jpg",
//     // "/Near east 4.jpg",
//   ];

//   const stats = [
//     { label: "Students", val: "15,000+", icon: "solar:users-group-rounded-bold" },
//     { label: "Programs", val: "35+", icon: "solar:notebook-bold" },
//     { label: "Career Rank", icon: "solar:ranking-bold", val: "Top Tier" },
//     { label: "Partners", val: "Final Group", icon: "solar:users-group-two-rounded-bold" },
//   ];

//   return (
//     <div className="bg-violet-50/50 min-h-screen pt-28 pb-20 font-sans">
//       <div className="max-w-7xl mx-auto px-6">
        
//         {/* --- Header Section (Violet Theme) --- */}
//         <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
//           <div className="space-y-2">
//             <div className="flex items-center gap-2 text-sm font-bold text-violet-700 uppercase tracking-widest">
//               <Link href="/universities" className="hover:underline">Universities</Link>
//               <span>/</span>
//               <span className="text-gray-400">FIU Cyprus</span>
//             </div>
//             <h1 className="text-5xl md:text-6xl font-black text-gray-900 leading-tight">
//               Final International <span className="text-violet-600">University</span>
//             </h1>
//             <div className="flex items-center gap-3 text-lg text-gray-600 font-medium">
//               <Icon icon="solar:map-point-wave-bold" className="text-violet-500 w-6 h-6" />
//               Girne (Kyrenia), Northern Cyprus
//             </div>
//           </div>
          
//           <div className="hidden md:block">
//              <div className="bg-white px-6 py-4 rounded-3xl shadow-xl shadow-violet-100 border border-violet-100 flex items-center gap-4">
//                 <div className="w-12 h-12 bg-violet-100 rounded-2xl flex items-center justify-center">
//                   <Icon icon="solar:rocket-bold" className="text-violet-600 w-7 h-7" />
//                 </div>
//                 <div>
//                   <p className="text-xs font-bold text-gray-400 uppercase">Focus</p>
//                   <p className="text-gray-900 font-extrabold text-lg uppercase">Career Excellence</p>
//                 </div>
//              </div>
//           </div>
//         </div>

//         {/* --- Hero Gallery Grid --- */}
//         <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-16 h-[500px]">
//           <div className="md:col-span-8 relative overflow-hidden rounded-[2.5rem] shadow-2xl group">
//             <Image 
//               src={universityImages[0]} 
//               alt="FIU Campus Main" 
//               fill 
//               className="object-cover transition-transform duration-700 group-hover:scale-105" 
//             />
//             <div className="absolute inset-0 bg-gradient-to-t from-violet-950/60 via-transparent to-transparent flex items-end p-10">
//               <p className="text-white text-2xl font-bold">Main Academic Campus</p>
//             </div>
//           </div>
//           <div className="md:col-span-4 grid grid-rows-2 gap-4">
//             <div className="relative overflow-hidden rounded-[2rem] shadow-xl border-2 border-white">
//               <Image src={universityImages[1]} alt="FIU Campus 2" fill className="object-cover" />
//             </div>
//             <div className="relative overflow-hidden rounded-[2rem] shadow-xl border-2 border-white">
//               <Image src={universityImages[2]} alt="FIU Campus 3" fill className="object-cover" />
//             </div>
//           </div>
//         </div>

//         {/* --- Main Content --- */}
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
//           <div className="lg:col-span-8 space-y-12">
//             <div className="prose prose-lg max-w-none">
//               <h2 className="text-3xl font-extrabold text-gray-950 mb-6 flex items-center gap-3">
//                 <span className="w-1.5 h-8 bg-violet-600 rounded-full"></span>
//                 Educational Philosophy
//               </h2>
//               <p className="text-gray-700 text-xl leading-relaxed text-justify font-medium">
//                 Final International University (FIU) represents a powerful collaboration between the 
//                 <span className="text-violet-700 font-bold"> Final Education Institutions</span> and the DMG-Akgünler Group. 
//                 Our mission is to bridge the gap between academic theory and industry practice, ensuring our graduates are 
//                 <span className="text-violet-600 italic"> day-one ready</span> for the global workforce.
//               </p>
//             </div>

//             {/* Highlights Section */}
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               {[
//                 { t: "Career Pathing", d: "Personalized mentorship to find your perfect industry fit.", i: "solar:route-bold" },
//                 { t: "Global Network", d: "Degrees recognized and respected across Europe and Asia.", i: "solar:diploma-bold" },
//                 { t: "Seaside Campus", d: "Modern architecture set against the Mediterranean coast.", i: "solar:water-bold" },
//                 { t: "Active Learning", d: "Laboratory-first approach in all scientific disciplines.", i: "solar:test-tube-bold" },
//               ].map((item, i) => (
//                 <div key={i} className="bg-white p-6 rounded-3xl border border-violet-50 shadow-sm flex gap-5 hover:border-violet-200 transition-all">
//                   <div className="w-14 h-14 bg-violet-50 rounded-2xl flex items-center justify-center shrink-0">
//                     <Icon icon={item.i} className="text-violet-600 w-8 h-8" />
//                   </div>
//                   <div>
//                     <h4 className="font-bold text-gray-950 text-lg">{item.t}</h4>
//                     <p className="text-gray-500 text-sm leading-snug">{item.d}</p>
//                   </div>
//                 </div>
//               ))}
//             </div>

              
//       <Universityprice
//         name="Final International University" 
//         color="#7c3aed" 
//         icon={<Briefcase />}
//         scholarshipLabel="80%"
//         rows={[
//           { program: "Dentistry", fiftyPrice: "—", fiftyScholarship: "No Scholarship", eightyPrice: "5,430$", eightyScholarship: "5,430$", oneHundredPrice: "27,150$", oneHundredScholarship: "990$" },
//           { program: "Pharmacy", fiftyPrice: "—", fiftyScholarship: "No Scholarship", eightyPrice: "3,502$", eightyScholarship: "3,502$", oneHundredPrice: "17,510$", oneHundredScholarship: "990$" },
//           { program: "Engineering and other program", fiftyPrice: "—", fiftyScholarship: "No Scholarship", eightyPrice: "1,970$", eightyScholarship: "1,970$", oneHundredPrice: "9,850$", oneHundredScholarship: "890$" },
//         ]}
//       />
//             {/* Map Area */}
//             <div className="bg-white p-2 rounded-[2.5rem] shadow-2xl border border-white h-[450px] overflow-hidden relative">
//                <iframe 
//                 src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3255.441997424424!2d33.3888371!3d35.3322199!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14de13a34a97491d%3A0x6a099f1873130424!2sFinal%20International%20University!5e0!3m2!1sen!2s!4v1710360000000!5m2!1sen!2s"
//                 width="100%" 
//                 height="100%" 
//                 style={{ border: 0 }} 
//                 allowFullScreen 
//                 loading="lazy"
//                 className="rounded-[2.2rem]"
//               ></iframe>
//             </div>
//           </div>

//           {/* Right Side: Violet Sticky Sidebar */}
//           <div className="lg:col-span-4">
//             <div className="bg-violet-900 text-white p-8 rounded-[2.5rem] shadow-2xl sticky top-28 border-b-8 border-violet-500">
//               <h3 className="text-2xl font-bold mb-8 tracking-tight">University Insights</h3>
//               <div className="space-y-6">
//                 {stats.map((s, i) => (
//                   <div key={i} className="flex items-center justify-between group">
//                     <div className="flex items-center gap-4">
//                       <div className="w-10 h-10 bg-violet-800 rounded-xl flex items-center justify-center">
//                         <Icon icon={s.icon} className="text-violet-300 w-6 h-6" />
//                       </div>
//                       <span className="text-violet-100 font-medium">{s.label}</span>
//                     </div>
//                     <span className="text-xl font-black text-white">{s.val}</span>
//                   </div>
//                 ))}
//               </div>

//               <div className="mt-10 pt-8 border-t border-violet-800">
//                 <p className="text-violet-300 text-sm italic">
//                   At FIU, the instructors don&apos;t just teach from books; they teach from their real-world experience in the field.
//                 </p>
//                 <div className="mt-4 flex items-center gap-3">
//                   <div className="w-10 h-10 bg-violet-700 rounded-full flex items-center justify-center font-bold">FK</div>
//                   <div>
//                     <p className="font-bold text-sm">Fatma Kaya</p>
//                     <p className="text-xs text-violet-400">Business Student</p>
//                   </div>
//                 </div>
//               </div>

//               <a 
//                 href="/#contact"
//                 target="_blank"
//                 className="mt-8 w-full py-4 bg-violet-500 hover:bg-violet-400 text-violet-950 font-black rounded-2xl transition-all flex items-center justify-center gap-2 shadow-lg"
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

// export default FinalInternationalUniversityPage;

"use client";
import React from 'react';
import { Icon } from '@iconify/react';
import Image from 'next/image';
import Link from 'next/link';
import Universityprice from '@/components/ui/Universityprice';
import { Briefcase } from 'lucide-react';

const FinalInternationalUniversityPage = () => {
  // FIU Images
  const universityImages = [
    "/universities/final_uni_2.jpg",
    "/universities/fiu-1.webp",
    "/universities/final_uni_1.jpg",
  ];

  const stats = [
    { label: "Students", val: "15,000+", icon: "solar:users-group-rounded-bold" },
    { label: "Programs", val: "35+", icon: "solar:notebook-bold" },
    { label: "Career Rank", icon: "solar:ranking-bold", val: "Top Tier" },
    { label: "Partners", val: "Final Group", icon: "solar:users-group-two-rounded-bold" },
  ];

  return (
    <div className="bg-slate-50 min-h-screen pt-28 pb-20 font-sans">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* --- Header Section (FIU Red & Dark Theme) --- */}
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm font-bold text-[#E31E24] uppercase tracking-widest">
              <Link href="/universities" className="hover:underline">Universities</Link>
              <span>/</span>
              <span className="text-gray-400">FIU Cyprus</span>
            </div>
            
            {/* Logo Section (Commented Out as requested) */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              {/* 
              <div className="relative w-20 h-20 bg-white p-2 rounded-2xl shadow-md border border-gray-100 shrink-0 flex items-center justify-center">
                <Image 
                  src="/universities/fiu-logo.png" 
                  alt="Final International University Logo"
                  width={70}
                  height={70}
                  className="object-contain"
                  priority
                />
              </div> 
              */}
              <h1 className="text-5xl md:text-6xl font-black text-gray-950 leading-tight">
                Final International <span className="text-[#E31E24]">University</span>
              </h1>
            </div>

            <div className="flex items-center gap-3 text-lg text-gray-600 font-medium">
              <Icon icon="solar:map-point-wave-bold" className="text-[#E31E24] w-6 h-6" />
              Girne (Kyrenia), Northern Cyprus
            </div>
          </div>
          
          <div className="hidden md:block">
             <div className="bg-white px-6 py-4 rounded-3xl shadow-xl shadow-red-50 border border-red-100 flex items-center gap-4">
                <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center">
                  <Icon icon="solar:rocket-bold" className="text-[#E31E24] w-7 h-7" />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase">Focus</p>
                  <p className="text-gray-950 font-extrabold text-lg uppercase">Career Excellence</p>
                </div>
             </div>
          </div>
        </div>

        {/* --- Hero Gallery Grid --- */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-16 h-[500px]">
          <div className="md:col-span-8 relative overflow-hidden rounded-[2.5rem] shadow-2xl group">
            <Image 
              src={universityImages[0]} 
              alt="FIU Campus Main" 
              fill 
              className="object-cover transition-transform duration-700 group-hover:scale-105" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1e0304]/70 via-transparent to-transparent flex items-end p-10">
              <p className="text-white text-2xl font-bold">Main Academic Campus</p>
            </div>
          </div>
          <div className="md:col-span-4 grid grid-rows-2 gap-4">
            <div className="relative overflow-hidden rounded-[2rem] shadow-xl border-2 border-white">
              <Image src={universityImages[1]} alt="FIU Campus 2" fill className="object-cover" />
            </div>
            <div className="relative overflow-hidden rounded-[2rem] shadow-xl border-2 border-white">
              <Image src={universityImages[2]} alt="FIU Campus 3" fill className="object-cover" />
            </div>
          </div>
        </div>

        {/* --- Main Content --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          <div className="lg:col-span-8 space-y-12">
            <div className="prose prose-lg max-w-none">
              <h2 className="text-3xl font-extrabold text-gray-950 mb-6 flex items-center gap-3">
                <span className="w-1.5 h-8 bg-[#E31E24] rounded-full"></span>
                Educational Philosophy
              </h2>
              <p className="text-gray-700 text-xl leading-relaxed text-justify font-medium">
                Final International University (FIU) represents a powerful collaboration between the 
                <span className="text-[#E31E24] font-bold"> Final Education Institutions</span> and the DMG-Akgünler Group. 
                Our mission is to bridge the gap between academic theory and industry practice, ensuring our graduates are 
                <span className="text-[#E31E24] italic font-bold"> day-one ready</span> for the global workforce.
              </p>
            </div>

            {/* Highlights Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { t: "Career Pathing", d: "Personalized mentorship to find your perfect industry fit.", i: "solar:route-bold" },
                { t: "Global Network", d: "Degrees recognized and respected across Europe and Asia.", i: "solar:diploma-bold" },
                { t: "Seaside Campus", d: "Modern architecture set against the Mediterranean coast.", i: "solar:water-bold" },
                { t: "Active Learning", d: "Laboratory-first approach in all scientific disciplines.", i: "solar:test-tube-bold" },
              ].map((item, i) => (
                <div key={i} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex gap-5 hover:border-red-200 transition-all">
                  <div className="w-14 h-14 bg-red-50/50 rounded-2xl flex items-center justify-center shrink-0">
                    <Icon icon={item.i} className="text-[#E31E24] w-8 h-8" />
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
              name="Final International University" 
              color="#E31E24" 
              icon={<Briefcase />}
              scholarshipLabel="80%"
              rows={[
                { program: "Dentistry", fiftyPrice: "—", fiftyScholarship: "No Scholarship", eightyPrice: "5,430$", eightyScholarship: "5,430$", oneHundredPrice: "27,150$", oneHundredScholarship: "990$" },
                { program: "Pharmacy", fiftyPrice: "—", fiftyScholarship: "No Scholarship", eightyPrice: "3,502$", eightyScholarship: "3,502$", oneHundredPrice: "17,510$", oneHundredScholarship: "990$" },
                { program: "Engineering and other program", fiftyPrice: "—", fiftyScholarship: "No Scholarship", eightyPrice: "1,970$", eightyScholarship: "1,970$", oneHundredPrice: "9,850$", oneHundredScholarship: "890$" },
              ]}
            />

            {/* Map Area */}
            <div className="bg-white p-2 rounded-[2.5rem] shadow-2xl border border-white h-[450px] overflow-hidden relative">
               <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3255.441997424424!2d33.3888371!3d35.3322199!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14de13a34a97491d%3A0x6a099f1873130424!2sFinal%20International%20University!5e0!3m2!1sen!2s!4v1710360000000!5m2!1sen!2s"
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy"
                className="rounded-[2.2rem]"
              ></iframe>
            </div>
          </div>

          {/* Right Side: FIU Red Sticky Sidebar (Updated Colors) */}
          <div className="lg:col-span-4">
            <div className="bg-[#A6161B] text-white p-8 rounded-[2.5rem] shadow-2xl sticky top-28 border-b-8 border-[#E31E24]">
              <h3 className="text-2xl font-bold mb-8 tracking-tight">University Insights</h3>
              <div className="space-y-6">
                {stats.map((s, i) => (
                  <div key={i} className="flex items-center justify-between group">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-[#8B1216] rounded-xl flex items-center justify-center border border-red-700/30">
                        <Icon icon={s.icon} className="text-red-200 w-6 h-6" />
                      </div>
                      <span className="text-red-100 font-medium">{s.label}</span>
                    </div>
                    <span className="text-xl font-black text-white">{s.val}</span>
                  </div>
                ))}
              </div>

              <div className="mt-10 pt-8 border-t border-[#A6161B]">
                <p className="text-red-200 text-sm italic opacity-95">
                  At FIU, the instructors don't just teach from books; they teach from their real-world experience in the field.
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#A6161B] rounded-full flex items-center justify-center font-bold text-white border border-red-700/40">FK</div>
                  <div>
                    <p className="font-bold text-sm">Fatma Kaya</p>
                    <p className="text-xs text-red-300">Business Student</p>
                  </div>
                </div>
              </div>

              <a 
                href="/#contact"
                target="_blank"
                className="mt-8 w-full py-4 bg-white hover:bg-gray-100 text-[#8B1216] font-black rounded-2xl transition-all flex items-center justify-center gap-2 shadow-lg"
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

export default FinalInternationalUniversityPage;