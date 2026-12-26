import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { Tools } from "@/components/sections/Tools";

// Порядок, id і тексти секцій: docs/homepage.md
export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Process />
        <About />
        <Tools />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
