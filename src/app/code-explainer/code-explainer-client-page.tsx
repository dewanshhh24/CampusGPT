"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { explainCodeSnippet, ExplainCodeSnippetOutput } from "@/ai/flows/explain-code-snippet";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  codeSnippet: z.string().min(10, "Please provide at least 10 characters of code."),
  programmingLanguage: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export default function CodeExplainerClientPage() {
  const [result, setResult] = useState<ExplainCodeSnippetOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      codeSnippet: "",
      programmingLanguage: "",
    },
  });

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    setResult(null);
    try {
      const response = await explainCodeSnippet(values);
      setResult(response);
    } catch (error) {
      console.error(error);
      toast({
        title: "Error",
        description: "Failed to explain code. Please try again.",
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
          <CardTitle>Your Code</CardTitle>
          <CardDescription>Enter the code you want to understand.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="codeSnippet"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Code Snippet</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., function hello() { console.log('world'); }"
                        className="min-h-[300px] resize-none font-code"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="programmingLanguage"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Programming Language (Optional)</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., JavaScript" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Explain Code
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>AI Explanation</CardTitle>
          <CardDescription>Understand what your code does, how to debug it, and best practices.</CardDescription>
        </CardHeader>
        <CardContent className="min-h-[448px]">
          {isLoading && (
            <div className="flex items-center justify-center h-full">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          )}
          {result && (
            <div className="space-y-6 text-sm">
              <div>
                <h3 className="font-semibold text-base mb-2">Explanation</h3>
                <p className="whitespace-pre-wrap text-muted-foreground">{result.explanation}</p>
              </div>
              <div>
                <h3 className="font-semibold text-base mb-2">Debugging Steps</h3>
                <div className="whitespace-pre-wrap text-muted-foreground prose prose-sm max-w-none">{result.debuggingSteps}</div>
              </div>
              <div>
                <h3 className="font-semibold text-base mb-2">Best Practices</h3>
                <div className="whitespace-pre-wrap text-muted-foreground prose prose-sm max-w-none">{result.bestPractices}</div>
              </div>
            </div>
          )}
          {!isLoading && !result && (
            <div className="flex items-center justify-center h-full text-center text-muted-foreground">
              <p>Your code explanation will appear here.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
