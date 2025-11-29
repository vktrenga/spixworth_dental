interface ServiceCardProps {
  title: string;
  description: string;
  image?: string;
}

export default function ServiceCard({ title, description, image }: ServiceCardProps) {
  return (
    <div className="border rounded-lg shadow hover:shadow-lg transition overflow-hidden">
      {image && <img src={image} alt={title} className="w-full h-48 object-cover" />}
      <div className="p-4">
        <h3 className="font-bold text-xl mb-2">{title}</h3>
        <p className="text-gray-700">{description}</p>
      </div>
    </div>
  );
}
