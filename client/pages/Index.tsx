import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSlider from "@/components/HeroSlider";
import CaseGrid from "@/components/CaseGrid";

const latestWorkCases = [
  {
    id: "1",
    title: "Connected | A Dialogue Between Nature & Craft",
    tags: ["Creative", "Exhibitions"],
    year: 2026,
    image: "https://images.unsplash.com/photo-1606768666853-403c90a981b8?w=600&h=600&fit=crop",
  },
  {
    id: "2",
    title: "3daysofdesign 2026",
    tags: ["Creative", "Exhibitions"],
    year: 2026,
    image: "https://images.unsplash.com/photo-1557672172-298e090d0f80?w=600&h=600&fit=crop",
  },
  {
    id: "3",
    title: "Dan Bakstudio",
    tags: ["Architecture", "Hospitality"],
    year: 2026,
    image: "https://images.unsplash.com/photo-1606868899201-e5c5e36b2ada?w=600&h=600&fit=crop",
  },
  {
    id: "4",
    title: "Shoreline Studio",
    tags: ["Architecture", "Residential"],
    year: 2026,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&h=600&fit=crop",
  },
  {
    id: "5",
    title: "Karimoku · Rho Fiera 2026",
    tags: ["Creative", "Exhibitions"],
    year: 2026,
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b3f7?w=600&h=600&fit=crop",
  },
  {
    id: "6",
    title: "The Grand Café",
    tags: ["Creative", "Exhibitions"],
    year: 2026,
    image: "https://images.unsplash.com/photo-1567521464027-f127ff144326?w=600&h=600&fit=crop",
  },
];

const hospitalityCases = [
  {
    id: "h1",
    title: "TRUNK(HOTEL) YOYOGI PARK",
    tags: ["Architecture", "Hospitality"],
    year: 2023,
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&h=600&fit=crop",
  },
  {
    id: "h2",
    title: "ÄNG",
    tags: ["Architecture", "Hospitality"],
    year: 2022,
    image: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=600&h=600&fit=crop",
  },
  {
    id: "h3",
    title: "Audo House",
    tags: ["Architecture", "Hospitality"],
    year: 2023,
    image: "https://images.unsplash.com/photo-1576527014312-d4306ca884e9?w=600&h=600&fit=crop",
  },
];

const residentialCases = [
  {
    id: "r1",
    title: "Repulse Bay Residence",
    tags: ["Architecture", "Residential"],
    year: 2024,
    image: "https://images.unsplash.com/photo-1600210492493-757b62f2eb51?w=600&h=600&fit=crop",
  },
  {
    id: "r2",
    title: "Kent Avenue Penthouse",
    tags: ["Architecture", "Residential"],
    year: 2024,
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&h=600&fit=crop",
  },
  {
    id: "r3",
    title: "Fjord Boat House",
    tags: ["Architecture", "Residential"],
    year: 2020,
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&h=600&fit=crop",
  },
  {
    id: "r4",
    title: "Archipelago House",
    tags: ["Architecture", "Residential"],
    year: 2020,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&h=600&fit=crop",
  },
  {
    id: "r5",
    title: "Pavillion House",
    tags: ["Architecture", "Residential"],
    year: 2021,
    image: "https://images.unsplash.com/photo-1591825481567-db2cf14d1e1d?w=600&h=600&fit=crop",
  },
];

const furnitureCases = [
  {
    id: "f1",
    title: "Track Sofa",
    tags: ["Design", "Furniture"],
    year: 2022,
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&h=600&fit=crop",
  },
  {
    id: "f2",
    title: "N-SW01 Swivel Chair",
    tags: ["Design", "Furniture"],
    year: 2024,
    image: "https://images.unsplash.com/photo-1586023566385-36f46e601d1c?w=600&h=600&fit=crop",
  },
  {
    id: "f3",
    title: "Co Task Chair",
    tags: ["Design", "Furniture"],
    year: 2024,
    image: "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=600&h=600&fit=crop",
  },
  {
    id: "f4",
    title: "MG406 Stool & Side Table",
    tags: ["Design", "Furniture"],
    year: 2022,
    image: "https://images.unsplash.com/photo-1549887534-f81065f44a6a?w=600&h=600&fit=crop",
  },
];

const objectsCases = [
  {
    id: "o1",
    title: "Emi Tray",
    tags: ["Design", "Objects"],
    year: 2022,
    image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=600&h=600&fit=crop",
  },
  {
    id: "o2",
    title: "Brandt Copenhagen",
    tags: ["Design", "Objects"],
    year: 2024,
    image: "https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=600&h=600&fit=crop",
  },
  {
    id: "o3",
    title: "Minimal Vase Collection",
    tags: ["Design", "Objects"],
    year: 2023,
    image: "https://images.unsplash.com/photo-1594195666882-9c5e4e5e6c3d?w=600&h=600&fit=crop",
  },
];

export default function Index() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "#faf8f5" }}>
      <Header />
      <HeroSlider />

      {/* Latest work section */}
      <CaseGrid
        title="Latest work"
        stickyWord="Recent"
        cases={latestWorkCases}
        layout="three"
      />

      {/* Hospitality Projects */}
      <CaseGrid
        title="Hospitality Projects"
        stickyWord="Welcome"
        cases={hospitalityCases}
        layout="two"
      />

      {/* In Residence */}
      <CaseGrid
        title="In Residence"
        stickyWord="Homes"
        cases={residentialCases}
        layout="three"
      />

      {/* Take a seat */}
      <CaseGrid
        title="Take a seat"
        stickyWord="Design"
        cases={furnitureCases}
        layout="four"
      />

      {/* Objects of Desire */}
      <CaseGrid
        title="Objects of Desire"
        stickyWord="Objects"
        cases={objectsCases}
        layout="two"
      />

      <Footer />
    </div>
  );
}
