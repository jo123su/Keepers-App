"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";

interface PhotoAnalysis {
  id: string;
  filename: string;
  size_mb: number;
  quality_score: number;
  decision: "keep" | "delete";
  reason: string;
}

interface SessionResult {
  artist: string;
  date: string;
  city: string;
  total_photos: number;
  keepers: PhotoAnalysis[];
  deletable: PhotoAnalysis[];
  original_size_gb: number;
  optimized_size_gb: number;
  savings_gb: number;
  savings_percentage: number;
  folder_name: string;
}

function getMockResult(artist: string): SessionResult {
  const keepers: PhotoAnalysis[] = [
    {
      id: "1",
      filename: "concert_001.jpg",
      size_mb: 4.2,
      quality_score: 92,
      decision: "keep",
      reason: "Excelente composición",
    },
    {
      id: "2",
      filename: "concert_002.jpg",
      size_mb: 3.8,
      quality_score: 88,
      decision: "keep",
      reason: "Iluminación perfecta",
    },
    {
      id: "3",
      filename: "concert_003.jpg",
      size_mb: 4.1,
      quality_score: 85,
      decision: "keep",
      reason: "Momento icónico",
    },
    {
      id: "4",
      filename: "concert_004.jpg",
      size_mb: 3.9,
      quality_score: 80,
      decision: "keep",
      reason: "Detalles nítidos",
    },
  ];

  const deletable: PhotoAnalysis[] = [
    {
      id: "5",
      filename: "concert_005.jpg",
      size_mb: 3.5,
      quality_score: 28,
      decision: "delete",
      reason: "Borrosa",
    },
    {
      id: "6",
      filename: "concert_006.jpg",
      size_mb: 3.6,
      quality_score: 35,
      decision: "delete",
      reason: "Muy oscura",
    },
  ];

  return {
    artist,
    date: "15 Jun 2024",
    city: "Lima",
    total_photos: keepers.length + deletable.length,
    keepers,
    deletable,
    original_size_gb: 24.5,
    optimized_size_gb: 16.2,
    savings_gb: 8.3,
    savings_percentage: 34,
    folder_name: `Concert_${artist.replace(/\s/g, "")}_2024-06-15`,
  };
}

