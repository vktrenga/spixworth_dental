"use client";

import { useState } from "react";
import AppointmentDialog from "./AppointmentDialog";

export default function FullBackground() {
    const [open, setOpen] = useState(false);
  return (
    <div className="relative w-full h-screen">
    {/* Background Video */}
    <video
        src="/assets/home_video.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
    >
        Your browser does not support the video tag.
    </video>
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content On Top */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4 text-white">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 uppercase">
          WELCOME TO SPIXWORTH DENTAL
        </h1>
        <p className="text-lg md:text-xl max-w-2xl">
            Exceptional Dental Care for You and Your Family
        </p>

       
      
<button
        className="mt-6 px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        onClick={() => setOpen(true)}
      >
        Book Appointment
      </button>
      <AppointmentDialog open={open} onClose={() => setOpen(false)} />
      </div>
    </div>
  );
}
