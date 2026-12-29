/** Applies a saved theme before the first paint, so the page never flashes the wrong one. */
export function ThemeScript() {
  const html = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;
  return (
    // biome-ignore lint/security/noDangerouslySetInnerHtml: constant string, and it must run while the HTML is being parsed
    <script dangerouslySetInnerHTML={{ __html: html }} />
  );
}
