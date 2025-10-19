import { useEffect, useState } from "react";
import { Code2 } from "lucide-react";

export default function ImagesProfile() {
  const images = [
    "/image1.jpeg",
    "/image2.jpeg",
    "/image3.jpeg",
    "/image4.jpeg",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (images.length === 0) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
      setHasError(false); 
    }, 6000);

    return () => clearInterval(interval);
  }, [images.length]);

  if (images.length === 0 || hasError) {
    return <Code2 className="w-32 h-32 text-primary animate-float" />;
  }

  return (
    <img
      src={images[currentIndex]}
      alt="Imagem rotativa"
      className="w-96 h-96 object-cover transition-opacity duration-700 rounded-xl"
      onError={() => setHasError(true)}
    />
  );
}
