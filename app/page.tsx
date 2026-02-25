"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const [loaded, setLoaded] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setLoaded(true);

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <main className="relative min-h-screen bg-[#0a0a0a] text-white flex flex-col justify-center items-center px-8 overflow-hidden">

      {/* Ambient Light */}
      <div
        className="pointer-events-none absolute w-[600px] h-[600px] rounded-full blur-3xl opacity-20"
        style={{
          background: "radial-gradient(circle, white, transparent 70%)",
          left: position.x - 300,
          top: position.y - 300,
        }}
      />

      {/* Brand Mark */}
      <div className="absolute top-10 left-10 text-sm tracking-[0.4em] text-gray-500">
        NEXUS.AI
      </div>

      {/* Main Content */}
      <div
        className={`transition-all duration-1000 ease-out ${
          loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <h1 className="text-7xl md:text-8xl font-light tracking-tight text-center leading-tight">
          Intelligence,<br />
          Refined.
        </h1>

        <p className="mt-8 text-gray-400 text-center max-w-xl text-lg leading-relaxed">
          Nexus.ai is a precision-engineered AI system designed for those who expect more.
        </p>

        <div className="mt-12 flex justify-center">
          <button
            onClick={() => router.push("/dashboard")}
            className="px-10 py-4 border border-white rounded-full text-sm tracking-widest hover:bg-white hover:text-black transition-all duration-500"
          >
            ENTER
          </button>
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-8 text-xs text-gray-600 tracking-widest">
        © 2026 NEXUS LABS
      </div>

    </main>
  );
}