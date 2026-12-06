import { createFileRoute } from "@tanstack/react-router";
import { StageMount } from "../components/gl/stage-mount";
import { ClientBand, Footer, Nav, PointerGlass } from "../components/site/chrome";
import { ColourwayLab } from "../components/site/lab";
import {
  About,
  Capabilities,
  Contact,
  Hero,
  Identity,
  Work,
} from "../components/site/sections";

export const Route = createFileRoute("/")({
  head: () => ({
    links: [
      { rel: "preload", as: "image", href: "/poster.webp" },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <a className="skip" href="#work">
        Skip to the work
      </a>

      <PointerGlass />
      <StageMount />
      <Nav />

      <main className="page" id="top">
        <Hero />
        <ClientBand />
        <Capabilities />
        <Work />
        <ColourwayLab />
        <Identity />
        <About />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
