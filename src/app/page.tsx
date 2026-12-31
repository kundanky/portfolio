import { HeroSection } from "@/components/hero-section";
import { ProjectsSection } from "@/components/projects-section";
import { ResearchSection } from "@/components/research-section";
import { CredentialsSection } from "@/components/credentials-section";
import { FocusSection } from "@/components/focus-section";
import { ContactFooter } from "@/components/contact-footer";
import { BentoSection } from "@/components/bento-section";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col px-6 md:px-10">
      <HeroSection />
      <ProjectsSection />
      <ResearchSection />
      <CredentialsSection />
      <FocusSection />
      <BentoSection />
      <ContactFooter />
    </main>
  );
}
