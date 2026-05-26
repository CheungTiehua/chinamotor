interface ImagePlaceholderProps {
  label?: string;
  className?: string;
  aspectRatio?: "video" | "square" | "wide";
}

export default function ImagePlaceholder({
  label,
  className = "",
  aspectRatio = "video",
}: ImagePlaceholderProps) {
  const ratioClass =
    aspectRatio === "square"
      ? "aspect-square"
      : aspectRatio === "wide"
        ? "aspect-[21/9]"
        : "aspect-video";

  return (
    <div
      className={`bg-gray-100 border-2 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center text-gray-400 ${ratioClass} ${className}`}
       aria-hidden="true"
    >
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="mb-2">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <polyline points="21 15 16 10 5 21" />
      </svg>
      {label && (
        <span className="text-xs font-medium text-gray-400">{label}</span>
      )}
    </div>
  );
}
