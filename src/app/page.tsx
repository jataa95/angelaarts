import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Note } from "@/components/Note";
import { Works } from "@/components/Works";
import { UpClose } from "@/components/UpClose";
import { Studio } from "@/components/Studio";
import { Artist } from "@/components/Artist";
import { Faq } from "@/components/Faq";
import { Commission } from "@/components/Commission";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <a href="#works" className="skip">
        Skip to the works
      </a>
      <Nav />
      <main id="top">
        <Hero />
        <Marquee />
        <Note />
        <Works />
        <UpClose />
        <Studio />
        <Artist />
        <Faq />
        <Commission />
      </main>
      <Footer />
    </>
  );
}
