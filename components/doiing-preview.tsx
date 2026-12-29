/** Decorative card with the doiing logo. */
export function DoiingPreview() {
  return (
    <div
      aria-hidden="true"
      className="flex size-full items-center justify-center gap-3 bg-[#eef2f7] text-[#020817] sm:gap-2"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 22"
        className="h-9 sm:h-6"
        fill="none"
      >
        <rect width="24" height="22" rx="3" fill="currentColor" />
        <path
          d="m5.5 5.5 3 3-3 3m5 .5h4"
          stroke="#ffffff"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="font-bold text-5xl tracking-tight sm:text-3xl">
        doiing
      </span>
    </div>
  );
}
