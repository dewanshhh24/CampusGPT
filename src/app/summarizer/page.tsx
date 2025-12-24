import SummarizerClientPage from './summarizer-client-page';

export default function SummarizerPage() {
  return (
    <main className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Study Material Summarizer</h1>
        <p className="text-muted-foreground">
          Paste your study material below to get a concise, exam-focused summary.
        </p>
      </div>
      <SummarizerClientPage />
    </main>
  );
}
