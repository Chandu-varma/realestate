import Image from "next/image";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import type { Doctor } from "@/lib/types";

type DoctorProfileCardProps = {
  doctor: Doctor;
};

export default function DoctorProfileCard({ doctor }: DoctorProfileCardProps) {
  const doctorImage = PlaceHolderImages.find(p => p.id === doctor.image);

  return (
    <Card className="overflow-hidden transition-all duration-300 hover:shadow-xl">
       <div className="flex flex-col sm:flex-row items-center sm:items-start sm:gap-6">
        {doctorImage && (
            <div className="w-full sm:w-1/3 flex-shrink-0">
                 <Image
                    src={doctorImage.imageUrl}
                    alt={doctor.name}
                    width={200}
                    height={200}
                    className="object-cover w-full h-48 sm:h-full"
                    data-ai-hint={doctorImage.imageHint}
                />
            </div>
        )}
        <div className="p-6">
            <CardHeader className="p-0">
                <CardTitle className="font-headline text-2xl">{doctor.name}</CardTitle>
                <CardDescription className="text-primary font-semibold">{doctor.specialty}</CardDescription>
            </CardHeader>
            <CardContent className="p-0 mt-4">
                <p className="text-muted-foreground">{doctor.bio}</p>
            </CardContent>
        </div>
       </div>
    </Card>
  );
}
