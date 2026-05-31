// "use client";
// import React from "react";
// import Link from "next/link";

// interface NavigationItem {
//   name: string;
//   href: string;
//   current: boolean;
// }

// const navigation: NavigationItem[] = [
//   { name: "Home", href: "/#home", current: true },
//   { name: "About Us", href: "/#about", current: false },
//   { name: "Our Services", href: "/#services", current: false },
//   { name: "Global Options", href: "/#global-options", current: false },
//   { name: "Fields", href: "/#majors", current: false },
//   // { name: "Contact Us", href: "/#contact", current: false },
  
//   { name: "contact", href: "/apply", current: false },
//   { name: "Universities", href: "/universities", current: false },
// ];

// function classNames(...classes: string[]) {
//   return classes.filter(Boolean).join(" ");
// }

// const DrawerData = () => {
//   return (
//     <div className="flex flex-col h-full bg-black py-6">
//       <div className="flex-1 space-y-2 px-4">
//         <nav>
//           {navigation.map((item) => (
//             <Link
//               key={item.name}
//               href={item.href}
//               className={classNames(
//                 item.current
//                   ? "bg-indigo-600/20 text-indigo-400 font-bold"
//                   : "text-gray-300 hover:text-white hover:bg-gray-800",
//                 "block px-4 py-4 rounded-xl text-lg transition-all duration-200"
//               )}
//               aria-current={item.current ? "page" : undefined}
//             >
//               <div className="flex items-center space-x-3">
//                 {/* يمكنك إضافة أيقونات صغيرة هنا مستقبلاً */}
//                 <span>{item.name}</span>
//               </div>
//             </Link>
//           ))}
//         </nav>
//       </div>
      
//       {/* قسم إضافي اختياري في أسفل القائمة */}
//       <div className="px-8 py-6">
//         <div className="p-4 bg-gray-900 rounded-2xl border border-gray-800">
//           <p className="text-xs text-gray-500 uppercase tracking-widest mb-2 font-bold">Need Help?</p>
//           <p className="text-sm text-gray-300">Contact our advisors for free guidance.</p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default DrawerData;

"use client";
import React from "react";
import Link from "next/link";

interface NavigationItem {
  name: string;
  href: string;
  current: boolean;
}

const navigation: NavigationItem[] = [
  { name: "Home", href: "/#home", current: true },
  { name: "About Us", href: "/#about", current: false },
  { name: "Our Services", href: "/#services", current: false },
  { name: "Global Options", href: "/#global-options", current: false },
  { name: "Fields", href: "/#majors", current: false },
  // { name: "Contact ", href: "contact", current: false }, // Updated to /apply
  { name: "Universities", href: "/universities", current: false },
];

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(" ");
}

const DrawerData = () => {
  return (
    <div className="flex flex-col h-full bg-black py-6">
      <div className="flex-1 space-y-2 px-4">
        <nav>
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={classNames(
                item.current
                  ? "bg-indigo-600/20 text-indigo-400 font-bold"
                  : "text-gray-300 hover:text-white hover:bg-gray-800",
                "block px-4 py-4 rounded-xl text-lg transition-all duration-200"
              )}
            >
              <div className="flex items-center space-x-3">
                <span>{item.name}</span>
              </div>
            </Link>
          ))}
        </nav>
      </div>
      
      <div className="px-8 py-6">
        <div className="p-4 bg-gray-900 rounded-2xl border border-gray-800">
          <p className="text-xs text-gray-500 uppercase tracking-widest mb-2 font-bold">Need Help?</p>
          <p className="text-sm text-gray-300">Contact our advisors for free guidance.</p>
        </div>
      </div>
    </div>
  );
};

export default DrawerData;



