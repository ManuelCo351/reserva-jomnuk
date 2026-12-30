import { WineThemeProvider } from "@/components/WineThemeContext";
import { AmbientFlavorBackdrop } from "@/components/AmbientFlavorBackdrop";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";
import { Navbar } from "@/components/Navbar";
import { HomeExperience } from "@/components/HomeExperience";
import { Footer } from "@/components/Footer";
import { buildJomnukJsonLd, serializeJsonLd } from "@/lib/seo";

export default function HomePage() {
  const jsonLd = serializeJsonLd(buildJomnukJsonLd());

  return (
    <WineThemeProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />
      <AmbientFlavorBackdrop />
      <ScrollProgressBar />
      <Navbar />
      <main>
        <HomeExperience />
      </main>
      <Footer />
    </WineThemeProvider>
  );
}
