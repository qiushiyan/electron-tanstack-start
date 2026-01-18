import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { ThemeProvider } from "@/components/ThemeConfig";
import { ThemeToggle } from "@/app/components/ThemeToggle";
export const Route = createFileRoute("/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <ThemeProvider>
      <div className="relative min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 overflow-hidden">
        {/* Ambient light effects */}
        <div className="absolute top-20 left-20 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-700"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>

        <div className="absolute top-4 right-4 z-10">
          <ThemeToggle />
        </div>

        <div className="relative z-10 flex items-center justify-center min-h-screen flex-col gap-8 px-4">
          {/* Logo section with glow effects */}
          <div className="flex items-center justify-center gap-8 mb-4">
            {/* Vite logo */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl blur-xl opacity-75 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative bg-slate-900/80 backdrop-blur-sm p-6 rounded-2xl border border-purple-500/30">
                <img
                  src="/electron-vite.animate.svg"
                  alt="Vite"
                  className="w-16 h-16"
                />
              </div>
            </div>

            {/* shadcn logo */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-slate-100 to-slate-300 rounded-2xl blur-xl opacity-75 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-slate-300/30">
                <img
                  src="/shadcn.svg"
                  alt="shadcn/ui"
                  className="w-16 h-16 rounded-lg"
                />
              </div>
            </div>
            {/* shadcn logo */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-slate-100 to-slate-300 rounded-2xl blur-xl opacity-75 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative bg-slate-900/80 backdrop-blur-sm p-6 rounded-2xl border border-slate-300/30">
                <img
                  src="/tan.svg"
                  alt="tanstack router"
                  className="w-16 h-16 rounded-lg"
                />
              </div>
            </div>
          </div>

          {/* Title and description */}
          <div className="text-center space-y-4 max-w-3xl">
            <h1 className="text-6xl font-extrabold bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Electron + Vite + React + Shadcn + Tan Stack
            </h1>
            <p className="text-xl text-slate-300 font-light">
              A modern desktop application boilerplate
            </p>
            <p className="text-slate-400 max-w-xl mx-auto leading-relaxed">
              Built with TypeScript, TanStack Router, shadcn/ui, and Tailwind
              CSS v4. Start building beautiful, performant desktop apps in
              seconds.
            </p>
          </div>

          {/* Tech stack badges */}
          <div className="flex flex-wrap items-center justify-center gap-3 mt-4">
            {["TypeScript", "TanStack Router", "shadcn/ui", "Tailwind v4"].map(
              (tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-full text-sm text-slate-300 hover:border-purple-500/50 transition-colors"
                >
                  {tech}
                </span>
              )
            )}
          </div>

          {/* CTA buttons */}
          <div className="flex gap-4 mt-8">
            <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-6 text-lg rounded-xl shadow-lg shadow-purple-500/50 hover:shadow-purple-500/70 transition-all">
              Get Started
            </Button>
            <Button
              variant="outline"
              className="border-slate-700 text-slate-300 hover:bg-slate-800/50 backdrop-blur-sm px-8 py-6 text-lg rounded-xl"
            >
              Documentation
            </Button>
          </div>

          {/* Footer */}
          <div className="absolute bottom-8 text-center text-slate-500 text-sm">
            <p>
              Press{" "}
              <kbd className="px-2 py-1 bg-slate-800 rounded border border-slate-700">
                Ctrl+Shift+I
              </kbd>{" "}
              to open DevTools
            </p>
          </div>
        </div>
      </div>
    </ThemeProvider>
  );
}
