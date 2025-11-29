import { notFound } from "next/navigation";
import Image from "next/image";
import { serviceData } from "../../../../data/nhs_services";

export default async function NHSServicePage({ params }: { params: any }) {
  const resolvedParams = typeof params?.then === "function" ? await params : params;
  const service = serviceData[resolvedParams.slug];
  if (!service) return notFound();
  return (
    <div className="w-full min-h-screen bg-white py-16 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-6 text-blue-900">{service.title}</h1>
        <Image src={service.image} alt={service.title} width={800} height={400} className="rounded-xl mb-8" />
        <p className="text-lg text-gray-700 mb-6">{service.description}</p>
        {Array.isArray(service.details) && service.details.length > 0 && (
          <div className="mb-6">
            <h2 className="text-xl font-semibold mb-2 text-blue-800">Service Details</h2>
            <ul className="list-inside text-gray-700">
              {service.details.map((d, i) => {
                if (typeof d === "string") {
                  return <li key={i}>{d}</li>;
                }
                return (
                  <li key={i} className="mb-4">
                    {d.title && <div className="font-bold text-blue-900 mb-1">{d.title}</div>}
                    {d.description && <div className="mb-1">{d.description}</div>}
                    {d.list && d.list.length > 0 && (
                      <ul className="list-disc pl-6 mb-1">
                        {d.list.map((item, idx) => <li key={idx}>{item}</li>)}
                      </ul>
                    )}
                    {d.duration && <div className="mb-1"><strong>Duration:</strong> {d.duration}</div>}
                    {d.cost && <div className="mb-1"><strong>Cost:</strong> {d.cost}</div>}
                    {d.why && d.why.length > 0 && (
                      <div className="mb-1">
                        <strong>Why?</strong>
                        <ul className="list-disc pl-6">
                          {d.why.map((reason, idx) => <li key={idx}>{reason}</li>)}
                        </ul>
                      </div>
                    )}
                    {d.note && <div className="italic text-gray-500">{d.note}</div>}
                  </li>
                );
              })}
            </ul>
          </div>
        )}
        <h2 className="text-2xl font-semibold mb-4 text-blue-800">Book Your Appointment</h2>
        <p className="text-lg text-gray-700 mb-8">
          <a href="/contact" className="text-blue-600 underline">Contact us</a> to schedule your appointment!
        </p>
      </div>
    </div>
  );
}

export async function generateStaticParams() {
  return Object.keys(serviceData).map((slug) => ({ slug }));
}
