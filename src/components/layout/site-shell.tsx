import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { MotionRuntime } from "@/components/motion/motion-runtime";
import { PageTransition } from "@/components/motion/page-transition";

export function SiteShell({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:left-5 focus:top-5 focus:z-[90] focus:rounded-full focus:bg-zinc-50 focus:px-4 focus:py-3 focus:text-sm focus:font-medium focus:text-black focus:outline-none focus:ring-2 focus:ring-zinc-50 focus:ring-offset-4 focus:ring-offset-black"
        href="#main-content"
      >
        Saltar al contenido
      </a>
      <MotionRuntime />
      <Navbar />
      <div id="main-content" tabIndex={-1}>
        <PageTransition>{children}</PageTransition>
      </div>
      <Footer />
    </>
  );
}
