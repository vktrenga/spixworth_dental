import React from "react";
import ServiceCard from "./ServiceCard";

const ClinicServicesSection = () => (
  <section className="mt-16 px-4 w-full bg-blue-50 rounded-xl py-8">
    <div className="col-span-12 text-center mb-10">
      <h2 className="text-3xl font-bold mb-4">Our Services</h2>
      <p className="mb-6 text-lg text-gray-700">We proudly serve both NHS and Private patients, offering a comprehensive range of dental treatments to suit every need.</p>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 justify-center items-center mx-auto max-w-4xl">
      <ServiceCard
        title="NHS Services"
        description={[
          "NHS dental services ensure that everyone has access to safe, affordable and clinically necessary dental care across the UK. Whether you need a routine check-up, urgent treatment or long-term oral health support, NHS dentistry is designed to protect your teeth, gums and overall well-being."
        ].join("\n")}
        image="/assets/nhs.png"
      />
      <ServiceCard
        title="Private Services"
        description={[
          "Private dentistry in the UK offers more treatment options, shorter waiting times, and cosmetic procedures that are not available on the NHS. From teeth whitening to veneers and orthodontics, private dental care allows you to enhance your smile and maintain optimal oral health with personalized treatments tailored to your needs."
        ].join("\n")}
        image="/assets/private.png"
      />
    </div>
  </section>
);

export default ClinicServicesSection;
