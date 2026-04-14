// ==========================================
// MOLECULE: CardItem = Gambar + Label + Button
// Digunakan untuk: Daftar Kompetisi, Speakers
// ==========================================

import Button from "./button";

interface CardItemProps {
  title: string;
  description: string;
  imageUrl?: string;
  imageAlt?: string;
  onDetail?: () => void;
}

const CardItem = ({ title, description, imageUrl, imageAlt, onDetail }: CardItemProps) => {
  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200">
      {/* Gambar Kompetisi */}
      {imageUrl && (
        <img
          src={imageUrl}
          alt={imageAlt ?? title}
          className="w-full h-40 object-cover"
        />
      )}

      <div className="p-4">
        {/* Label / Judul */}
        <h3 className="font-semibold text-gray-800 text-sm mb-1">{title}</h3>
        <p className="text-gray-500 text-xs mb-3 line-clamp-2">{description}</p>

        {/* Button Atom */}
        <Button title="Info Selengkapnya" variant="outline" onClick={onDetail} />
      </div>
    </div>
  );
};

export default CardItem;