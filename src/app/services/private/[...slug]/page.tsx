import { notFound } from "next/navigation";
import Image from "next/image";
import { privateServiceData } from "../../../../data/private_services";


export default async function PrivateServicePage({ params }: { params: {
    then: any; slug?: string[] 
} }) {
  const resolvedParams = typeof params?.then === "function" ? await params : params;
  if (!resolvedParams?.slug || !Array.isArray(resolvedParams.slug)) {
    return notFound();
  }
  const slug = resolvedParams.slug.join("/");
  const service = privateServiceData[slug];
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
                    {d.list && d.list.length > 0 && (
                      <ul className="list-disc pl-6 mb-1">
                        {d.list.map((item, idx) => <li key={idx}>{item}</li>)}
                      </ul>
                    )}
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
  return Object.keys(privateServiceData).map((slug) => ({ slug: slug.split("/") }));
}




