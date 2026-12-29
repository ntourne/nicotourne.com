/** Decorative terminal window showing a shortened run of the CLI. */
export function WorldCupPreview() {
  return (
    <div
      aria-hidden="true"
      className="flex size-full flex-col justify-center bg-[#16181d] px-4 font-mono text-[#d5d9e0] text-base leading-8 sm:text-[11px] sm:leading-5"
    >
      <p>
        <span className="text-[#7ee2a8]">$</span> worldcup groups
      </p>
      <p className="text-[#8b93a1]">Group A</p>
      <p>🇲🇽 Mexico</p>
      <p>🇰🇷 South Korea</p>
    </div>
  );
}