export default function ResultsPage() {
  const router = useRouter();
  const [result, setResult] = useState<SessionResult | null>(null);
  const [activeTab, setActiveTab] = useState<"keep" | "delete">("keep");
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const artist = sessionStorage.getItem("concert_artist") || "Artista";
    setResult(getMockResult(artist));
  }, []);

  const handleDownload = () => {
    setIsDownloading(true);
    setTimeout(() => {
      setIsDownloading(false);
      alert("Descarga iniciada: " + result?.folder_name + ".zip");
    }, 1500);
  };

  if (!result) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-foreground/60">Cargando resultados...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground pb-12">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 border-b border-border/10 bg-background/95 backdrop-blur">
        <div className="flex items-center justify-between max-w-6xl mx-auto">
          <button
            onClick={() => router.push("/")}
            className="text-foreground/60 hover:text-foreground transition-colors"
          >
            ← Nuevo análisis
          </button>
          <div className="text-sm font-semibold">Concert Vault</div>
          <div className="w-8" />
        </div>
      </nav>

      <div className="pt-24 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header Section */}
          <div className="mb-12">
            <h1 className="text-5xl md:text-6xl font-bold leading-tight text-balance mb-2">
              Tu Vault está listo
            </h1>
            <div className="flex items-center gap-4 text-lg text-foreground/70">
              <span className="font-semibold">{result.artist}</span>
              <span className="text-foreground/40">•</span>
              <span>{result.date}</span>
            </div>
          </div>

          {/* Storage Summary */}
          <div className="mb-12 p-6 rounded-2xl border border-border/50 bg-card/50">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div>
                <p className="text-xs font-semibold text-foreground/50 uppercase tracking-wide mb-2">
                  Total de fotos
                </p>
                <p className="text-3xl font-bold">{result.total_photos}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-foreground/50 uppercase tracking-wide mb-2">
                  Para guardar
                </p>
                <p className="text-3xl font-bold text-green-400">{result.keepers.length}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-foreground/50 uppercase tracking-wide mb-2">
                  Para borrar
                </p>
                <p className="text-3xl font-bold text-red-400">{result.deletable.length}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-foreground/50 uppercase tracking-wide mb-2">
                  Ahorrarás
                </p>
                <p className="text-3xl font-bold text-secondary">{result.savings_gb} GB</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {/* Keep Section */}
            <div className="lg:col-span-2">
              <div className="p-8 rounded-2xl border border-green-500/20 bg-gradient-to-br from-green-500/5 to-transparent">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl">⭐</span>
                  <h2 className="text-2xl font-bold">Guardar</h2>
                </div>
                <p className="text-foreground/60 text-sm mb-6">
                  Tus recuerdos que valen la pena
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {result.keepers.map((photo) => (
                    <div
                      key={photo.id}
                      className="group relative aspect-square rounded-xl overflow-hidden bg-card border border-border/50 hover:border-green-500/50 transition-all duration-300"
                    >
                      <div className="w-full h-full bg-gradient-to-br from-primary/20 via-secondary/10 to-card flex items-center justify-center">
                        <div className="text-center">
                          <div className="text-3xl mb-2">📸</div>
                          <p className="text-xs font-semibold text-foreground/60">
                            {photo.quality_score}%
                          </p>
                        </div>
                      </div>

                      {/* Overlay on hover */}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                        <div className="text-center">
                          <p className="text-green-400 font-semibold text-sm">
                            {photo.reason}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Top Moments Section */}
            <div>
              <div className="p-8 rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/5 to-transparent h-full">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl">✨</span>
                  <h2 className="text-2xl font-bold">Top Moments</h2>
                </div>
                <p className="text-foreground/60 text-sm mb-6">
                  Las mejores para revivir y compartir
                </p>

                {/* Featured cards */}
                <div className="space-y-3">
                  {result.keepers.slice(0, 3).map((photo, idx) => (
                    <div
                      key={photo.id}
                      className="p-4 rounded-lg bg-card/50 border border-primary/20 hover:border-primary/50 hover:bg-card transition-all duration-300 cursor-pointer group"
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/10 flex items-center justify-center">
                          <span className="text-lg font-bold text-primary">
                            {idx + 1}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold truncate group-hover:text-primary transition-colors">
                            {photo.filename}
                          </p>
                          <p className="text-xs text-foreground/50 mt-1">
                            {photo.quality_score}% · {photo.size_mb}MB
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Delete Section */}
          <div className="mb-12">
            <div className="p-8 rounded-2xl border border-red-500/20 bg-gradient-to-br from-red-500/5 to-transparent">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-2xl">🗑️</span>
                <h2 className="text-2xl font-bold">Borrar</h2>
              </div>
              <p className="text-foreground/60 text-sm mb-6">
                Borrosas, repetidas o que no aportan
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                {result.deletable.map((photo) => (
                  <div
                    key={photo.id}
                    className="group relative aspect-square rounded-lg overflow-hidden bg-card border border-red-500/20 hover:border-red-500/50 opacity-60 hover:opacity-100 transition-all duration-300"
                  >
                    <div className="w-full h-full bg-gradient-to-br from-red-500/10 via-background to-background flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-2xl mb-1">⚠️</div>
                        <p className="text-xs font-semibold text-foreground/60">
                          {photo.quality_score}%
                        </p>
                      </div>
                    </div>

                    {/* Overlay on hover */}
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <p className="text-red-300 font-semibold text-xs text-center px-2">
                        {photo.reason}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="max-w-2xl mx-auto">
            <button
              onClick={handleDownload}
              disabled={isDownloading}
              className={`
                w-full px-8 py-6 rounded-full font-semibold text-white transition-all duration-300
                flex items-center justify-center gap-3 text-lg
                ${
                  isDownloading
                    ? "bg-foreground/10 text-foreground/40 cursor-not-allowed"
                    : "bg-gradient-to-r from-primary via-secondary to-accent hover:shadow-2xl hover:shadow-primary/50"
                }
              `}
            >
              {isDownloading ? (
                <>
                  <svg
                    className="w-6 h-6 animate-spin"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                    />
                  </svg>
                  Descargando...
                </>
              ) : (
                <>
                  Descargar mi Vault ({result.optimized_size_gb} GB)
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                    />
                  </svg>
                </>
              )}
            </button>
            <p className="text-xs text-foreground/50 text-center mt-4">
              Álbum listo para redes • {result.folder_name}.zip
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
