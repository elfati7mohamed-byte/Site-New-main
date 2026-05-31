// "use client"
// import React from "react";
// import Link from "next/link";

// interface NavigationItem {
//   name: string;
//   href: string;
//   current: boolean;
// }

// const navigation: NavigationItem[] = [
//   { name: "Home", href: "#home", current: true },
//   { name: "About Us", href: "#about", current: false },
//   { name: "Our Services", href: "#services", current: false },
//   { name: "Fields", href: "#majors", current: false },
//   // { name: "Mentors", href: "#mentors", current: false },
//   // Contact Us now points to the form page
//   // { name: "Contact Us", href: "/apply?country=Contact", current: false },
//   { name: "contact ", href: "apply", current: false },


// ];

// function classNames(...classes: string[]) {
//   return classes.filter(Boolean).join(" ");
// }

// const DrawerData = () => {
//   return (
//     <div className="rounded-md max-w-sm w-full mx-auto">
//       <div className="flex-1 space-y-4 py-4">
//         <nav className="space-y-2 px-5">
//           {navigation.map((item) => (
//             <Link
//               key={item.name}
//               href={item.href}
//               className={classNames(
//                 item.current
//                   ? "text-indigo-600 font-semibold"
//                   : "text-gray-700 hover:text-indigo-600",
//                 "block py-2 text-lg transition"
//               )}
//               aria-current={item.current ? "page" : undefined}
//             >
//               {item.name}
//             </Link>
//           ))}
//         </nav>
//       </div>
//     </div>
//   );
// };

// export default DrawerData;

"use client";

import Link from "next/link";
import { Bars3Icon } from "@heroicons/react/24/outline";
import Drawer from "./Drawer";
import DrawerData from "./DrawerData";
import React, { useState, useEffect } from "react";

const navigation = [
  { name: "Home", href: "/#home" },
  { name: "Our Services", href: "/#services" },
  { name: "Global Options", href: "/#global-options" },
  //{ name: "Fields", href: "/#majors" },
   { name: "Countries", href: "/countries" },
  { name: "Universities", href: "/universities" },
  { name: "About", href: "/#about" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentLink, setCurrentLink] = useState("#home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled 
          ? "bg-white/90 backdrop-blur-md shadow-md py-3" 
          : "bg-white py-5"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 flex justify-between items-center">
        
        <Link href="/" className="flex items-center group">
          <span className="text-3xl font-black tracking-tighter text-indigo-900 group-hover:text-indigo-700 transition-colors">
            Budhok<span className="text-indigo-600">Edu</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center space-x-2">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setCurrentLink(item.href)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                item.href === currentLink
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200"
                  : "text-gray-600 hover:text-indigo-600 hover:bg-indigo-50"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Right Side - Updated Apply Now Link */}
        <div className="hidden lg:block">
           <Link href="/apply"> 
              <button className="bg-gray-900 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-indigo-700 transition-colors shadow-sm">
                 Apply Now
              </button>
           </Link>
        </div>

        <div className="lg:hidden">
          <button
            onClick={() => setIsOpen(true)}
            className="p-2 rounded-xl bg-gray-50 text-gray-700 hover:bg-indigo-50"
          >
            <Bars3Icon className="h-7 w-7" />
          </button>
        </div>
      </div>

      <Drawer isOpen={isOpen} setIsOpen={setIsOpen}>
        <DrawerData />
      </Drawer>
    </nav>
  );
}
