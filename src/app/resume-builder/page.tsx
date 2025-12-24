import ResumeBuilderClientPage from './resume-builder-client-page';

export default function ResumeBuilderPage() {
  return (
    <main className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">AI Resume Builder</h1>
        <p className="text-muted-foreground">
          Generate a resume tailored to a specific job description using your skills and experience.
        </p>
      </div>
      <ResumeBuilderClientPage />
    </main>
  );
}
