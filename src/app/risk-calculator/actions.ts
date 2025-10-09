"use server";

import { z } from "zod";
import { redirect } from "next/navigation";
import { aneuploidyRiskPrediction } from "@/ai/flows/aneuploidy-risk-prediction";

const formSchema = z.object({
  ntMeasurement: z.coerce.number().positive("Must be a positive number"),
  gestationalAge: z.coerce.number().int().gte(10, "Must be at least 10").lte(14, "Must be at most 14"),
  maternalAge: z.coerce.number().int().gte(18, "Must be at least 18"),
  pappA: z.coerce.number().positive().optional().or(z.literal("")),
  freeBetaHcg: z.coerce.number().positive().optional().or(z.literal("")),
});

export type FormState = {
  message: string;
  errors?: {
    [key: string]: string[] | undefined;
  };
};

export async function getAneuploidyRisk(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const rawFormData = Object.fromEntries(formData.entries());
  const validatedFields = formSchema.safeParse(rawFormData);

  if (!validatedFields.success) {
    return {
      message: "Validation failed. Please check the fields.",
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const payload = {
      ...validatedFields.data,
      pappA: validatedFields.data.pappA === "" ? undefined : validatedFields.data.pappA,
      freeBetaHcg: validatedFields.data.freeBetaHcg === "" ? undefined : validatedFields.data.freeBetaHcg,
    };

    const result = await aneuploidyRiskPrediction(payload);
    
    // Redirect to results page with data
    const params = new URLSearchParams();
    params.set('data', JSON.stringify(result));
    redirect(`/risk-calculator/results?${params.toString()}`);

  } catch (error) {
    console.error("AI flow error:", error);
    return {
      message: "An error occurred while processing your request. Please try again later.",
    };
  }
}
