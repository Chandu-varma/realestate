import PageHeader from "@/components/common/PageHeader";
import DoctorProfileCard from "@/components/cards/DoctorProfileCard";
import { DOCTORS } from "@/lib/constants";

export default function DoctorsPage() {
  return (
    <div>
      <PageHeader
        title="Meet Our Team"
        subtitle="Our dedicated team of specialists combining expertise with compassionate care."
      />
      <div className="container mx-auto px-4 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-1 gap-12 max-w-4xl mx-auto">
          {DOCTORS.map((doctor) => (
            <DoctorProfileCard key={doctor.name} doctor={doctor} />
          ))}
        </div>
      </div>
    </div>
  );
}
