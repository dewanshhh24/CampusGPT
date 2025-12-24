"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { summarizeStudyMaterial, SummarizeStudyMaterialOutput } from "@/ai/flows/summarize-study-material";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  studyMaterial: z.string().min(50, "Please provide at least 50 characters of study material."),
});

type FormValues = z.infer<typeof formSchema>;

export default function SummarizerClientPage() {
  const [result, setResult] = useState<SummarizeStudyMaterialOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      studyMaterial: "",
    },
  });

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    setResult(null);
    try {
      const response = await summarizeStudyMaterial(values);
      setResult(response);
    } catch (error) {
      console.error(error);
      toast({
        title: "Error",
        description: "Failed to generate summary. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Your Notes</CardTitle>
          <CardDescription>Paste the content you want to summarize.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="studyMaterial"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="sr-only">Study Material</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Paste your long notes, PDF content, or any study material here..."
                        className="min-h-[400px] resize-none"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Summarize
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>AI Generated Summary</CardTitle>
          <CardDescription>A concise, exam-focused summary of your material.</CardDescription>
        </CardHeader>
        <CardContent className="min-h-[468px]">
          {isLoading && (
            <div className="flex items-center justify-center h-full">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          )}
          {result && (
            <div className="space-y-4 text-sm prose prose-sm max-w-none">
              <p className="whitespace-pre-wrap">{result.summary}</p>
            </div>
          )}
          {!isLoading && !result && (
            <div className="flex items-center justify-center h-full text-center text-muted-foreground">
              <p>Your summary will appear here.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
