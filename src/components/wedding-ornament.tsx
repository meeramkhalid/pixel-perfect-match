export function WeddingOrnament({ className = "" }: { className?: string }) {
  return (
    <svg className={`wedding-ornament ${className}`} viewBox="0 0 200 32" fill="none" aria-hidden="true">
      <path d="M5 16h61m68 0h61M76 16c8 0 11-13 24-13s16 13 24 13c-8 0-11 13-24 13S84 16 76 16Z" />
      <path d="m100 7 9 9-9 9-9-9 9-9Zm-36 9 5-4 5 4-5 4-5-4Zm62 0 5-4 5 4-5 4-5-4Z" />
      <circle cx="100" cy="16" r="2" />
    </svg>
  );
}