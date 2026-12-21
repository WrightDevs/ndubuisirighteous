// App.tsx
import { Button } from "@/components/ui/button";

export default function App() {
  return (
    <main className="fixed inset-0 grid place-items-center overflow-auto bg-[#faf9f6] p-10 font-sans antialiased">
      <div className="flex flex-wrap items-center justify-center gap-8">
        <Button arrow size="lg">Explore more</Button>
        <Button arrow size="lg" variant="accent">Get started</Button>
        <Button arrow size="lg" variant="secondary">Book now</Button>
      </div>
    </main>
  );
}

// lib/utils.ts
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
