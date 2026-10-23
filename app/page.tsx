import { Hero } from "@/components/home/Hero";
import { About } from "@/components/home/About";
import { Classes } from "@/components/home/Classes";
import { Pricing } from "@/components/home/Pricing";
import { Team } from "@/components/home/Team";
import { Training } from "@/components/home/Training";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Classes />
      <Pricing />
      <Team />
      <Training />
    </>
  );
}
