import { useEffect, useRef } from "react";

interface Case {
  id: string;
  title: string;
  tags: string[];
  year: number;
  image: string;
}

interface CaseGridProps {
  title: string;
  stickyWord: string;
  cases: Case[];
  layout?: "three" | "two" | "four" | "six";
}

export default function CaseGrid({ title, stickyWord, cases, layout = "three" }: CaseGridProps) {
  const stickyLeftRef = useRef<HTMLDivElement>(null);
  const stickyRightRef = useRef<HTMLDivElement>(null);

  const gridColsClass = {
    two: "lg:grid-cols-2",
    three: "lg:grid-cols-3",
    four: "lg:grid-cols-4",
    six: "lg:grid-cols-3",
  }[layout];

  useEffect(() => {
    const handleScroll = () => {
      if (stickyLeftRef.current) {
        const rect = stickyLeftRef.current.getBoundingClientRect();
        stickyLeftRef.current.style.opacity = Math.max(0, 1 - Math.abs(rect.top) / 500).toString();
      }
      if (stickyRightRef.current) {
        const rect = stickyRightRef.current.getBoundingClientRect();
        stickyRightRef.current.style.opacity = Math.max(0, 1 - Math.abs(rect.top) / 500).toString();
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="py-20" style={{ backgroundColor: "#faf8f5" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section title */}
        <h2 className="text-4xl md:text-5xl font-normal text-center mb-20 text-gray-900" style={{ fontFamily: "adobe-caslon-pro, serif" }}>
          {title}
        </h2>

        {/* Cases grid with sticky text */}
        <div className="relative">
          {/* Sticky left text */}
          <div
            ref={stickyLeftRef}
            className="hidden lg:block fixed left-8 top-1/3 z-10 opacity-0 transition-opacity"
          >
            <div className="text-6xl font-bold text-gray-200 leading-none tracking-tight">
              {stickyWord.split("").map((letter, i) => (
                <div key={i}>{letter}</div>
              ))}
            </div>
          </div>

          {/* Cases grid */}
          <div className={`grid grid-cols-1 md:grid-cols-2 ${gridColsClass} gap-8 lg:px-32`}>
            {cases.map((caseItem) => (
              <div
                key={caseItem.id}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden bg-gray-100 aspect-square mb-4 rounded-sm">
                  <img
                    src={caseItem.image}
                    alt={caseItem.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                  <div className="absolute bottom-4 left-4 text-white font-light text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                    View
                  </div>
                </div>
                <h3 className="text-lg font-normal text-gray-900 mb-3 group-hover:text-gray-600 transition-colors" style={{ fontFamily: "adobe-caslon-pro, serif" }}>
                  {caseItem.title}
                </h3>
                <div className="flex flex-wrap gap-2 text-xs text-gray-500">
                  {caseItem.tags.map((tag) => (
                    <span key={tag} className="hover:text-gray-900 cursor-pointer transition-colors">
                      {tag}
                    </span>
                  ))}
                  <span className="ml-auto text-gray-700 font-medium">{caseItem.year}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Sticky right text */}
          <div
            ref={stickyRightRef}
            className="hidden lg:block fixed right-8 top-1/3 z-10 opacity-0 transition-opacity"
          >
            <div className="text-6xl font-bold text-gray-200 leading-none tracking-tight text-right">
              {stickyWord.split("").map((letter, i) => (
                <div key={i}>{letter}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
