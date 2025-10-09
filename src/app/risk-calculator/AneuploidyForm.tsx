"use client";

import { useFormState, useFormStatus } from "react-dom";
import { getAneuploidyRisk, type FormState } from "./actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Loader2 } from "lucide-react";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
      Calculate Risk
    </Button>
  );
}

export function AneuploidyForm() {
  const initialState: FormState = { message: "" };
  const [state, formAction] = useFormState(getAneuploidyRisk, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message && !state.errors) {
       toast({
        variant: "destructive",
        title: "Error",
        description: state.message,
      });
    }
  }, [state, toast]);

  return (
    <form action={formAction}>
      <Card className="w-full max-w-lg mx-auto">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Aneuploidy Risk Calculator</CardTitle>
          <CardDescription>Enter the scan data to get an AI-powered risk assessment.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="maternalAge">Maternal Age (years)</Label>
              <Input id="maternalAge" name="maternalAge" type="number" placeholder="e.g., 35" required />
              {state.errors?.maternalAge && <p className="text-sm text-destructive">{state.errors.maternalAge[0]}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="gestationalAge">Gestational Age (weeks)</Label>
              <Input id="gestationalAge" name="gestationalAge" type="number" placeholder="10-14" required />
              {state.errors?.gestationalAge && <p className="text-sm text-destructive">{state.errors.gestationalAge[0]}</p>}
            </div>
          </div>
           <div className="space-y-2">
            <Label htmlFor="ntMeasurement">NT Measurement (mm)</Label>
            <Input id="ntMeasurement" name="ntMeasurement" type="number" step="0.1" placeholder="e.g., 1.5" required />
            {state.errors?.ntMeasurement && <p className="text-sm text-destructive">{state.errors.ntMeasurement[0]}</p>}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="pappA">PAPP-A (mIU/mL)</Label>
              <Input id="pappA" name="pappA" type="number" step="0.01" placeholder="Optional" />
              {state.errors?.pappA && <p className="text-sm text-destructive">{state.errors.pappA[0]}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="freeBetaHcg">Free beta-hCG (ng/mL)</Label>
              <Input id="freeBetaHcg" name="freeBetaHcg" type="number" step="0.01" placeholder="Optional" />
              {state.errors?.freeBetaHcg && <p className="text-sm text-destructive">{state.errors.freeBetaHcg[0]}</p>}
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex-col items-start gap-4">
          <SubmitButton />
          <Alert variant="destructive">
            <AlertTitle>Disclaimer</AlertTitle>
            <AlertDescription>
              This tool provides a preliminary risk assessment for informational purposes only. It is not a substitute for professional medical advice, diagnosis, or treatment.
            </AlertDescription>
          </Alert>
        </CardFooter>
      </Card>
    </form>
  );
}
