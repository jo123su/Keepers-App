"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  const router = useRouter();
  const [isHovering, setIsHovering] = useState(false);

  const handleUpload = () => {
    router.push("/processing");
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="text-xl font-semibold tracking-wide">Concert Vault</div>
          <div className="hidden md:flex gap-8 text-sm">
            <Link href="#" className="hover:text-primary transition-colors">
              Features
            </Link>
            <Link href="#" className="hover:text-primary transition-colors">
              About
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Split Screen Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen pt-20 lg:pt-0">
        {/* Left Side - Manifesto & CTA */}
        <div className="flex flex-col justify-center px-6 md:px-12 py-12 lg:py-0 bg-background">
          <div className="max-w-lg space-y-8">
            {/* Eyebrow Label */}
            <div className="inline-block">
              <span className="text-xs font-semibold tracking-widest text-primary/60 uppercase">
                Revoluciona tus momentos
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-balance">
              Ahora no solo se vive en el celular.
            </h1>

            {/* Subheadline */}
            <p className="text-lg md:text-xl text-foreground/70 leading-relaxed max-w-md">
              Sube tus fotos de conciertos y deja que la IA seleccione las mejores. Elimina las que no valen la pena y quédate con un álbum perfecto para revivirlo y compartirlo.
            </p>

            {/* CTA Button */}
            <div className="pt-4">
              <button
                onClick={handleUpload}
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
                className="relative px-8 py-4 bg-gradient-to-r from-primary via-secondary to-accent rounded-full font-semibold text-white transition-all duration-300 hover:shadow-2xl hover:shadow-primary/50 group overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Subir mis fotos
                  <svg
                    className={`w-5 h-5 transition-transform ${
                      isHovering ? "translate-x-1" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 7l5 5m0 0l-5 5m5-5H6"
                    />
                  </svg>
                </span>
              </button>
            </div>

            {/* Secondary Text */}
            <p className="text-sm text-foreground/50 font-medium">
              En segundos tendrás tus mejores momentos listos.
            </p>

            {/* Bottom Stats or Trust Element */}
            <div className="flex gap-8 pt-4 border-t border-border/30">
              <div>
                <div className="text-2xl font-bold text-primary">10K+</div>
                <p className="text-xs text-foreground/50 mt-1">Momentos curados</p>
              </div>
              <div>
                <div className="text-2xl font-bold text-secondary">99%</div>
                <p className="text-xs text-foreground/50 mt-1">Satisfacción</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Concert Imagery & Gradient */}
        <div className="relative hidden lg:flex items-center justify-center px-8 py-12 lg:py-0 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 overflow-hidden">
          {/* Animated gradient background elements */}
          <div className="absolute inset-0 opacity-30">
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary rounded-full blur-3xl opacity-20 animate-pulse"></div>
            <div className="absolute top-1/2 -left-20 w-80 h-80 bg-secondary rounded-full blur-3xl opacity-20 animate-pulse animation-delay-2"></div>
            <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-accent rounded-full blur-3xl opacity-20 animate-pulse animation-delay-4"></div>
          </div>

          {/* Image Container */}
          <div className="relative z-10 w-full h-full max-w-xl max-h-2xl rounded-3xl overflow-hidden shadow-2xl border border-primary/20">
            <Image
              src="/concert-collage.jpg"
              alt="Concert moments - photos curated by AI"
              fill
              className="object-cover"
              priority
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-transparent pointer-events-none"></div>

            {/* Info Badge */}
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black via-black/50 to-transparent">
              <p className="text-white font-semibold">Tus mejores momentos, seleccionados por IA</p>
              <p className="text-white/70 text-sm mt-2">
                De cientos de fotos a tu álbum perfecto
              </p>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes pulse-slow {
          0%,
          100% {
            opacity: 0.2;
          }
          50% {
            opacity: 0.4;
          }
        }
        .animate-pulse {
          animation: pulse-slow 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        .animation-delay-2 {
          animation-delay: 2s;
        }
        .animation-delay-4 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}
