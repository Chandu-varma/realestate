import PageHeader from "@/components/common/PageHeader";
import { AneuploidyForm } from "./AneuploidyForm";

export default function RiskCalculatorPage() {
  return (
    <div>
      <PageHeader
        title="Aneuploidy Risk Calculator"
        subtitle="An AI-powered tool to help assess the risk of certain chromosomal conditions based on first-trimester screening data."
      />
      <div className="container mx-auto px-4 py-16 lg:py-24">
        <AneuploidyForm />
      </div>
    </div>
  );
}
