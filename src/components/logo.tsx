import { BrainCircuit } from "lucide-react";

export function Logo() {
  return (
    <div className="flex items-center gap-3 p-2">
      <BrainCircuit className="h-8 w-8 text-primary" />
      <h1 className="text-xl font-bold tracking-tighter text-foreground group-data-[collapsible=icon]:hidden">
        CampusGPT
      </h1>
    </div>
  );
}
