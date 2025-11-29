import React from "react";

const ClinicExtraSection = () => (
  <>
    <section className="mt-16 px-4 max-w-7xl mx-auto bg-gray-50 rounded-xl py-8">
      <div className="col-span-12 text-center mb-10">
        <h2 className="text-3xl font-bold mb-4">Meet Our Team</h2>
        <p className="mb-6 text-lg text-gray-700">Our friendly and professional staff are here to make your visit comfortable and stress-free. Get to know our dentists, hygienists, and support team who are dedicated to your care.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 justify-center items-start">
        <div className="bg-white rounded-lg shadow p-6 text-center border border-gray-200">
          <img src="/assets/doctor1.png" alt="Dr. Sarah Smith" className="w-24 h-24 mx-auto rounded-full mb-4 object-cover" />
          <h3 className="text-xl font-semibold mb-2">Dr. Sarah Smith</h3>
          <p>Principal Dentist</p>
        </div>
        <div className="bg-gray-100 rounded-lg shadow p-6 text-center border border-gray-200">
          <img src="/assets/doctor2.png" alt="Dr. John Doe" className="w-24 h-24 mx-auto rounded-full mb-4 object-cover" />
          <h3 className="text-xl font-semibold mb-2">Dr. John Doe</h3>
          <p>Cosmetic Specialist</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6 text-center border border-gray-200">
          <img src="/assets/doctor3.png" alt="Jane Miller" className="w-24 h-24 mx-auto rounded-full mb-4 object-cover" />
          <h3 className="text-xl font-semibold mb-2">Jane Miller</h3>
          <p>Dental Hygienist</p>
        </div>
      </div>
    </section>

    <section className="mt-16 px-4 max-w-7xl mx-auto bg-white rounded-xl py-8">
      <div className="col-span-12 text-center mb-10">
        <h2 className="text-3xl font-bold mb-4">Patient Testimonials</h2>
        <p className="mb-6 text-lg text-gray-700">Hear from our happy patients about their experiences at Spixworth Dental Clinic.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 justify-center items-start">
        <div className="bg-gray-100 rounded-lg shadow p-6 text-left border border-gray-200">
          <p className="italic mb-2">"The staff are so friendly and professional. I always feel at ease during my visits!"</p>
          <span className="font-semibold">- Emily R.</span>
        </div>
        <div className="bg-white rounded-lg shadow p-6 text-left border border-gray-200">
          <p className="italic mb-2">"Excellent care and modern facilities. Highly recommend to anyone looking for a great dentist."</p>
          <span className="font-semibold">- Michael T.</span>
        </div>
      </div>
    </section>
  </>
);

export default ClinicExtraSection;
