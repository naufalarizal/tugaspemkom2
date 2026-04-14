import Button from "./button";

interface CardProductProps {
  title: string;
  description: string;
}

export default function CardProduct({ title, description }: CardProductProps) {
  return (
    <div className="border border-gray-200 rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow bg-white">
      <h2 className="text-lg font-bold mb-2 text-gray-800">{title}</h2>
      <p className="text-sm mb-4 text-gray-600">{description}</p>
      <Button title="Explore" variant="primary" />
    </div>
  );
}