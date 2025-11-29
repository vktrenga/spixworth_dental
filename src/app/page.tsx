import FullBackground from "@/components/FullBackground";
import ServiceCard from "../components/ServiceCard";
import ClinicInfoSection from "../components/ClinicInfoSection";
import ClinicServicesSection from "../components/ClinicServicesSection";
import ClinicExtraSection from "../components/ClinicExtraSection";

export default function Home() {
  return (
    <div className="w-full bg-slate-100">
      <FullBackground />
      <ClinicInfoSection />
      <ClinicServicesSection />
      <ClinicExtraSection />
    </div>
  );
}
