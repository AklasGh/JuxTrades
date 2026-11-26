import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { WhyJoin } from "@/components/WhyJoin";
import { SetupSteps } from "@/components/SetupSteps";
import { ExistingUsers } from "@/components/ExistingUsers";
import { CommunityPerks } from "@/components/CommunityPerks";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col bg-gradient-to-br from-[#E6EAFB] via-[#F3F5FD] to-[#E2E7FA] text-[#18143B]">
      <div
        aria-hidden="true"
        className="bg-brand-signals pointer-events-none absolute inset-0 opacity-45"
      />
      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          <Hero />
          <WhyJoin />
          <SetupSteps />
          <ExistingUsers />
          <CommunityPerks />
          <Faq />
        </main>
        <Footer />
      </div>
    </div>
  );
}
