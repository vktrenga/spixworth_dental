"use client";
import Link from "next/link";
import React from "react";
import { useState } from "react";
import { serviceData } from "../data/nhs_services";
import { privateServiceData } from "../data/private_services";

export default function Navbar() {
  const [servicesOpen, setServicesOpen] = useState(false);
  // Close dropdown when clicking outside
  React.useEffect(() => {
    function handleClick(e: MouseEvent) {
      const dropdown = document.getElementById("services-dropdown");
      if (dropdown && !dropdown.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    }
    if (servicesOpen) {
      document.addEventListener("mousedown", handleClick);
    }
    return () => {
      document.removeEventListener("mousedown", handleClick);
    };
  }, [servicesOpen]);

  return (
    <nav className="bg-white shadow-md p-4 flex justify-between z-50 relative">
      <div className="text-xl font-bold">Spixworth Dental</div>
      <div className="space-x-4 flex items-center">
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <div className="relative" id="services-dropdown">
          <button
            className="px-2 py-1 font-medium focus:outline-none"
            aria-haspopup="true"
            aria-expanded={servicesOpen}
            onClick={() => setServicesOpen((open) => !open)}
          >
            Services
          </button>
          {servicesOpen && (
            <div className="absolute left-0 mt-2 w-72 bg-white border rounded shadow-lg z-50">
              <div className="py-2">
                <div className="font-semibold px-4 py-2 text-gray-700">NHS Services</div>
                <ul>
                  {Object.keys(serviceData).map((key) => (
                    <li key={key}>
                      <Link href={`/services/nhs/${key}`} className="block px-6 py-2 hover:bg-gray-100">
                        {serviceData[key].title}
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="font-semibold px-4 py-2 text-gray-700 border-t mt-2">Private Services</div>
                <ul>
                  {Object.keys(privateServiceData).map((key) => (
                  <li key={key}>
                    <Link href={`/services/private/${key}`} className="block px-6 py-2 hover:bg-gray-100">
                    {privateServiceData[key].title}
                    </Link>
                  </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
        <Link href="/team">Team</Link>
        <Link href="/contact">Contact</Link>
      </div>
    </nav>
  );
}
