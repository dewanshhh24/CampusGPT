import CodeExplainerClientPage from './code-explainer-client-page';

export default function CodeExplainerPage() {
  return (
    <main className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Code Snippet Explainer</h1>
        <p className="text-muted-foreground">
          Resolve technical queries by getting clear explanations for code snippets.
        </p>
      </div>
      <CodeExplainerClientPage />
    </main>
  );
}
