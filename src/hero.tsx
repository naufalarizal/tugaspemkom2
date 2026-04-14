// ==========================================
// ORGANISM: HeroSection = Heading + Deskripsi + Button + Visual
// ==========================================

import Button from "./button";

const HeroSection = () => {
  return (
    <section className="bg-gradient-to-br from-orange-50 to-white min-h-[90vh] flex items-center">
      <div className="max-w-6xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-12 items-center">

        {/* Teks Konten */}
        <div>
          {/* Label kecil (Atom) */}
          <span className="inline-block bg-orange-100 text-orange-700 text-xs font-medium px-3 py-1 rounded-full mb-4">
            Invofest 2025 · UNHAR
          </span>

          {/* Heading utama */}
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-4">
            INV<span className="text-orange-600">O</span>FEST
          </h1>

          <p className="text-gray-600 text-base leading-relaxed mb-6">
            Informatics Vocational Festival adalah festival tahunan yang bertujuan
            untuk mengasporasi dan memberikan wadah bagi generasi muda. Dengan mengusung
            tema{" "}
            <em className="text-orange-600 font-medium">
              "Beyond Limits, Beyond Intelligence: Innovate for a Smarter Tomorrow"
            </em>
            .
          </p>

          {/* Buttons (Atoms) */}
          <div className="flex gap-3 flex-wrap">
            <Button title="Info Selengkapnya" variant="primary" />
            <Button title="Daftar Gratis" variant="outline" />
          </div>
        </div>

        {/* Visual / Mascot Placeholder */}
        <div className="flex justify-center">
          <div className="w-72 h-72 bg-orange-100 rounded-full flex items-center justify-center text-orange-400 text-6xl">
            🤖
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;