import { Meeting } from "@/components/sections/cal-com";
import { ContactAndSocials } from "@/components/sections/connect";
import { Experience } from "@/components/sections/experience";

import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
import { Fun } from "@/components/sections/fun";

import { FadeIn } from "@/components/ui/fade-in";


export default function Page() {
  return (
    <main className="flex flex-col gap-8 md:gap-16 pb-24">



      <FadeIn direction="down">
        <Hero />
      </FadeIn>





      <FadeIn delay={0.1}>
        <Experience />
      </FadeIn>



      <FadeIn delay={0.1}>
        <Projects />
      </FadeIn>

      <FadeIn delay={0.1}>
        <Skills />
      </FadeIn>

      <FadeIn delay={0.1}>
        <Fun />
      </FadeIn>

      <FadeIn delay={0.1}>
        <Meeting />
      </FadeIn>
      <FadeIn delay={0.1}>
        <ContactAndSocials />
      </FadeIn>

    </main>
  );
}
