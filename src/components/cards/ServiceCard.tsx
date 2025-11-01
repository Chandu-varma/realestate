import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { PlotType } from "@/lib/types";

type ServiceCardProps = {
  service: PlotType;
};

export default function ServiceCard({ service }: ServiceCardProps) {
  const Icon = service.icon;
  return (
    <Card className="flex flex-col text-center items-center transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <CardHeader className="items-center">
        <div className="p-4 rounded-full bg-primary/10 text-primary">
          <Icon className="w-10 h-10" />
        </div>
        <CardTitle>{service.title}</CardTitle>
      </CardHeader>
      <CardContent className="flex-grow">
        <CardDescription>{service.description}</CardDescription>
      </CardContent>
    </Card>
  );
}
