interface DentistCardProps {
  name: string;
  position: string;
  image: string;
}

export default function DentistCard({ name, position, image }: DentistCardProps) {
  return (
    <div className="bg-white border rounded-lg shadow p-4 text-center hover:shadow-lg transition">
      <img
        src={image}
        alt={name}
        className="w-32 h-32 rounded-full mx-auto object-cover mb-4"
      />
      <h3 className="font-bold text-xl">{name}</h3>
      <p className="text-gray-600">{position}</p>
    </div>
  );
}
