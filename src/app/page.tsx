import { ScrollProgressBar } from "@/components/ScrollProgressBar";
import { Navbar } from "@/components/Navbar";
import { HomeExperience } from "@/components/HomeExperience";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <ScrollProgressBar />
      <Navbar />
      <main>
        <HomeExperience />
      </main>
      <Footer />
    </>
  );
}
