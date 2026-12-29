import { markdownResponse, siteMarkdown } from "@/lib/markdown";

export async function GET() {
  return markdownResponse(await siteMarkdown());
}
