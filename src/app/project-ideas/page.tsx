import ProjectIdeasClientPage from './project-ideas-client-page';

export default function ProjectIdeasPage() {
  return (
    <main className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Project Idea Generator</h1>
        <p className="text-muted-foreground">
          Get innovative project ideas based on your skills, domain, and semester.
        </p>
      </div>
      <ProjectIdeasClientPage />
    </main>
  );
}
