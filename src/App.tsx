// ==========================================
// APP.TSX — Merakit semua Organisms menjadi halaman utuh
// Case Study: Re-Engineering Invofest
// ==========================================

import Navbar from "./Navbar";
import HeroSection from "./hero";
import CardItem from "./carditem";

// Data kompetisi (biasanya dari API)
const KOMPETISI = [
  {
    id: 1,
    title: "Poster Design Competition",
    description: "Kompetisi desain poster digital yang mengasah kreativitas dan kemampuan visual storytelling.",
    imageUrl: "https://via.placeholder.com/300x160/D85A30/ffffff?text=Poster+Design",
  },
  {
    id: 2,
    title: "UI/UX Design Competition",
    description: "Rancang antarmuka yang intuitif dan berpusat pada pengguna menggunakan prinsip-prinsip desain modern.",
    imageUrl: "https://via.placeholder.com/300x160/993C1D/ffffff?text=UI+UX+Design",
  },
  {
    id: 3,
    title: "Web Design Competition",
    description: "Bangun website yang responsif, cepat, dan memiliki tampilan yang menarik serta pengalaman pengguna yang baik.",
    imageUrl: "https://via.placeholder.com/300x160/712B13/ffffff?text=Web+Design",
  },
];

function App() {
  return (
    <div className="min-h-screen bg-white">
      {/* ORGANISM: Navbar */}
      <Navbar />

      {/* ORGANISM: Hero Section */}
      <HeroSection />

      {/* SECTION: Daftar Kompetisi (kumpulan CardItem Molecules) */}
      <section id="kompetisi" className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Daftar Kompetisi</h2>
          <p className="text-gray-500 text-sm">Berikut adalah daftar kompetisi yang ada pada Event INVOFEST</p>
        </div>

        {/* Grid MOLECULE: CardItem */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {KOMPETISI.map((item) => (
            <CardItem
              key={item.id}
              title={item.title}
              description={item.description}
              imageUrl={item.imageUrl}
              onDetail={() => alert(`Detail: ${item.title}`)}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

export default App;