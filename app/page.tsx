import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Stack } from "@/components/Stack";
import { Systems } from "@/components/Systems";

export default function Home() {
  return (
    <>
      <Hero />
      <main>
        <Systems />
        <Stack />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
