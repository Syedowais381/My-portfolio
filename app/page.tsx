import Nav from "@/components/Nav";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import Experience from "@/components/sections/Experience";
import Hero from "@/components/sections/Hero";
import Stack from "@/components/sections/Stack";
import Systems from "@/components/sections/Systems";
import Ticker from "@/components/sections/Ticker";
import Work from "@/components/sections/Work";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Ticker />
        <About />
        <Experience />
        <Work />
        <Systems />
        <Stack />
      </main>
      <Contact />
    </>
  );
}
