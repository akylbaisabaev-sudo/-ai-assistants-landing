interface GlowBackgroundProps {
  variant?: "hero" | "section" | "cta";
  className?: string;
}

export default function GlowBackground({ variant = "section", className = "" }: GlowBackgroundProps) {
  if (variant === "hero") {
    return (
      <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
        <div className="absolute left-1/2 top-[-10%] h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-primary/25 blur-[120px] animate-blob" />
        <div className="absolute right-[5%] top-[10%] h-[380px] w-[380px] rounded-full bg-cyan/20 blur-[110px] animate-blob [animation-delay:-6s]" />
        <div className="absolute left-[2%] top-[35%] h-[320px] w-[320px] rounded-full bg-indigo-500/15 blur-[100px] animate-blob [animation-delay:-12s]" />
        <div className="grid-pattern noise-mask absolute inset-0 opacity-60" />
      </div>
    );
  }

  if (variant === "cta") {
    return (
      <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-[130px]" />
        <div className="absolute right-[10%] bottom-0 h-[300px] w-[300px] rounded-full bg-cyan/20 blur-[100px]" />
      </div>
    );
  }

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      <div className="absolute left-[10%] top-0 h-[380px] w-[380px] rounded-full bg-primary/10 blur-[110px]" />
      <div className="absolute right-[8%] bottom-0 h-[320px] w-[320px] rounded-full bg-cyan/10 blur-[110px]" />
    </div>
  );
}
