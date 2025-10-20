"use client";

import { useTransition, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import type { AISymptomAnalysisOutput } from "@/ai/flows/ai-symptom-analysis";

import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2 } from "lucide-react";
import { getAnalysis } from "@/app/symptom-analyzer/actions";
import { AnalysisResults } from "./analysis-results";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";

const formSchema = z.object({
  symptoms: z.string().min(10, "Please describe your symptoms in at least 10 characters."),
  riskProfile: z.string().min(10, "Please describe your risk profile in at least 10 characters."),
  paranoiaLevel: z.enum(["low", "medium", "high"]),
});

type FormData = z.infer<typeof formSchema>;

export function AnalyzerForm() {
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  const [analysisResult, setAnalysisResult] = useState<AISymptomAnalysisOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      symptoms: "",
      riskProfile: "",
      paranoiaLevel: "medium",
    },
  });

  const onSubmit = (data: FormData) => {
    setAnalysisResult(null);
    setError(null);
    startTransition(async () => {
      const result = await getAnalysis(data);
      if (result.success) {
        setAnalysisResult(result.data);
      } else {
        setError(result.error);
        toast({
          variant: "destructive",
          title: "Analysis Failed",
          description: result.error,
        });
      }
    });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>AI Symptom Analyzer</CardTitle>
          <CardDescription>
            Describe your symptoms and risk factors to get an AI-powered analysis of potential conditions.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="symptoms"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Symptoms</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., persistent headache, fatigue, and a slight fever for the past 3 days."
                        rows={5}
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      List all the symptoms you are currently experiencing. Be as detailed as possible.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="riskProfile"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Risk Profile</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., 35-year-old male, non-smoker, office worker. History of high blood pressure in the family. No major pre-existing conditions."
                        rows={5}
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      Include age, sex, lifestyle, pre-existing conditions, and relevant family medical history.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="paranoiaLevel"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel>Analysis Cautiousness</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-1"
                      >
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="low" />
                          </FormControl>
                          <FormLabel className="font-normal">
                            Standard (Focus on most likely conditions)
                          </FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="medium" />
                          </FormControl>
                          <FormLabel className="font-normal">
                            Cautious (Include less common possibilities)
                          </FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="high" />
                          </FormControl>
                          <FormLabel className="font-normal">
                            Extra Cautious (Wider range of possibilities, including rare ones)
                          </FormLabel>
                        </FormItem>
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isPending}>
                {isPending && <Loader2 className="animate-spin" />}
                Analyze Symptoms
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {isPending && (
         <Alert>
            <Loader2 className="h-4 w-4 animate-spin" />
            <AlertTitle>Analyzing...</AlertTitle>
            <AlertDescription>
                Our AI is processing your information. This may take a moment.
            </AlertDescription>
        </Alert>
      )}

      {error && !isPending && (
         <Alert variant="destructive">
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>
                {error}
            </AlertDescription>
        </Alert>
      )}

      {analysisResult && !isPending && <AnalysisResults results={analysisResult} />}
    </div>
  );
}
