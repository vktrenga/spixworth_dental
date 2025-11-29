import React from "react";

const ClinicInfoSection = () => (
  <>
    <section className="mt-16 px-4 max-w-7xl mx-auto">
      <div className="col-span-12 text-center mb-10">
        <h2 className="text-3xl font-bold mb-4">Why Choose Spixworth Dental Clinic?</h2>
        <p className="mb-6 text-lg text-gray-700">We are committed to providing exceptional dental care in a friendly and welcoming environment. Our experienced team uses the latest technology to ensure your comfort and satisfaction.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 justify-center items-start">
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <h3 className="text-xl font-semibold mb-2">Experienced Dentists</h3>
          <p>Our team consists of highly qualified professionals dedicated to your oral health.</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <h3 className="text-xl font-semibold mb-2">Modern Technology</h3>
          <p>We use state-of-the-art equipment for accurate diagnosis and effective treatments.</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <h3 className="text-xl font-semibold mb-2">Patient-Centered Care</h3>
          <p>We listen to your concerns and tailor our services to meet your individual needs.</p>
        </div>
      </div>
    </section>
    
  </>
);

export default ClinicInfoSection;
