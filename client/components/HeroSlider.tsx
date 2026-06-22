import { useState, useEffect } from "react";

interface Slide {
  title: string;
  description: string;
  image: string;
}

const slides: Slide[] = [
  {
    title: "Shoreline Studio",
    description: "A coastal Denmark retreat merging Danish tradition with Japanese sensibility",
    image: "https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?w=1600&h=900&fit=crop",
  },
  {
    title: "Dan Bakstudio",
    description: "An atmospheric bakery in Varberg, Sweden celebrating craftsmanship as sensory experience",
    image: "https://images.pexels.com/photos/3622622/pexels-photo-3622622.jpeg?w=1600&h=900&fit=crop",
  },
  {
    title: "Polène Flagship Store",
    description: "A calm, tactile retail environment defined by material, light, and proportion",
    image: "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?w=1600&h=900&fit=crop",
  },
  {
    title: "Audo House",
    description: "A transformed 1918 building hosting café, restaurant, concept shop, and residences",
    image: "https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?w=1600&h=900&fit=crop",
  },
  {
    title: "Guest House No. 16",
    description: "A 1930s Italian-inspired villa in Northern Zealand, restored and reimagined",
    image: "https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?w=1600&h=900&fit=crop",
  },
];

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loadedImages, setLoadedImages] = useState<Set<string>>(new Set());

  useEffect(() => {
    // Preload all images
    slides.forEach((slide) => {
      const img = new Image();
      img.src = slide.image;
      img.onload = () => {
        setLoadedImages((prev) => new Set(prev).add(slide.image));
      };
    });
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-screen bg-gray-900 overflow-hidden">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
          style={{
            backgroundImage: `url('${slide.image}')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/60 z-10" />
        </div>
      ))}

      {/* Content */}
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-6">
        <h1 className="text-5xl md:text-7xl font-normal text-white mb-6 transition-all duration-1000" style={{ fontFamily: "adobe-caslon-pro, serif" }}>
          {slides[currentSlide].title}
        </h1>
        <p className="text-lg md:text-xl text-gray-200 max-w-2xl font-light leading-relaxed" style={{ fontFamily: "Euclid, sans-serif" }}>
          {slides[currentSlide].description}
        </p>
      </div>

      {/* Navigation dots */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2 h-2 rounded-full transition-all ${
              index === currentSlide
                ? "bg-white w-8"
                : "bg-white/40 hover:bg-white/60"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
