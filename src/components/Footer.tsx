export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-10 px-4 mt-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        {/* Logo and Clinic Name */}
        <div className="flex flex-col items-center md:items-start">
          <span className="font-bold text-xl">Spixworth Dental</span>
        </div>

        {/* Services List */}
        <div className="flex flex-col items-center">
          <span className="font-semibold text-lg mb-2">Our Services</span>
          <ul className="text-gray-200">
            <li>NHS Services</li>
            <li>Private Services</li>
          </ul>
        </div>

        {/* Opening Hours */}
        <div className="flex flex-col items-center md:items-end">
          <span className="font-semibold text-lg mb-2">Opening Hours</span>
          
          <ul className="text-gray-200">
            <li>Monday <span className="ml-2">9:00 - 17:00</span></li>
            <li>Tuesday <span className="ml-2">9:00 - 17:00</span></li>
            <li>Wednesday <span className="ml-2">15:00 - 19:00</span></li>
            <li>Thursday <span className="ml-2">9:00 - 17:00</span></li>
            <li>Friday <span className="ml-2">9:00 -</span></li>
          </ul>
        </div>
      </div>
      <div className="text-center text-gray-400 mt-8 text-sm">
        &copy; {new Date().getFullYear()} Spixworth Dental. All rights reserved.
      </div>
    </footer>
  );
}
