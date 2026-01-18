import CoupleSection from "./components/CoupleSection";
import FloralGallery from "./components/FloralGallery";
import InviteEventSection from "./components/InviteEventSection";
import WeddingHero from "./components/WeddingHero";

export default function App() {
  return (
    <>
      <main className="w-full">
        {/* Hero Section */}
        <WeddingHero
          groomName="Virat Kohli"
          brideName="Anushka Sharma"
          monogram="V ♥ A"
          muhuratISO="2026-03-10T09:45:00+05:30"
          weddingDateText="10th March 2026"
          venueText="The Taj Palace Hotel, New Delhi"
          mapsUrl="https://goo.gl/maps/TajPalaceNewDelhi"
        />
        <CoupleSection />
        <InviteEventSection/>
        <FloralGallery/>
      </main>
    </>
  );
}
