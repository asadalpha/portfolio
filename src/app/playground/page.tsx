import { Terminal } from "@/components/playground/terminal";
import { Icons } from "@/components/ui/icons";

export default function PlaygroundPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 pt-32 pb-20 relative z-10 min-h-[85vh]">
      <div className="space-y-6 animate-fade-in">
        <div className="text-center space-y-4 mb-12">
          <div className="flex items-center justify-center gap-2 mb-2">
            {/* <Icons.Sparkles className="w-6 h-6 text-yellow-500" /> */}
            <h1 className="text-4xl font-bold">Playground</h1>
          </div>
          <p className="text-neutral-500 max-w-md mx-auto">
            Interact with my digital twin. Ask questions about my experience,
            skills, or favorite tech stack using natural language.
          </p>
        </div>
        <Terminal />
      </div>
    </main>
  );
}