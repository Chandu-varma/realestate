import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { AlertTriangle, FileText, Activity } from 'lucide-react';
import PageHeader from '@/components/common/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import type { AneuploidyRiskPredictionOutput } from '@/ai/flows/aneuploidy-risk-prediction';

type ResultsPageProps = {
  searchParams: { [key: string]: string | string[] | undefined };
};

function ResultsDisplay({ dataString }: { dataString: string }) {
  let results: AneuploidyRiskPredictionOutput;

  try {
    results = JSON.parse(dataString);
  } catch (error) {
    return (
      <Card className="w-full max-w-4xl mx-auto text-center">
        <CardHeader>
          <div className="mx-auto bg-destructive/10 text-destructive rounded-full w-16 h-16 flex items-center justify-center">
            <AlertTriangle className="w-8 h-8" />
          </div>
          <CardTitle className="font-headline text-2xl text-destructive">Invalid Results Data</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            The results from the calculation could not be displayed. This may be due to a technical error.
          </p>
          <Button asChild className="mt-6">
            <Link href="/risk-calculator">Try Again</Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8">
      <Card>
        <CardHeader className="flex flex-row items-center gap-4">
          <Activity className="w-8 h-8 text-primary" />
          <CardTitle className="font-headline text-2xl">Risk Assessment Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-lg text-muted-foreground">{results.riskAssessment}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center gap-4">
          <FileText className="w-8 h-8 text-primary" />
          <CardTitle className="font-headline text-2xl">Detailed Report</CardTitle>
        </CardHeader>
        <CardContent className="prose prose-lg max-w-none text-muted-foreground">
            {/* Using a simple replace for newlines to create paragraphs */}
            {results.detailedReport.split('\n').map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
            ))}
        </CardContent>
      </Card>

      <Alert variant="destructive">
        <AlertTriangle className="h-4 w-4" />
        <AlertTitle>Important Disclaimer</AlertTitle>
        <AlertDescription>
          This AI-generated report is for informational purposes only and is not a medical diagnosis. Please consult with a qualified healthcare professional, like our specialists at FetalMed Solutions, to discuss these results and determine the next steps in your care.
        </AlertDescription>
      </Alert>
      
       <div className="text-center pt-4">
         <Button asChild>
           <Link href="/risk-calculator">Run a New Calculation</Link>
         </Button>
       </div>
    </div>
  );
}

function ResultsPageContent({ searchParams }: ResultsPageProps) {
  const dataString = searchParams.data;

  if (typeof dataString !== 'string' || !dataString) {
    notFound();
  }
  
  return <ResultsDisplay dataString={dataString} />;
}

export default function ResultsPage({ searchParams }: ResultsPageProps) {
  return (
    <div>
      <PageHeader
        title="Risk Assessment Results"
        subtitle="Here is the AI-generated report based on the data you provided."
      />
      <div className="container mx-auto px-4 py-16 lg:py-24">
        <Suspense fallback={<div>Loading results...</div>}>
            <ResultsPageContent searchParams={searchParams} />
        </Suspense>
      </div>
    </div>
  );
}
