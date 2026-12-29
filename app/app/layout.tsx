import type { ReactNode } from "react";

import Navigation from "@/components/custom/navigation";
import ThemeSync from "@/components/custom/theme-sync";

interface AppLayoutProps {
  children: ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="flex min-h-full grow flex-col">
      <ThemeSync />
      <main className="mx-auto flex w-full max-w-[480px] grow flex-col px-4 pt-6 pb-24">
        {children}
      </main>
      <Navigation />
    </div>
  );
}
