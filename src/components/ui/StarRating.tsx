import { Star } from "lucide-react";

export default function StarRating({ rating, size = 15 }: { rating: number; size?: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={size}
          className={i < rating ? "fill-cyan text-cyan" : "fill-transparent text-white/15"}
        />
      ))}
    </div>
  );
}
