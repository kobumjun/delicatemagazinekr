type Props = {
  instagramUrl?: string | null;
  facebookUrl?: string | null;
  className?: string;
};

export function SocialLinks({ instagramUrl, facebookUrl, className }: Props) {
  const baseClass =
    "text-[10px] tracking-[0.2em] uppercase text-white/65 transition-all duration-300 hover:text-white";
  return (
    <div className={`flex items-center gap-4 ${className ?? ""}`}>
      <a href={instagramUrl ?? "#"} className={baseClass} aria-label="Instagram">
        Instagram
      </a>
      <a href={facebookUrl ?? "#"} className={baseClass} aria-label="Facebook">
        Facebook
      </a>
    </div>
  );
}
