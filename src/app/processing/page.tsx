"use client";

import { useCallback, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

const ACCEPTED_IMAGE_EXTENSIONS = [".jpg", ".jpeg", ".png", ".gif", ".webp"];
const MAX_IMAGES_PER_SESSION = 100;
const MAX_IMAGE_SIZE_MB = 50;

export default function UploadPage() {
  const router = useRouter();
  const [files, setFiles] = useState<File[]>([]);
  const [isDragOver, setIsDragOver] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const galleryInputRef = useRef<HTMLInputElement>(null);

  const validateFiles = useCallback((filesToValidate: FileList | File[]): File[] => {
    const fileArray = Array.from(filesToValidate);
    const valid: File[] = [];
    const errors: string[] = [];

    for (const file of fileArray) {
      const ext = "." + file.name.split(".").pop()?.toLowerCase();
      const isImageMime = file.type.startsWith("image/");
      const isImageExt = ACCEPTED_IMAGE_EXTENSIONS.includes(ext);
      
      if (!isImageMime && !isImageExt) {
        errors.push(`${file.name}: formato no soportado`);
        continue;
      }
      if (file.size > MAX_IMAGE_SIZE_MB * 1024 * 1024) {
        errors.push(`${file.name}: máximo ${MAX_IMAGE_SIZE_MB} MB`);
        continue;
      }
      valid.push(file);
    }

    if (valid.length + files.length > MAX_IMAGES_PER_SESSION) {
      setError(`Máximo ${MAX_IMAGES_PER_SESSION} imágenes por sesión`);
      return valid.slice(0, MAX_IMAGES_PER_SESSION - files.length);
    }

    setError(errors.length > 0 ? errors[0] : null);
    return valid;
  }, [files.length]);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragOver(false);
      const newFiles = validateFiles(e.dataTransfer.files);
      if (newFiles.length > 0) {
        setFiles([...files, ...newFiles]);
      }
    },
    [files, validateFiles]
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files.length > 0) {
        const newFiles = validateFiles(e.target.files);
        if (newFiles.length > 0) {
          setFiles([...files, ...newFiles]);
        }
      }
      e.target.value = "";
    },
    [files, validateFiles]
  );

  const removeFile = (index: number) => {
    const updated = files.filter((_, i) => i !== index);
    setFiles(updated);
    setError(null);
  };

  const handleAnalyze = () => {
    if (files.length === 0) return;
    setIsAnalyzing(true);
    
    // Simular procesamiento
    setTimeout(() => {
      if (typeof window !== "undefined") {
        sessionStorage.setItem("concert_file_count", String(files.length));
        sessionStorage.setItem("concert_filenames", JSON.stringify(files.map((f) => f.name)));
        sessionStorage.setItem("concert_processed", "true");
      }
      router.push("/results");
    }, 2000);
  };

  const benefits = [
    {
      title: "Tus mejores momentos destacados",
      description: "IA selecciona las fotos con mejor composición y nitidez",
      icon: "✨",
    },
    {
      title: "Fotos borrosas o repetidas eliminadas",
      description: "Detecta automáticamente duplicados y fotos de baja calidad",
      icon: "🎯",
    },
    {
      title: "Selección perfecta lista para redes",
      description: "Tu álbum listo para compartir en todas tus redes sociales",
      icon: "🎬",
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 border-b border-border/10">
        <div className="flex items-center justify-between max-w-6xl mx-auto">
          <button
            onClick={() => router.back()}
            className="text-foreground/60 hover:text-foreground transition-colors"
          >
            ← Volver
          </button>
          <div className="text-sm font-semibold">Concert Vault</div>
          <div className="w-8" />
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-24 pb-12 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="max-w-2xl mb-16">
            <h1 className="text-5xl md:text-6xl font-bold leading-tight text-balance mb-6">
              Crea tu Vault
            </h1>
            <p className="text-lg md:text-xl text-foreground/70 leading-relaxed">
              Quédate solo con lo mejor. Revive el momento y prepáralo para compartir.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            {/* Upload Section */}
            <div className="lg:col-span-2">
              {/* Upload Zone */}
              <div
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onClick={() => galleryInputRef.current?.click()}
                className={`
                  relative min-h-96 rounded-2xl border-2 border-dashed transition-all duration-300
                  flex flex-col items-center justify-center cursor-pointer overflow-hidden
                  ${
                    isDragOver
                      ? "border-primary bg-primary/10 scale-105"
                      : "border-border hover:border-primary/50 hover:bg-primary/5"
                  }
                `}
              >
                <input
                  ref={galleryInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleFileInput}
                  className="sr-only"
                  aria-hidden
                />

                {/* Background Gradient */}
                <div className="absolute inset-0 opacity-30 pointer-events-none">
                  <div className="absolute -top-20 -right-20 w-60 h-60 bg-primary rounded-full blur-3xl opacity-20"></div>
                  <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-secondary rounded-full blur-3xl opacity-20"></div>
                </div>

                {/* Content */}
                <div className="relative z-10 text-center space-y-4">
                  <div className="text-5xl">📸</div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Arrastra tus fotos aquí</h3>
                    <p className="text-foreground/60 text-sm">
                      o haz clic para seleccionar desde tu galería
                    </p>
                  </div>
                  <p className="text-xs text-foreground/40 font-medium">
                    Mientras más fotos subas, mejor será la selección
                  </p>
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="mt-4 p-4 bg-destructive/10 border border-destructive/30 rounded-lg text-sm text-destructive">
                  {error}
                </div>
              )}

              {/* Selected Files */}
              {files.length > 0 && (
                <div className="mt-8">
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-foreground/60 uppercase tracking-wide">
                      {files.length} foto{files.length !== 1 ? "s" : ""} seleccionada{files.length !== 1 ? "s" : ""}
                    </h3>
                    <button
                      onClick={() => setFiles([])}
                      className="text-xs text-foreground/40 hover:text-foreground/60 transition-colors"
                    >
                      Limpiar todo
                    </button>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {files.map((file, i) => (
                      <div key={`${file.name}-${i}`} className="relative group">
                        <div className="relative w-full aspect-square rounded-lg overflow-hidden bg-card border border-border/50">
                          <Image
                            src={URL.createObjectURL(file)}
                            alt={file.name}
                            fill
                            className="object-cover"
                          />
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                removeFile(i);
                              }}
                              className="opacity-0 group-hover:opacity-100 transition-opacity text-white"
                              aria-label="Eliminar"
                            >
                              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                              </svg>
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Benefits Section */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-foreground/60 uppercase tracking-wide mb-6">
                Lo que obtendrás
              </h3>
              {benefits.map((benefit, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl border border-border/50 bg-card/50 hover:bg-card/80 hover:border-primary/30 transition-all duration-300 space-y-3"
                >
                  <div className="text-2xl">{benefit.icon}</div>
                  <div>
                    <h4 className="font-semibold text-sm text-foreground mb-1">
                      {benefit.title}
                    </h4>
                    <p className="text-xs text-foreground/60 leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Button */}
          <div className="max-w-2xl">
            <button
              onClick={handleAnalyze}
              disabled={files.length === 0 || isAnalyzing}
              className={`
                w-full px-8 py-5 rounded-full font-semibold text-white transition-all duration-300
                flex items-center justify-center gap-2
                ${
                  files.length === 0 || isAnalyzing
                    ? "bg-foreground/10 text-foreground/40 cursor-not-allowed"
                    : "bg-gradient-to-r from-primary via-secondary to-accent hover:shadow-2xl hover:shadow-primary/50"
                }
              `}
            >
              {isAnalyzing ? (
                <>
                  <svg className="w-5 h-5 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  Analizando...
                </>
              ) : (
                <>
                  Analizar mis recuerdos
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </>
              )}
            </button>
            <p className="text-xs text-foreground/40 text-center mt-4">
              Tus fotos se analizarán en segundos
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
