type AdSlotProps = {
  variant?: "banner" | "sidebar" | "square";
  className?: string;
};

/**
 * Placeholder for an AdSense ad unit.
 * Once your AdSense account is approved, replace the contents of this
 * component with your real <ins className="adsbygoogle" ...></ins> code
 * (see the "How to plug in real ads" note in the README).
 */
export default function AdSlot({ variant = "banner", className = "" }: AdSlotProps) {
  const sizeClasses =
    variant === "banner"
      ? "h-24 w-full max-w-4xl"
      : variant === "sidebar"
      ? "h-[600px] w-full max-w-[160px]"
      : "h-64 w-full max-w-xs";

  return (
    <div
      className={`mx-auto flex items-center justify-center rounded-lg border border-dashed border-gray-300 bg-gray-50 text-xs font-medium text-gray-400 ${sizeClasses} ${className}`}
      aria-hidden="true"
    >
      Ad Space
    </div>
  );
}
