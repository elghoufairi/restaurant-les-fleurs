export function HeroFlowerFallback() {
  return (
    <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden" aria-hidden="true">
      <img
        src="/images/hero-flower-fallback.svg"
        alt=""
        width="512"
        height="512"
        className="absolute left-[48%] top-1/2 h-[min(62vh,30rem)] w-[min(62vw,30rem)] -translate-y-1/2 object-contain opacity-90 sm:left-[54%] sm:h-[min(82vh,42rem)] sm:w-[min(58vw,42rem)]"
      />
    </div>
  );
}
